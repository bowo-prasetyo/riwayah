# Riwayah — Product & Technical Design Document

**Project name:** Riwayah (رواية)  
**Relationship:** Sister application to Ayah (آية)  
**Product type:** Open-source Hadith reading, research and study platform  
**Hosting:** GitHub Pages  
**Architecture:** Static, client-side, offline-first web application  
**Backend:** None  
**Initial language:** English interface with original Arabic Hadith texts  
**Planned languages:** Arabic, English, Indonesian and Japanese  
**License strategy:** Open-source software license, with independent licensing and attribution for every dataset.

**Tagline:** Read. Search. Compare. Understand.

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

# 2. Product Scope

Riwayah will combine six primary capabilities:

1. Hadith Library
2. Advanced Hadith Search
3. Hadith Comparison
4. Isnad Explorer
5. Scholarly Assessment and References
6. Personal Study Workspace

The application should be useful to ordinary readers, students, teachers, and researchers without requiring advanced technical knowledge.

# 3. Functional Requirements

## 3.1 Hadith Library

The Hadith Library is the application's foundation.

Users can browse Hadith collections through a hierarchical structure:

Collection → Book → Chapter → Hadith

### Initial collections

The initial roadmap includes:

- Sahih al-Bukhari (صحيح البخاري)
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

The initial implementation should start with one carefully verified collection rather than importing every available dataset immediately.

### Hadith reading interface

Each Hadith page should provide:

- Original Arabic text with tashkeel.
- Arabic text without tashkeel, when available.
- Translation, when legally reusable.
- Collection name.
- Book and chapter.
- Hadith reference number.
- Narrator information, when available.
- Isnad and matn separation, when supported by the source.
- Scholarly grading and its attribution, when available.
- Source edition and provenance.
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

Disabling tashkeel in the interface must never modify the original stored text.

## 3.2 Advanced Hadith Search

Search should support Arabic and translated text.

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

Use a prebuilt inverted index for larger datasets, with IndexedDB for persistent local indexes and Web Workers for background search.

The search engine must not require a remote search service.

## 3.3 Hadith Comparison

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

Automatically generated similarity suggestions must be clearly labeled as unverified.

## 3.4 Isnad Explorer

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

Incomplete chains must be identified as incomplete rather than visually implying that missing information is known.

## 3.5 Scholarly Assessments and References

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

## 3.6 Personal Study Workspace

Users can organize their own research without creating accounts.

### Features

- Bookmarks.
- Personal notes.
- Custom Hadith collections.
- Reading history.
- Reading progress.
- Recently viewed Hadiths.
- Export and import of personal data.

### Storage

Use IndexedDB for persistent local data.

Personal notes and bookmarks must remain on the user's device.

The application must provide an export format that allows users to back up and restore their data.

No personal study information should be transmitted to a remote server.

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

Riwayah should not simply duplicate Ayah's interface. Its design should accommodate the additional complexity of Hadith references, narrators, transmission chains, and scholarly assessments.

## 4.2 Main navigation

Suggested primary navigation:

- Home
- Collections
- Search
- Comparison
- Isnad
- Bookmarks

Settings and personal study tools can be accessible through secondary navigation.

## 4.3 Home page

The home page should provide:

- Application introduction.
- Search field.
- Collection shortcuts.
- Recently viewed Hadiths.
- Bookmarks.
- Reading progress.
- Links to documentation and project information.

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

| Component | Proposed technology |
|---|---|
| Language | TypeScript |
| UI | HTML and CSS |
| Application | Vanilla TypeScript |
| Dataset | JSON |
| Local storage | IndexedDB |
| Search | Custom inverted index |
| Background tasks | Web Workers |
| Offline support | Service Worker |
| Visualization | SVG |
| Hosting | GitHub Pages |
| CI/CD | GitHub Actions |
| Testing | Vitest and browser automation |

Prefer a lightweight implementation. A large frontend framework should only be introduced if justified by actual complexity.

## 5.3 High-level architecture

GitHub Pages serves the static application and versioned datasets.

The browser executes all application functionality locally.

Main modules:

- Application Shell
- Collection Browser
- Hadith Reader
- Search Engine
- Comparison Engine
- Isnad Explorer
- Scholarly Assessment Viewer
- Personal Workspace
- Data Repository
- Offline Manager

## 5.4 Data loading

The application should load collection metadata first and retrieve individual collection datasets when needed.

Large collections should be divided into manageable files.

Suggested structure:

- Collection metadata.
- Book metadata.
- Chapter metadata.
- Hadith records.
- Narrator records.
- Narrator relationships.
- Hadith relationships.
- Scholarly assessments.

Use versioned datasets and integrity checks.

