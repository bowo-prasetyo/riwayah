# Trial: the Book of Revelation (numbers 1–7)

**Status: unreviewed. Do not publish this text or use it in the app.**

A first test of the method in Section 7.1 of the [product design](../../product/PRODUCT_DESIGN.md). An AI model read the scan and wrote `transcription.txt`. No qualified person has checked it.

## Source

Sahih al-Bukhari, Sultaniyya edition, original Bulaq printing, part 1, pages 6 to 10: images `Fe2192_018` to `Fe2192_020` of [this scan](https://archive.org/details/20200923_20200923_0939).

- One printed line is one line in the file, after its page and line number.
- The aim is what is printed, including old spellings and missing vowels.
- `{n}` is not printed. It marks where a number of the common numbering begins. Number 4 begins inside the text of 3.
- Left out: margin notes, the signs above words that refer to them, and second vowellings marked معا (such as page 6 line 2 and page 10 line 12).

## Result

| Check | Result |
|---|---|
| Letters, against two digital texts (1,596 words) | No misread word found; 11 places differ from each, all in spelling, word division or an added formula |
| Vowels, where both texts have one (about 3,700) | 5 and 6 words differ; the scan supports the transcription in each |
| Second reading of 20 random lines out of 88, enlarged | **31 wrong marks against 960, about 3%, in 15 of the 20 lines** |

Of the 31, 25 were marks that are usual in Arabic but **not printed** here, and 6 were printed marks left out. The comparison found none of them: it cannot see a vowel that is correct Arabic but absent from the page.

The 20 lines are corrected. **The other 68 lines are not, and at the same rate hold about 100 such errors.** One more correction (page 10 line 13, a hamza that is not printed) came from an enlarged look outside the sample.

## Limits

- The test was not blind. The text is famous, the model knows it, and it had seen numbers 1, part of 2 and the end of 7 in a digital text earlier. That may hide errors, and probably explains the added vowels.
- The second reading was by the same reader, so 3% is an estimate. Some small marks are uncertain even when enlarged.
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
| 8:19 | يَأثُرُوا | يَأْثِرُوا |
| 9:20–21 | أن لَّا، مِن | أَلَّا، مِّن (one) |
| 10:9 | مُلْكُ | مَلِكُ (one) |

The rest are spellings, such as الحرث for الحارث, إسمعيل for إسماعيل, سفين for سفيان, and شيأ for شيئا.

## What this suggests for the pilot

1. Read each line enlarged, on its own, from the start. Whole-page reading invites filling in.
2. Make a second reading that asks only "is this mark printed?" A comparison cannot replace it.
3. Have the reviewer check tashkeel against the scan, not against their knowledge of Arabic.

## Repeating the comparison

With Node.js 22.18 or later, in this folder: `node compare.ts <file>`. The digital texts are used only for comparison and are not included here:

- `editions/ara-bukhari.json` from `fawazahmed0/hadith-api`, commit `df57907`
- `vowels/bukhari.jsonl` from `samt-qa/open-hadith-data`, commit `76b880b`

The first draft, made before any comparison, is in the Git history (commit `c45691f`).
