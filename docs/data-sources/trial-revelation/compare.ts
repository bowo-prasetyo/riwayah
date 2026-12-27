/**
 * Compares the transcription with a digital text, to find places to check again in the scan.
 * Neither text is changed. Run with Node.js 22.18 or later:
 *   node compare.ts <ara-bukhari.json | bukhari.jsonl>
 */
import { readFileSync } from 'node:fs'

const MARKS = /[\u064b-\u0652\u0653-\u0655\u0670]/g
const FORMULAS: Record<string, string> = {
  'ﷺ': ' صلى الله عليه وسلم ', '﵁': ' رضي الله عنه ', '﵂': ' رضي الله عنها ', '﵀': ' رحمه الله ',
}
/** The letters only, without differences of hamza, final yeh and spelling of long vowels in names. */
const skeleton = (word: string) =>
  word.replace(MARKS, '').replace(/[أإآٱ]/g, 'ا').replace(/ؤ/g, 'و').replace(/[ئى]/g, 'ي').replace(/ء/g, '')

const words = (text: string) =>
  text.normalize('NFC')
    .replace(/[ﷺ﵁﵂﵀]/g, (sign) => FORMULAS[sign]!)
    .replace(/[^\u0621-\u063a\u0641-\u0655\u0670\u0671\s]/g, ' ')
    .replace(/\u0640/g, '').split(/\s+/).filter((word) => skeleton(word))

/** Each letter with its short vowel (or sukun) and whether it has a shadda. */
const letters = (word: string) =>
  [...word.normalize('NFD').matchAll(/([\u0621-\u063a\u0641-\u064a\u0671])([\u064b-\u0655\u0670]*)/g)]
    .map(([, letter, marks]) => ({ letter, vowel: marks!.replace(/[^\u064b-\u0650\u0652]/g, ''), shadda: marks!.includes('\u0651') }))

// The transcription, by Hadith number, with the page and line of each word.
const own = new Map<number, { word: string; at: string }[]>()
let current = 0
for (const line of readFileSync(new URL('transcription.txt', import.meta.url), 'utf8').split('\n')) {
  if (!line || line.startsWith('#')) continue
  const [at, ...rest] = line.split(' ')
  for (const part of rest.join(' ').split(/(?=\{\d+\})/)) {
    const marker = /^\{(\d+)\}/.exec(part)
    if (marker) current = Number(marker[1])
    if (!own.has(current)) own.set(current, [])
    own.get(current)!.push(...words(part.replace(/^\{\d+\}/, '')).map((word) => ({ word, at: at! })))
  }
}

const file = readFileSync(process.argv[2]!, 'utf8')
const other = new Map<number, string>()
if (process.argv[2]!.endsWith('.jsonl')) {
  for (const line of file.split('\n').slice(0, 20)) {
    const row = JSON.parse(line)
    other.set(Number(row.id.split(':')[1]), row.text_vowelled)
  }
} else for (const row of JSON.parse(file).hadiths.slice(0, 20)) other.set(row.hadithnumber, row.text)

let count = 0, letterPlaces = 0, vowelPlaces = 0, checked = 0
for (let number = 1; number <= 7; number++) {
  const a = own.get(number)!, b = words(other.get(number)!)
  const A = a.map(({ word }) => skeleton(word)), B = b.map(skeleton)
  count += a.length
  const length = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      length[i]![j] = A[i] === B[j] ? length[i + 1]![j + 1]! + 1 : Math.max(length[i + 1]![j]!, length[i]![j + 1]!)
  let i = 0, j = 0
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && A[i] === B[j]) {
      const x = letters(a[i]!.word), y = letters(b[j]!)
      const conflict = x.length === y.length && x.some((one, k) => {
        const two = y[k]!
        if (one.vowel && two.vowel) checked++
        return (one.vowel && two.vowel && one.vowel !== two.vowel) || (one.shadda !== two.shadda && one.vowel && two.vowel)
      })
      if (conflict) { vowelPlaces++; console.log(`vowels  ${number}  ${a[i]!.at}  ${a[i]!.word}  |  ${b[j]}`) }
      i++; j++
      continue
    }
    const at = (a[i] ?? a[i - 1]!).at, left: string[] = [], right: string[] = []
    while ((i < a.length || j < b.length) && !(i < a.length && j < b.length && A[i] === B[j])) {
      if (j >= b.length || (i < a.length && length[i + 1]![j]! >= length[i]![j + 1]!)) left.push(a[i++]!.word)
      else right.push(b[j++]!)
    }
    letterPlaces++
    console.log(`letters ${number}  ${at}  ${left.join(' ') || '-'}  |  ${right.join(' ') || '-'}`)
  }
}
console.log(`${count} words; ${letterPlaces} places with other letters; ${checked} vowels compared; ${vowelPlaces} words with another vowel`)
