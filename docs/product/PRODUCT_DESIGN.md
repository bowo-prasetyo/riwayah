# Riwayah — Product & Technical Design Document

**Project name:** Riwayah (رواية)  
**Relationship:** Sister application to Ayah (آية)  
**Product type:** Open-source Hadith reading, research and study platform  
**Hosting:** GitHub Pages  
**Architecture:** Static, client-side, offline-first web application  
**Backend:** None  
**First release:** One collection, Sahih al-Bukhari, in Arabic with an English interface (Section 2.1)  
**Planned interface languages:** Arabic, English, Indonesian and Japanese  
**License strategy:** Open-source software license, with independent licensing and attribution for every dataset.

**Tagline:** Read. Search. Compare. Understand.

**Status:** Design. Nothing is implemented yet. Decisions and open questions are listed in Section 19.

---

# 1. Vision

Riwayah is an open-source, browser-based application for reading, exploring, comparing and studying Hadith literature.

It aims to make classical Hadith collections accessible through a modern, lightweight and scholarly-conscious interface.

Riwayah is designed as a sister application to Ayah, an open-source Qur'an application. Both applications share a philosophy of preserving Islamic textual resources, providing accessible reading experiences, and empowering users through open technology.

Riwayah is not intended to replace traditional Hadith scholarship, printed editions, or qualified scholars. It is a digital tool for accessing and examining Hadith sources and their associated scholarly information.

## 1.1 Core principles

1. **Textual integrity:** Preserve source texts without silent modifications.
2. **Provenance:** Every collection and narration must have traceable source information.
3. **Scholarly neutrality:** Present scholarly assessments with attribution rather than inventing a universal verdict.
4. **Transparency:** Distinguish original texts, editorial additions, translations, and interpretations.
5. **Open access:** Use legally reusable texts and resources.
6. **User sovereignty:** No accounts, tracking, subscriptions, or mandatory centralized services.
7. **Offline capability:** Core functionality must work without an internet connection after the application and datasets are available locally.
8. **Accessibility:** Support different languages, screen sizes, reading preferences, and assistive technologies.

## 1.2 The name

*Riwayah* means "narration" or "transmission". Ayah uses the same word for something narrower: the transmission of a Qur'an reading, such as Hafs 'an Asim. The name fits both, but readers may meet it in both applications. The "About" page therefore explains in one line what it means here.

# 2. Product Scope

Riwayah is planned as six capabilities:

| Capability | Release | Condition |
|---|---|---|
| Hadith Library | First | A text that meets Section 9.2 |
| Hadith Search | First | None |
| Personal Study Workspace | First | None |
| Scholarly Assessments | Later | Attributed data with settled rights |
| Hadith Comparison | Later | A second collection, and relationships that a person has reviewed |
| Isnad Explorer | Later | Narrator identities that a person has reviewed |

The later capabilities are not scheduled. Each starts only when its data meets its condition. A polished view of uncertain data would look more authoritative than it is.

## 2.1 First release

The first public release contains:

- One collection, Sahih al-Bukhari, in Arabic. It may begin with some of its books, if the application states which.
- Navigation by book, chapter and reference number.
- Arabic search.
- The source and review status of the text.
- Bookmarks and notes, with export and import.
- Reading position and display settings.
- Everything above without an internet connection.

It has no translation, gradings, comparison, narrator pages or isnad diagrams.

## 2.2 Audience

No complete English translation of Sahih al-Bukhari that may be freely redistributed has been identified. Until one is found, or permission is given, the first release serves mainly people who read Arabic: students, teachers and researchers. The interface must say so rather than suggest that a translation is missing by mistake.

The long-term aim remains to serve ordinary readers, students, teachers and researchers without requiring technical knowledge. A translation is what opens Riwayah to most readers, so looking for one continues alongside development.

# 3. Functional Requirements

## 3.1 Hadith Library

The Hadith Library is the application's foundation.

Users can browse Hadith collections through a hierarchical structure:

Collection → Book → Chapter → Hadith

### Initial collections

The first collection is Sahih al-Bukhari (صحيح البخاري). Section 7.1 gives the reasons.

Candidates after it, in no fixed order:

- Sahih Muslim (صحيح مسلم)
- Sunan Abi Dawud (سنن أبي داود)
- Jami' at-Tirmidhi (جامع الترمذي)
- Sunan al-Nasa'i (سنن النسائي)
- Sunan Ibn Majah (سنن ابن ماجه)
- Muwatta Malik (موطأ مالك)
- Musnad Ahmad (مسند أحمد)
- Sunan al-Darimi (سنن الدارمي)

Additional collections may be introduced in subsequent releases:

- Riyad as-Salihin (رياض الصالحين)
- Al-Adab al-Mufrad (الأدب المفرد)
- Bulugh al-Maram (بلوغ المرام)

A collection is added only when its own text meets Section 9.2. Collections are never imported in bulk.

### Hadith reading interface