The application should handle missing or unavailable optional datasets gracefully.

## 5.5 Offline operation

Use a Service Worker to cache:

- Application shell.
- Stylesheets.
- JavaScript bundles.
- Fonts.
- Collection metadata.
- User-selected Hadith datasets.

IndexedDB stores:

- Bookmarks.
- Personal notes.
- Reading progress.
- Search indexes.
- User preferences.

Offline functionality must not be represented as complete until the required collection data has actually been cached.

Provide a clear indication of available offline collections.

# 6. Data Model and Schemas

A consistent, versioned data schema is essential.

Suggested entities:

## 6.1 Collection

```json
{
  "id": "bukhari",
  "name": {
    "en": "Sahih al-Bukhari",
    "ar": "صحيح البخاري"
  },
  "author": "Muhammad ibn Ismail al-Bukhari",
  "source_edition": {
    "publisher": null,
    "editor": null,
    "edition": null,
    "year": null
  },
  "provenance": [],
  "license": null
}
```

## 6.2 Hadith

```json
{
  "id": "bukhari-1-1",
  "collection_id": "bukhari",
  "book_id": "book-1",
  "chapter_id": "chapter-1",
  "reference": {
    "collection_number": "1",
    "edition_number": null
  },
  "arabic": {
    "text": "...",
    "tashkeel_available": true
  },
  "translation": [],
  "narrators": [],
  "isnad": null,
  "matn": null,
  "assessments": [],
  "relationships": [],
  "source_record": {
    "edition_id": null,
    "page": null,
    "provenance_id": null
  }
}
```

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
  "hadith_id": "bukhari-1-1",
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

These examples are illustrative schemas, not actual scholarly records.

The final schemas should be formally defined and validated before importing production data.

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

Data availability and licensing are among the most important project risks.

The underlying classical works may be public domain, but a particular digital transcription, modern edition, translation, annotation, or database can have separate rights.

Riwayah must evaluate each resource individually.

## 7.1 Hadith datasets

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

This is particularly interesting for Riwayah.

Its project documentation describes:

- Arabic Hadith texts.
- Nine Books and additional collections.
- Structured JSON.
- Comparison against independent editions.
- Documented source corrections.
- Explicit provenance documentation.

The project distinguishes between classical Hadith texts and modern editorial material, including annotations, grading and edition-specific diacritics.

Its declared licensing model separates:

- Code: MIT.
- Data and documentation: CC BY 4.0.
- Classical Hadith matn: public domain.
- Modern editorial material: subject to its own rights.

**Decision:** Investigate this as a potential primary data-source candidate. Review its provenance, exact release files, licenses and verification methodology before adoption.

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

## 7.2 Open Islamicate Texts Initiative (OpenITI)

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

## 7.3 Sunnah.com

Website: https://sunnah.com/

Developer API: https://sunnah.com/developers

Sunnah.com is a useful reference resource containing Arabic Hadith texts, translations, references and scholarly information.

However, its terms restrict scraping and mass reproduction.

**Decision:** Use as a reference and verification destination. Do not scrape or redistribute its content without the necessary permission.

## 7.4 Classical Arabic editions

In addition to digital datasets, Riwayah should establish a process for comparing transcriptions against authoritative printed editions.

Candidate works should be evaluated collection by collection.

The preferred workflow is:

1. Identify a specific source edition.
2. Record bibliographic information.
3. Obtain a legally reusable digital transcription or create an independent transcription from a legally accessible edition.
4. Compare the transcription against the edition.
5. Record textual discrepancies.
6. Publish only after the review requirements are satisfied.

Modern editorial introductions, footnotes, annotations, critical apparatus and scholarly grading must be evaluated separately from the underlying classical text.

## 7.5 Arabic fonts

Potential resources:

- Amiri: https://github.com/aliftype/amiri
- Noto Naskh Arabic: https://fonts.google.com/noto/specimen/Noto+Naskh+Arabic
- Scheherazade New: https://software.sil.org/scheherazade/

The application should select fonts based on legibility, correct Arabic shaping, diacritic placement and browser compatibility.

Verify the specific font license and package the selected font locally.

## 7.6 JavaScript libraries and tools

Potential resources:

- TypeScript: https://www.typescriptlang.org/
- Dexie.js: https://dexie.org/
- Fuse.js: https://www.fusejs.io/
- Lunr.js: https://lunrjs.com/
- Vitest: https://vitest.dev/
- Playwright: https://playwright.dev/

Use libraries selectively.

A custom Arabic-aware search normalization layer will be required even if an existing indexing or search library is adopted.

All third-party dependencies must have compatible licenses and be pinned or locked for reproducible builds.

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
- Verification status.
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

