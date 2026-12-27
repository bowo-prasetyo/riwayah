# Review sheet

A sheet for the person who checks the [transcription](../transcription.txt) against the scan. It shows each of the 88 printed lines above its transcription, shades 76 doubtful words in 45 lines with a question about each, and has space for corrections. It is one HTML file that works without a connection, and it can be printed.

| File | Contents |
|---|---|
| `doubts.txt` | The doubtful words, and what to check about each |
| `template.html` | The page |
| `build.py` | Puts the text, the scan and the font into the page |

The finished sheet is not in this repository, because it contains images of the scan and the library's conditions for them have not been checked.

## Results

**Save results** creates a JSON file with the reviewer's name and training, and for each checked line its status (`match`, `fix` or `unsure`), date, corrected text and comment. `version` is the start of the SHA-256 of `transcription.txt`; a sheet refuses results for another version.

- Apply corrections to `transcription.txt` and record each one. Do not change the transcription while a review is under way.
- A line marked `match` is evidence for that line only. The text becomes `reviewed` when a qualified person has checked every line and the corrections are applied.
- The shading may draw attention away from other errors. If a reviewer corrects many words that were not shaded, a second full reading is needed.