Each Hadith page should provide the following. In the first release, these are the Arabic text, the collection, book, chapter and reference number, the source edition and the review status.

- Original Arabic text with tashkeel.
- Translation, when legally reusable.
- Collection name.
- Book and chapter.
- Hadith reference number.
- Narrator information, when available.
- Isnad and matn separation, when supported by the source.
- Scholarly grading and its attribution, when available.
- Source edition, provenance and review status.
- Related narrations, when verified.

### Reading preferences

Users should be able to:

- Adjust Arabic font size.
- Adjust translation font size.
- Choose a readable Arabic font.
- Switch between light and dark themes.
- Enable or disable tashkeel in the displayed text.
- Copy Arabic text.
- Copy Hadith references.
- Navigate between adjacent Hadiths.

Hiding tashkeel changes only what is displayed, never the stored text. Copied references name the edition whose numbering they use.

## 3.2 Hadith Search

The first release searches the Arabic text and reference numbers. Search in translations, by narrator and by assessment follows when that data exists.

### Search capabilities

- Exact phrase search.
- Partial phrase search.
- Arabic word search.
- Arabic search without diacritics.
- Search within a specific collection.
- Search within books and chapters.
- Search by narrator.
- Search by reference number.
- Search by scholarly assessment, where available.

### Arabic normalization

Arabic search requires special treatment.

The search engine should optionally normalize:

- Tashkeel and other combining marks.
- Tatweel (ـ).
- Different forms of alif.
- Hamza variations.
- Selected orthographic variations.

Normalization must be configurable and must not alter the source text.

Search results should always display the original source wording.

The search engine should distinguish exact textual matches from normalized matches.

### Search implementation

Start with a scan of the text in memory, as in Ayah, without an index or a search library. For scale: a fully vowelled text of Sahih al-Bukhari is about 7.5 MB, or 1.3 MB compressed, against 1.7 MB for Ayah's Qur'an files.

Measure this on a low-end phone. If it is too slow, first move the scan to a Web Worker. Build an inverted index only if that is not enough, or when several collections make it necessary.

The search engine must not require a remote search service.

## 3.3 Hadith Comparison

**Later release.** Needs a second verified collection and reviewed relationships.

This feature allows users to examine related narrations across different collections.

For example, users can select a narration from Sahih al-Bukhari and discover related narrations in Sahih Muslim or other collections.

### Comparison information

The interface should distinguish:

- Identical wording.
- Minor textual variations.
- Different narrators.
- Different transmission chains.
- Additional or omitted passages.
- Different scholarly assessments.
- Different references and numbering systems.

### Relationship classification

Each relationship must have an explicit classification and provenance.

Suggested classifications:

- Exact textual match.
- Near textual match.
- Shared matn.
- Related narration.
- Shared narrator.
- Shared transmission chain.

The application must not automatically declare two narrations identical merely because their meanings are similar.

Automatically generated similarity suggestions must be clearly labeled as unverified. The absence of a link must never be presented as proof that a narration is not found elsewhere.

## 3.4 Isnad Explorer

**Later release.** Needs reviewed narrator identities. Many narrators share a name or appear only as "his father", so automatic identification makes mistakes that a diagram would hide.

Isnad Explorer provides an interactive visualization of Hadith transmission chains.

### Narrator information

When supported by available datasets, narrator records may include:

- Arabic name.
- Alternative names and spellings.
- Known teachers.
- Known students.
- Approximate birth and death dates.
- Narrator generation or classification.
- Scholarly evaluations.
- References to supporting biographical sources.

### Interactive visualization

Users should be able to:

- View a narration's transmission chain.
- Select individual narrators.
- Explore known teacher-student relationships.
- Discover other narrations involving a narrator.
- Navigate between related transmission chains.

### Important limitations

Riwayah must not independently determine narrator reliability, continuity of transmission, or Hadith authenticity.

It should display documented scholarly information and identify the scholar and source responsible for each assessment.

An uncertain identification must look uncertain in the diagram itself, not only in a note.

Incomplete chains must be identified as incomplete rather than visually implying that missing information is known.

## 3.5 Scholarly Assessments and References

**Later release.** Modern assessments can be protected by copyright, so their rights must be settled first.

Riwayah should preserve the distinction between different kinds of Hadith classifications.

The application must distinguish:

1. Classification associated with a collection or source.
2. Individual scholarly assessments.
3. Editorial annotations.
4. Unverified or missing assessments.

### Assessment metadata

Each assessment should include, when available:

- Hadith identifier.
- Assessment.
- Scholar's name.
- Source reference.
- Edition.
- Volume and page.
- Original quotation.
- Language.
- Provenance.
- Verification status.

Different scholarly opinions must be displayed independently.

The application must not silently select one assessment as universally authoritative.

An assessment of one chain of transmission ("its isnad is weak") must not be shown as an assessment of the Hadith.

## 3.6 Personal Study Workspace

Users can organize their own research without creating accounts.

### Features

First release:

