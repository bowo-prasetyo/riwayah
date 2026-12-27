"""Builds the review sheet: one HTML file with the scan beside each line. The scan is not kept in this repository.

Usage: python3 build.py <folder with Fe2192_018-000.jpg to Fe2192_020-000.jpg> <Amiri .woff2> <output.html>
The images are the pages embedded in the scan named in ../README.md. Needs Pillow.
"""
import base64, hashlib, io, json, pathlib, sys
from PIL import Image

here = pathlib.Path(__file__).parent
scan, font, out = map(pathlib.Path, sys.argv[1:])
# Page: image, half, vertical strips, lines, (strip, y) of the first and last line, left and right edge.
PAGES = {6: ('018', 'R', 4, 10, (2, 170), (3, 475), 200, 1520), 7: ('018', 'L', 5, 21, (0, 222), (4, 330), 530, 1890),
         8: ('019', 'R', 5, 21, (0, 215), (4, 345), 180, 1530), 9: ('019', 'L', 5, 21, (0, 220), (4, 345), 500, 1880),
         10: ('020', 'R', 5, 15, (0, 228), (3, 215), 180, 1530)}

def crop(page, n):
    name, side, strips, count, first, last, left, right = PAGES[page]
    image = Image.open(scan / f'Fe2192_{name}-000.jpg').convert('RGB')
    w, h = image.size
    x0, top = (w // 2 if side == 'R' else 0), int(h * .05)
    step, scale = (int(h * .95) - top) / strips, 2000 / (w * .5)
    y = lambda t: max(0, top + t[0] * step - 18) + t[1] / scale
    middle = y(first) + (y(last) - y(first)) * (n - 1) / (count - 1)
    part = image.crop((int(x0 + (left - 25) / scale), int(middle - 37), int(x0 + (right + 25) / scale), int(middle + 35)))
    part = part.resize((part.width * 2, part.height * 2), Image.LANCZOS)
    data = io.BytesIO(); part.save(data, 'JPEG', quality=82)
    return 'data:image/jpeg;base64,' + base64.b64encode(data.getvalue()).decode()

text = (here.parent / 'transcription.txt').read_text(encoding='utf-8')
lines = dict(l.split(' ', 1) for l in text.splitlines() if l and not l.startswith('#'))
doubts = {k: [] for k in lines}
for row in (here / 'doubts.txt').read_text(encoding='utf-8').splitlines():
    if row.startswith('#') or not row: continue
    at, word, question = row.split('|'); word, _, n = word.partition('#'); n = int(n or 1)
    assert lines[at].split(' ').count(word) >= n, f'{at}: {word} not found'
    doubts[at].append({'word': word, 'n': n, 'q': question})
data = {'version': hashlib.sha256(text.encode()).hexdigest()[:8],
        'lines': [{'id': k, 'text': t, 'doubts': doubts[k], 'img': crop(*map(int, k.split(':')))} for k, t in lines.items()]}
page = (here / 'template.html').read_text(encoding='utf-8')
page = page.replace('__FONT__', base64.b64encode(font.read_bytes()).decode())
page = page.replace('__DATA__', json.dumps(data, ensure_ascii=False).replace('<', '\\u003c'))
out.write_text(page, encoding='utf-8')
print(len(lines), 'lines,', sum(map(len, doubts.values())), 'doubtful words,', out.stat().st_size // 1024, 'KB, version', data['version'])
