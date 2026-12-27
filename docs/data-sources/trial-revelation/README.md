# Trial: the Book of Revelation (numbers 1–7)

**Status: unreviewed. Do not publish this text or use it in the app.**

A first test of the method in Section 7.1 of the [product design](../../product/PRODUCT_DESIGN.md). An AI model read the scan and wrote `transcription.txt`. No qualified person has checked it.

## Source

Sahih al-Bukhari, Sultaniyya edition, original Bulaq printing, part 1, pages 6 to 10: images `Fe2192_018` to `Fe2192_020` of [this scan](https://archive.org/details/20200923_20200923_0939).

- One printed line is one line in the file, after its page and line number.
- The aim is what is printed, including old spellings and missing vowels.
- `{n}` is not printed. It marks where a number of the common numbering begins. Number 4 begins inside the text of 3.
- Left out: margin notes, the signs above words that refer to them, and most second vowellings marked معا (such as page 6 line 2 and page 10 line 12).

## Result

| Check | Result |
|---|---|
| Letters, against two digital texts (1,596 words) | No misread word found; 11 places differ from each, all in spelling, word division or an added formula |
| Vowels, where both texts have one (about 3,700) | 5 and 6 words differ; the scan supports the transcription in each, except that it prints two vowellings of one word (8:19) and the first draft had only one |
| Second reading of all 88 lines, enlarged, against the scan | **208 wrong marks against 4,098 in the first draft, about 5%** |
| Third reading of 8 random lines, enlarged further (about 390 marks) | 1 more wrong mark |

Most of the wrong marks (160) were usual in Arabic but **not printed** here; the other 48 were printed marks left out. The comparison pointed to only one of them (8:19), which was first dismissed by mistake. It cannot see a vowel that is correct Arabic but absent from the page.

All of these are corrected. The second reading began with 20 random lines, which suggested 3%; the other 68 lines had 5.5%. A small sample was too optimistic. Four hamza spellings were also corrected (7:9, 8:9, 9:14, 10:13).

## Limits

- The test was not blind. The text is famous, the model knows it, and it had seen numbers 1, part of 2 and the end of 7 in a digital text earlier. That may hide errors, and probably explains the added vowels.
- One reader made all three readings, so the same mistake may have been made each time. The third reading is too small to prove a low error rate.
- Some marks are uncertain even when enlarged: a fatha beside a hamza, a fatha beside the dots of ت or ق, a fatha with a shadda (as in أنّ), and a mark between two lines. A reviewer should look at these first.
- The two digital texts are related to each other, so their agreement is not independent evidence.

## Places where the digital texts differ from the print

| Page:line | Print | Digital texts |
|---|---|---|
| 6:10 | وَهْوَ | وَهُوَ |
| 6:10 | فَيُفْصَمُ | فَيَفْصِمُ (one) |
| 7:15 | مِنَ ابْنِ | مِنِ ابْنِ (one) |
| 7:16 | مُوسَى | adds صلى الله عليه وسلم (one) |
| 8:1 | والرِّجْزَ | وَالرُّجْزَ |
| 8:15 | تِجَارًا | تُجَّارًا (one) |
| 8:19 | يأثُِرُوا, with both damma and kasra | يَأْثِرُوا, one of the two |
| 9:20–21 | أن لَّا، مِن | أَلَّا، مِّن (one) |
| 10:9 | مُلْكُ | مَلِكُ (one) |

The rest are spellings, such as الحرث for الحارث, إسمعيل for إسماعيل, سفين for سفيان, and شيأ for شيئا.

## What this suggests for the pilot

1. Read each line enlarged, on its own, from the start. Whole-page reading invites filling in.
2. Make a second reading of every line that asks only "is this mark printed?" A comparison cannot replace it, and neither can a sample.
3. Have the reviewer check tashkeel against the scan, not against their knowledge of Arabic.

## Repeating the comparison

With Node.js 22.18 or later, in this folder: `node compare.ts <file>`. The digital texts are used only for comparison and are not included here:

- `editions/ara-bukhari.json` from `fawazahmed0/hadith-api`, commit `df57907`
- `vowels/bukhari.jsonl` from `samt-qa/open-hadith-data`, commit `76b880b`

The first draft, made before any comparison, is in the Git history (commit `c45691f`).

## Review

The transcription is ready for a qualified reviewer. The [review sheet](review/README.md) shows each line beside the scan.