- Bookmarks.
- Personal notes.
- Last reading position.
- Export and import of bookmarks and notes.

Later:

- Custom Hadith collections.
- Reading history, off until the reader starts it, because a dated list of what someone reads is sensitive.
- Reading progress.

### Rules

These follow Ayah's notebook, which has already solved the same problems:

- Export and import ship in the same release as bookmarks and notes, because browsers can delete stored data without warning.
- Bookmarks and notes are stored in IndexedDB, and refer to a Hadith by its permanent identifier (Section 6.1).
- An export is one readable JSON file with a format name, a version and the identifiers it uses.
- An import only adds. It is refused as a whole if any part of it is not understood.
- Two tabs never overwrite each other unseen.
- Notes are always shown as text, never as HTML.
- The application reminds the reader to export notes that have no copy.
- No personal study information is transmitted to a server.
- The application says that notes are not encrypted and that other websites at the same address can read them (Section 5.6).

# 4. User Interface and Experience

## 4.1 Design relationship with Ayah

Riwayah should share Ayah's visual identity principles while retaining its own product identity.

Shared characteristics:

- Minimal interface.
- Readable typography.
- Responsive layout.
- Light and dark themes.
- Arabic right-to-left support.
- Consistent navigation patterns.
- Accessible controls.

Riwayah starts from Ayah's colours, type and accessibility tests. It needs its own mark, because Ayah's is the medallion that ends a verse.

Riwayah should not simply duplicate Ayah's interface. Its design should accommodate the additional complexity of Hadith references, narrators, transmission chains, and scholarly assessments.

## 4.2 Main navigation

First release:

- Collections
- Search
- Notebook
- About, with sources and review status

Comparison and Isnad are added when they exist. The interface shows no empty or "coming soon" sections.

## 4.3 Home page

The home page should provide:

- A link to continue reading.
- Search field.
- The books of the collection.
- The review status of the text.
- A reminder to export notes, when it is due.

The application should not require an account or introductory registration.

## 4.4 Responsive design

Support:

- Desktop browsers.
- Tablets.
- Mobile browsers.

Arabic text must remain readable on narrow screens.

Long Arabic narrations should wrap naturally without horizontal scrolling.

## 4.5 Internationalization

The application interface should support:

- English.
- Indonesian.
- Japanese.
- Arabic.

Arabic should use right-to-left layout where appropriate.

Translation datasets must be independently licensed and attributed.

The absence of a translation must never prevent access to the original Arabic narration.

## 4.6 Links between Riwayah and Ayah

Where a Hadith quotes the Qur'an, Riwayah can link to that verse in Ayah. Ayah's addresses already support this: `#/2/255` opens 2:255.

- Each link is recorded as reviewed data beside the Hadith. It does not change the text.
- A quotation is shown as the Hadith source has it, even where it follows another reading than Hafs 'an Asim.
- Riwayah stays fully usable without Ayah. If the reader is offline and has not opened Ayah before, the link may not work.

Links from Ayah to Riwayah are a separate decision. Hadith must not appear as commentary on a verse without a named scholarly source.

# 5. Technical Architecture

## 5.1 Architecture principles

Riwayah must be a fully client-side static web application.

The production application must not depend on:

- Backend servers.
- Server-side databases.
- Authentication services.
- Cloud functions.
- Remote search APIs.
- Proprietary APIs.
- Mandatory external services.

GitHub Pages will host the static application and its legally distributable datasets.

## 5.2 Technology stack

Riwayah uses the same technology as Ayah, so that one developer can maintain both and tested parts can be reused.

| Component | Technology |
|---|---|
| Language | TypeScript |
| Interface | Vue 3 and Vue Router |
| Build | Vite |
| Styling | CSS |
| Datasets | JSON, generated from unmodified source files |
| Personal data | IndexedDB, used directly |
| Small settings | localStorage |
| Search | Scan in memory (Section 3.2) |
| Offline support | Service worker with Workbox, through the Vite PWA plugin |
| Testing | Vitest, Playwright and axe |
| Hosting and CI | GitHub Pages and GitHub Actions |

Addresses use the part after `#`, so that links work offline and on static hosting.

### Reuse from Ayah

Begin by copying what is useful, and adapt it:

| Part of Ayah | Use in Riwayah |
|---|---|
| Service worker and offline status | Adapt to books of a collection |
| Notebook, export and import | Adapt to Hadith identifiers |
| Arabic normalization for search | Review: Hadith texts use modern spelling, not Uthmani |
| Display settings, colours, styles | Adapt |
| Data generation, checksums, rights tests | Adapt to the new schemas |
| Browser test setup | Reuse |

Do not create a shared library at the start. Consider one when both applications have had the same fix made twice.

## 5.3 High-level architecture

GitHub Pages serves the static application and versioned datasets. The browser executes all application functionality locally.

Modules of the first release:

- Application Shell
- Collection Browser
- Hadith Reader
- Search
- Notebook
- Data Loading
- Offline Support