Implement:

- JSON Schema validation.
- Duplicate identifier detection.
- Missing-reference detection.
- Arabic Unicode validation.
- Tashkeel consistency checks.
- Collection and chapter integrity checks.
- Dataset checksum verification.
- Automated regression tests.
- Human textual review.

Automated tests can detect structural and technical problems but cannot establish scholarly authenticity.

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
- Build search indexes incrementally.
- Perform expensive operations in Web Workers.
- Avoid loading every collection into memory.
- Use compressed static assets.
- Cache frequently used resources.
- Provide dataset download-size information.

GitHub Pages has static hosting constraints. Large datasets should be evaluated for repository size, deployment time and bandwidth.

If the complete corpus becomes too large for practical static hosting, provide optional downloadable dataset packages hosted through GitHub Releases or another compatible static distribution mechanism.

The core application must remain functional without any hosted backend.

# 12. Development Roadmap

Development should be incremental and suitable for a solo developer.

## Phase 1 — Foundation and Data Integrity

Objectives:

- Establish repository structure.
- Define application architecture.
- Define JSON schemas.
- Establish licensing policy.
- Investigate and select an initial Hadith source.
- Document source provenance.
- Implement the Arabic reader.
- Establish textual verification procedures.

Deliverable: A working reader for one legally reusable, documented Hadith collection.

## Phase 2 — Hadith Library and Search

Objectives:

- Collection navigation.
- Book and chapter navigation.
- Hadith detail pages.
- Arabic display preferences.
- Arabic-aware search.
- Reference navigation.

Deliverable: A usable Hadith reading and search application.

## Phase 3 — Personal Study and Offline Support

Objectives:

- Bookmarks.
- Personal notes.
- Reading progress.
- IndexedDB storage.
- Data export and import.
- Service Worker.
- Offline dataset support.

Deliverable: A privacy-respecting, offline-capable study application.

## Phase 4 — Hadith Comparison

Objectives:

- Cross-collection navigation.
- Related narration metadata.
- Textual comparison.
- Variation highlighting.
- Relationship provenance.

Deliverable: A research-oriented comparison tool.

## Phase 5 — Isnad Explorer

Objectives:

- Narrator schema.
- Narrator identity resolution.
- Teacher-student relationships.
- Transmission chain visualization.
- Biographical references.

Deliverable: An interactive transmission-chain research tool.

## Phase 6 — Scholarly Assessments and Expansion

Objectives:

- Assessment schema.
- Attributed scholarly grading.
- Additional collections.
- More translations.
- Extended bibliographic references.
- Improved accessibility and internationalization.

Deliverable: A comprehensive Hadith research and study platform.

# 13. Testing Strategy

Testing should cover:

### Unit tests
- Arabic normalization.
- Search matching.
- Reference parsing.
- Data schema validation.
- Relationship classification.
- Local storage operations.

### Integration tests
- Collection loading.
- Hadith navigation.
- Search filtering.
- Comparison display.
- Narrator navigation.
- Bookmark persistence.
- Offline data retrieval.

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

Suggested initial structure:

```text
riwayah/
├── .github/
│   └── workflows/
├── docs/
│   ├── architecture/
│   ├── data-sources/
│   ├── licensing/
│   ├── verification/
│   └── decisions/
├── public/
│   ├── fonts/
│   ├── icons/
│   └── manifest.json
├── data/
│   ├── manifests/
│   ├── collections/
│   ├── narrators/
│   ├── relationships/
│   └── assessments/
├── schemas/
│   ├── collection.schema.json
│   ├── hadith.schema.json
│   ├── narrator.schema.json
│   └── assessment.schema.json
├── src/
│   ├── app/
│   ├── reader/
│   ├── collections/
│   ├── search/
│   ├── comparison/
│   ├── isnad/
│   ├── assessments/
│   ├── workspace/
│   ├── storage/
│   ├── workers/
│   └── styles/
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── browser/
│   └── data/
├── index.html
├── LICENSE
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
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

Riwayah will be considered successful when users can:

1. Browse a verified, documented Hadith collection.
2. Read original Arabic narrations.
3. Search Arabic text with and without tashkeel.
4. Navigate collection, book, chapter and Hadith references.
5. Examine source provenance.
6. Save bookmarks and notes locally.
7. Use the application offline after downloading the required resources.
8. Compare narrations when verified relationship data is available.
9. Explore transmission chains when reliable narrator data is available.
10. Download and independently reuse the application and legally distributable datasets.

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

---

**Project motto:**

*Preserve the text. Trace the source. Explore the knowledge.*

**Riwayah — رواية**  
*An open-source Hadith research and study platform.*