Later modules: Comparison, Isnad Explorer and Assessment Viewer.

## 5.4 Data loading

The application should load collection metadata first and retrieve individual collection datasets when needed.

Large collections should be divided into manageable files.

Suggested structure:

- Metadata of the collection, its books and chapters.
- One file of Hadith records for each book.
- Later, separate optional files for narrators, relationships and assessments.

Use versioned datasets and integrity checks.

The application should handle missing or unavailable optional datasets gracefully.

## 5.5 Offline operation

Offline use is part of the reader from its first version, not a later addition.

- The service worker saves the application, its fonts and the text of the first collection.
- "Ready to read offline" appears only when everything needed has been saved.
- Every saved file is checked against a SHA-256 hash, so that versions never mix.
- A new version is saved in the background, and used only when the reader loads it or closes every tab.
- When there are several collections, the reader chooses which to save, and sees their size first.

## 5.6 Shared address with Ayah

If both are published under the same `github.io` account, Riwayah and Ayah share one origin. The browser then lets each read, change and delete what the other has stored, and they share one storage allowance.

- Every database, cache, localStorage key and broadcast channel begins with `riwayah`. Ayah already uses `ayah`.
- Riwayah never lists, opens or clears storage that is not its own. In particular, it never deletes all caches.
- The service worker is limited to Riwayah's own path.
- Tests confirm that using and updating Riwayah leaves Ayah's data intact.
- Names prevent accidents. They do not protect against a malicious script, so a security fault in one application exposes both. The application tells the reader this.

A separate domain would separate the two, but changing the address later would leave readers' notes behind. The address must therefore be decided before the first release (Section 19).

# 6. Data Model and Schemas

A consistent, versioned data schema is essential. These examples are illustrative, not actual scholarly records. The final schemas must be defined and validated before production data is imported.

## 6.1 Identifiers and numbering

Editions number the same Hadiths differently. In Sahih al-Bukhari, one common numbering ends at 7563 and another at 7124, and some numbers cover two narrations. Bookmarks, notes, links and exports all depend on a stable identifier. This must be settled before any data is published.

- Each Hadith has a permanent identifier, such as `bukhari:1`. It is never changed or given to another Hadith.
- It is based on the number in one named numbering, but programs treat it as a name and never calculate with it.
- A number that covers more than one narration gets a suffix, such as `bukhari:62.2`.
- The numbers of other editions are stored as references, each with the name of its numbering.
- If an entry is later split or merged, the old identifier remains and points to its successor.
- The interface names the numbering whenever it shows a number. Search by number asks which one is meant if the results differ.

## 6.2 Collection and Hadith

```json
{
  "id": "bukhari",
  "name": { "en": "Sahih al-Bukhari", "ar": "صحيح البخاري" },
  "author": "Muhammad ibn Ismail al-Bukhari",
  "identifier_numbering": "NAMED_NUMBERING",
  "source_edition": { "publisher": null, "editor": null, "edition": null, "year": null }
}
```

```json
{
  "id": "bukhari:1",
  "book": 1,
  "chapter": 1,
  "references": [{ "numbering": "NAMED_NUMBERING", "number": "1" }],
  "text": "...",
  "source_location": { "volume": null, "page": null },
  "review": {
    "letters": { "status": "unreviewed", "reviewed_by": null, "date": null },
    "tashkeel": { "origin": "source_edition", "status": "unreviewed", "reviewed_by": null, "date": null }
  }
}
```

- `text` holds the source text with its tashkeel. The version without tashkeel is derived from it and never stored as a second original.
- Letters and tashkeel are reviewed separately, because they can come from different sources. `origin` states whether the tashkeel is from the source edition, added by a person, or generated by a machine.
- Translations, isnad and matn boundaries, narrators, relationships and assessments are separate datasets that refer to the identifier. Each has its own source, license and review status, and can be missing without affecting the text.

## 6.3 Narrator

```json
{
  "id": "narrator-example",
  "names": {
    "ar": [],
    "en": []
  },
  "alternative_names": [],
  "teachers": [],
  "students": [],
  "evaluations": [],
  "biographical_sources": []
}
```

## 6.4 Assessment

```json
{
  "id": "assessment-example",
  "hadith_id": "bukhari:1",
  "classification": "sahih",
  "scholar": {
    "id": null,
    "name": "Scholar name"
  },
  "source": {
    "work": null,
    "volume": null,
    "page": null
  },
  "quotation": null,
  "verification_status": "unverified",
  "provenance_id": null
}
```

## 6.5 Data provenance

Every dataset must document:

- Original source.
- Source edition.
- Digitization source.
- Date acquired.
- Transformation history.
- Verification method.
- Applicable license.
- Attribution requirements.
- Known limitations.

Never merge different editions into a single apparently authoritative text without preserving their individual identities.

# 7. Open-Source Resources and Data Sources

The text is the largest risk of the project. Ayah could begin with Tanzil, a finished and widely checked Qur'an text. No equivalent for Hadith has been identified.

The underlying classical works may be public domain, but a particular digital transcription, modern edition, translation, annotation, or database can have separate rights. Riwayah must evaluate each resource individually.

## 7.1 Plan for the first text

**Collection:** Sahih al-Bukhari. It is among the best known, several digital texts exist to compare with, and it has an old printed edition with full tashkeel.

**Source edition:** the Sultaniyya, ordered in 1311 AH and printed at Bulaq from 1311 to 1313 AH. Its age suggests that the original printing is free of copyright, which must still be confirmed.

**Scans,** examined on 2026-12-27:

| Scan | What it is | Use |
|---|---|---|
| [Internet Archive, `20200923_20200923_0939`](https://archive.org/details/20200923_20200923_0939) | An original copy, with stamps of the Millet Library in Istanbul (Feyzullah 2191 and 2192). Part 5 is dated 1312 AH. In colour, 855 images, mostly of two pages, about 1850 × 1370 pixels each | Source for the transcription |
| [Internet Archive, `BukhariSultanya`](https://archive.org/details/BukhariSultanya), also on Wikimedia Commons as "Bukhari 01.pdf" and so on | Black and white, coarse. Commons says that it has an introduction by Ahmad Shakir, so it comes from a later reproduction | Second look where the first scan is unclear |
| [Internet Archive, `BukhariSultaniyaColor`](https://archive.org/details/BukhariSultaniyaColor) | The reprint by Dar Tawq al-Najah (1422 AH), whose editor reserves rights | Do not copy its additions, such as the numbering and references in its outer margins |

About the first scan:

- It is one PDF of 928 MB (MD5 `725b983ca6632da4dde42133e95bfc13`) with a separate PDF for each image. Many viewers show only its cover page. `Fe2192` holds parts 1 to 4, and `Fe2191` parts 5 to 9.
- 23 images were viewed, among them the beginning and end of both volumes. That no page is missing has not been checked.
- The uploader marked it as public domain. Whether the library sets conditions for its images has not been checked.

About the edition:

- **Errors:** part 1 begins with a table of errors and corrections from the scholars of al-Azhar, by part, page and line. Entries marked ص were already corrected in this printing. Seven entries concern the pilot. Record each as a documented correction (Section 9.3).
- **Tashkeel:** it is extensive but not complete. Common words and formulas, such as حدثنا and صلى الله عليه وسلم, are often left without it. Transcribe what is printed, and do not fill the gaps silently.
- **Variants:** signs above the words and notes in the margins record the readings of different transmitters. The first release may leave them out, if the application says so.
- **Numbering:** the edition prints no Hadith numbers, so they come from elsewhere (Section 6.1).

**Method,** as for the Pickthall translation in Ayah:

1. Transcribe the text from the scans, including the tashkeel.
2. Compare it with independent digital texts to find errors. These texts are used only for comparison and are not redistributed.
3. Settle each difference by looking at the scan, never by majority. Record it.
4. Have a qualified person review the result (Section 9.2).

A machine may help to transcribe or to find differences. Its output counts as unreviewed until a person has checked it against the scan.

**Pilot:** the first three books (Revelation, Belief, Knowledge), pages 6 to 39 of part 1, images `Fe2192_018` to `Fe2192_034`. These are numbers 1 to 134 in the numbering that ends at 7563, under 2% of the collection by number. Record the hours needed and the errors found. Then decide whether to continue with the whole collection, look for help, or choose a smaller work.

**First trial:** the Book of Revelation, unreviewed, is in [`docs/data-sources/trial-revelation`](../data-sources/trial-revelation/README.md). No misread word was found, but about 5% of the vowel marks in the first draft were wrong (since corrected), mostly marks that are usual in Arabic but not printed. Comparison with digital texts pointed to only one of these, so every line needs a second, enlarged reading that checks only whether each mark is printed.

## 7.2 Hadith datasets

### A. Open Hadith Data — mhashim6

Repository: https://github.com/mhashim6/Open-Hadith-Data

Provides:

- Nine classical collections.
- Arabic texts with tashkeel.
- Arabic texts without tashkeel.
- CSV datasets.
- Hadith elaborations.

Potential use:

- Initial dataset investigation.
- Arabic text comparison.
- Search implementation experiments.

Licensing and source provenance must be independently verified before redistribution.

### B. Open Hadith Data — Jaguar16

Repository: https://github.com/Jaguar16/open-hadith-data

Provides:

- Approximately 46,891 Hadith records.
- 17 collections.
- Arabic and English.
- JSON, CSV and SQLite.
- Structured metadata.

The repository declares its structured data CC0 and claims the original Arabic texts are public domain.

Important restriction: the English translations are sourced from Sunnah.com and may have separate copyright restrictions. The repository also states that its data was extracted from Sunnah.com.

**Decision:** Use as a research and comparison resource, not as an automatically approved redistribution source. Obtain appropriate permission or establish independent lawful provenance before importing its contents.

### C. Verified Arabic Hadith Data — samt-qa

Repository: https://github.com/samt-qa/open-hadith-data

Examined on 2026-12-27, at commit `76b880b`. The findings come from the project's own documentation and files. The texts themselves were not checked.

Strengths:

- 27 collections, including the Nine Books, as structured data.
- Texts compared with other editions, with every correction documented.
- Unusually open about its methods and limits.

Limits:

- **Tashkeel:** the vowelled text of all Nine Books is an AI-generated draft. Every record is marked `draft`, without a reviewer.
- **Rights:** the base texts come from files of al-Maktaba al-Shamela and Turath, whose license for publication its provenance record calls unresolved. Its CC BY 4.0 license covers the project's own work, not the work of modern editors. Its `external/` folder is not covered at all.
- **Links between collections:** computed, not reviewed. The project estimates that about a fifth are missed.
- **Narrator identities:** mostly automatic in several collections, with an error rate that it estimates may reach about 5% for rarer names in Musnad Ahmad.

**Decision:** Use for comparison and to find likely errors, not as the source of the published text. Its links and narrator data may later suggest candidates for human review. Report errors found in it to the project.

### D. LK-Hadith-Corpus

Repository: https://github.com/ShathaTm/LK-Hadith-Corpus

Provides a bilingual Arabic-English Hadith corpus associated with Leeds University and King Saud University.

Its documented structure includes:

- Arabic and English narrations.
- Isnad and matn separation.
- Chapter and section metadata.
- Hadith numbering.
- Grading fields.

**Decision:** Investigate for NLP research, comparison and structural reference. Do not assume that its translations and annotations can be redistributed without checking their licenses.

## 7.3 Open Islamicate Texts Initiative (OpenITI)

Website: https://openiti.org/

Documentation: https://openiti.org/documentation/

Repository: https://github.com/OpenITI

OpenITI provides a large corpus of classical Arabic and other Islamicate texts.

Important characteristics:

- Machine-readable historical texts.
- Scholarly metadata.
- Textual provenance.
- Multiple digitizations where available.
- Academic research orientation.

OpenITI publishes its corpus under CC BY-NC-SA 4.0.

This license permits use under its conditions, including attribution, non-commercial restrictions and share-alike obligations.

**Decision:** Valuable for scholarly reference and possible integration if the project's licensing strategy is compatible. It should not be treated as unrestricted public-domain data.

## 7.4 Sunnah.com

Website: https://sunnah.com/

Developer API: https://sunnah.com/developers

Sunnah.com is a useful reference resource containing Arabic Hadith texts, translations, references and scholarly information.

However, its terms restrict scraping and mass reproduction.

**Decision:** Use as a reference and verification destination. Do not scrape or redistribute its content without the necessary permission.

## 7.5 Classical Arabic editions

Later collections follow the same process as the first (Section 7.1), and are evaluated one by one:

1. Identify a specific source edition.
2. Record bibliographic information.
3. Obtain a legally reusable digital transcription or create an independent transcription from a legally accessible edition.
4. Compare the transcription against the edition.
5. Record textual discrepancies.
6. Publish only after the review requirements are satisfied.

Modern editorial introductions, footnotes, annotations, critical apparatus and scholarly grading must be evaluated separately from the underlying classical text.

## 7.6 Arabic fonts

Potential resources:

- Amiri: https://github.com/aliftype/amiri
- Noto Naskh Arabic: https://fonts.google.com/noto/specimen/Noto+Naskh+Arabic
- Scheherazade New: https://software.sil.org/scheherazade/

The application should select fonts based on legibility, correct Arabic shaping, diacritic placement and browser compatibility.

Verify the specific font license and package the selected font locally.

## 7.7 Libraries

Use the libraries that Ayah uses (Section 5.2). Dexie.js, Fuse.js and Lunr.js are not needed: Ayah's notebook and search work without them, and fuzzy matching would blur the difference between exact and approximate results.

All third-party dependencies must have compatible licenses and be locked for reproducible builds.

# 8. Data Licensing Policy

Riwayah should maintain separate licenses for software and datasets.

## 8.1 Application source code

Recommended: MIT License.

The application source code should be freely reusable, modifiable and distributable.

## 8.2 Dataset licensing

Each dataset must have its own license and attribution record.

Potential categories:

- Public-domain classical text.
- CC0 structured data.
- CC BY licensed data.
- CC BY-NC-SA licensed corpus.
- Copyright-restricted translation.
- Copyright-restricted editorial content.
- Unknown or unresolved licensing.

The application must never imply that an entire dataset is public domain merely because its underlying classical work is old.

## 8.3 Dataset manifest

Every distributed dataset should include a machine-readable manifest containing:

- Dataset identifier.
- Dataset version.
- Collection coverage.
- Source edition.
- Source URL or bibliographic reference.
- License identifier.
- Attribution text.
- Review status of the letters and of the tashkeel.
- Content hash.
- Known limitations.

Datasets with unresolved redistribution rights must not be bundled into official releases.

# 9. Quality Assurance and Textual Integrity

Textual integrity is a core product requirement.

## 9.1 Source preservation

- Preserve original source wording.
- Never silently normalize stored Arabic text.
- Keep tashkeel and non-tashkeel versions distinct.
- Record source numbering.
- Preserve documented textual variants.
- Do not silently merge narrations from different editions.

## 9.2 Verification

Automated checks:

- Schema validation.
- Duplicate and missing identifiers, including changes to published ones.
- Missing references.
- Valid Arabic characters and order of marks.
- Completeness of books and chapters.
- Checksums, and exact reproduction of the source from the generated files.
- Existing tests from earlier corrections.

Automated tests can detect structural and technical problems but cannot establish that a text is correct or authentic.

### Review status

| Status | Meaning |
|---|---|
| `unreviewed` | No person has checked it against the source edition, whatever a program has compared |
| `sampled` | A qualified person has checked a stated sample. The size and the errors found are published |
| `reviewed` | A qualified, named person has checked all of it against the source edition |

- The application shows the status of the letters and of the tashkeel for each book.
- The word "verified" is used only for `reviewed`.
- Machine-generated tashkeel is always labelled as such until it is reviewed.
- A book enters the first public release only if its letters and tashkeel are at least `sampled`. Before that, it may appear only in a preview that says the text is unreviewed.

A reviewer must read vowelled classical Arabic with confidence and be used to working with Hadith texts. Finding one is part of Phase 1, because no program can replace this step.

## 9.3 Correction management

Each correction should include:

- Record identifier.
- Original value.
- Proposed value.
- Reason for correction.
- Supporting source.
- Reviewer.
- Review status.
- Date.
- Change history.

Corrections should be reviewable and reproducible.

A correction to a digitization must never be presented as an independent scholarly judgment.

# 10. Security and Privacy

Riwayah should operate without collecting user information.

Requirements:

- No registration.
- No authentication.
- No analytics by default.
- No advertising.
- No tracking pixels.
- No remote personal-data storage.
- No unnecessary external requests.

Personal notes and bookmarks remain in IndexedDB.

Provide export and deletion functionality for locally stored user data.

The application must validate imported user files and avoid unsafe HTML rendering.

The Service Worker must use a controlled caching strategy and should never silently replace a dataset with an unverified version.

# 11. Performance and Scalability

The application should remain usable on ordinary computers and mobile devices.

Requirements:

- Lazy-load collection data.
- Divide large collections into smaller files.
- Measure search on a low-end phone before adding workers or indexes (Section 3.2).
- Avoid loading every collection into memory.
- Use compressed static assets.
- Cache frequently used resources.
- Provide dataset download-size information.

GitHub Pages has static hosting constraints. Large datasets should be evaluated for repository size, deployment time and bandwidth.

If the complete corpus becomes too large for practical static hosting, provide optional downloadable dataset packages hosted through GitHub Releases or another compatible static distribution mechanism.

The core application must remain functional without any hosted backend.

# 12. Development Roadmap

Development should be incremental and suitable for a solo developer. Phases 1 to 3 make up the first public release.

## Phase 1 — Text Pilot

- Decide the open questions that block it (Section 19).
- Define the identifiers and the schemas.
- Settle the rights to the scans, and check that they are complete.
- Transcribe and compare the first three books of Sahih al-Bukhari.
- Find a reviewer, and have a sample reviewed.
- Publish the method, the errors found and the hours needed.

**Decision at the end:** continue with the whole collection, or change the plan.

## Phase 2 — Offline Reader

May begin during Phase 1, with the pilot text.

- Application set up from Ayah's parts (Section 5.2).
- Navigation by book, chapter and number.
- Arabic display settings, light and dark themes.
- Source and review status.
- Offline reading, and separation from Ayah's storage.

Done when every Hadith of the pilot can be read with the network disabled, and the generated files reproduce the source exactly.

## Phase 3 — Search and Notebook

- Arabic search, with exact and normalized matches kept apart.
- Search by reference number.
- Bookmarks and notes, with export and import.

Done when search works offline at a measured, acceptable speed on a low-end phone, and an export can be restored in a new browser profile.

**First public release.** More books are added as they pass Section 9.2.

## After the first release

Without a fixed order, each when its data is ready:

- The remaining books of Sahih al-Bukhari.
- A translation with settled rights.
- Links to verses in Ayah (Section 4.6).
- Interface languages.
- A second collection, then Hadith Comparison.
- Scholarly Assessments.
- Isnad Explorer.

# 13. Testing Strategy

Testing should cover:

### Unit tests
- Arabic normalization.
- Search matching.
- Reference parsing.
- Data schema validation.
- Permanence of identifiers.
- Local storage operations.

### Integration tests
- Collection loading.
- Hadith navigation.
- Search filtering.
- Export and import.
- Bookmark persistence.
- Offline data retrieval.
- Riwayah and Ayah on the same origin, without affecting each other.

### Browser tests
- Desktop rendering.
- Mobile rendering.
- Arabic RTL layout.
- Light and dark themes.
- Keyboard navigation.
- Screen-reader accessibility.
- Offline operation.

### Data tests
- Collection completeness.
- Duplicate records.
- Missing references.
- Textual checksums.
- Provenance completeness.
- License manifest validation.

Automated CI should block releases when critical data-integrity or licensing checks fail.

# 14. Repository Structure

The structure follows Ayah's:

```text
riwayah/
├── .github/workflows/
├── docs/
│   ├── product/
│   ├── design/
│   └── data-sources/
├── public/
│   ├── data/
│   │   └── bukhari/
│   │       ├── source/        # Transcription, never edited by scripts
│   │       ├── books/         # Generated
│   │       ├── manifest.json
│   │       └── checksums.json # Generated
│   ├── fonts/
│   └── icons/
├── schemas/
├── scripts/
│   ├── generate-data/
│   └── compare-sources/
├── src/
│   ├── components/
│   ├── composables/
│   ├── services/
│   ├── stores/
│   ├── types/
│   └── views/
├── tests/
│   ├── data-validation/
│   ├── e2e/
│   └── unit/
├── index.html
├── LICENSE
├── README.md
├── THIRD_PARTY_NOTICES.md
└── package.json
```

# 15. Release and Deployment

Riwayah will be hosted through GitHub Pages.

Deployment requirements:

- Static build output.
- GitHub Actions CI.
- Automated tests.
- Dataset validation.
- License validation.
- Reproducible build.
- Versioned releases.
- No server-side deployment dependencies.

The application should support deployment under a GitHub project-site path, not just a custom domain.

Official releases should include:

- Application version.
- Dataset versions.
- Changelog.
- Source attribution.
- License notices.
- Known limitations.

# 16. Non-Goals

The following are explicitly outside the initial project scope:

- Issuing independent fatwas.
- Automatically determining Hadith authenticity.
- Replacing qualified Hadith scholars.
- Generating AI-based religious verdicts.
- Social networking.
- User accounts.
- Cloud synchronization.
- Commercial subscriptions.
- Centralized user databases.
- Hosting copyrighted translations without permission.

AI-assisted textual comparison may be considered later, but it must remain optional, transparent and separate from scholarly judgments.

# 17. Definition of Success

The first release succeeds when users can:

1. Read a documented Arabic text whose review status is plain to see.
2. Navigate by book, chapter and reference number.
3. Search the Arabic text with and without tashkeel.
4. Examine where the text comes from and how it was checked.
5. Keep bookmarks and notes on their device, and take them elsewhere.
6. Do all of this offline.
7. Download and reuse the application and the datasets that may be distributed.

In the longer term, users can also read a translation, compare narrations through reviewed relationships, and explore transmission chains built on reviewed narrator data.

The project should prioritize textual reliability and transparency over the number of collections available.

# 18. Long-Term Vision

Riwayah and Ayah should form the foundation of an open-source family of Islamic knowledge applications.

Both projects should remain independently usable, openly developed and free from mandatory centralized infrastructure.

They should share:

- Design principles.
- Accessibility standards.
- Internationalization conventions.
- Documentation practices.
- Data provenance principles.
- Privacy philosophy.

However, each application should retain its own domain-specific data model and scholarly requirements.

**Ayah preserves and presents the Qur'anic text.**

**Riwayah preserves and explores the transmitted Hadith literature.**

Together, they provide complementary tools for accessing two important bodies of Islamic textual heritage.

# 19. Decisions and Open Questions

## Decisions

1. The first release contains one collection, Sahih al-Bukhari, in Arabic.
2. Its text is transcribed from the Sultaniyya edition. Existing digital texts serve only for comparison.
3. A pilot of three books comes before the rest.
4. Nothing is called verified until a qualified, named person has reviewed it.
5. Riwayah uses Ayah's technology and begins with copies of its parts, not a shared library.
6. Offline reading is part of the first reader. Export and import ship with notes.
7. Identifiers are permanent, and separate from the numbers of editions.
8. Comparison, the Isnad Explorer and assessments wait for reviewed data.
9. Search begins without an index.

## Open questions

Before the pilot:

1. Does the Millet Library, or the body that publishes its images, set conditions for using the scans (Section 7.1)?
2. Which numbering are the identifiers based on, and may it be used freely?
3. Who can review the text?

Before the first release:

4. Is Riwayah published under the same `github.io` account as Ayah, or at a separate address?
5. Is a sample review enough for the first release, and how large must it be?

Later:

6. Is there an English, Indonesian or Japanese translation that may be used, or a rights holder who would give permission?

---

**Project motto:**

*Preserve the text. Trace the source. Explore the knowledge.*

**Riwayah — رواية**  
*An open-source Hadith research and study platform.*
