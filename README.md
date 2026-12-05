# VidyaNotes

Independent, self-contained technical notes for study from first principles. A mobile-first reading library and notebook, not an assessment system.

## Subjects

- Artificial Intelligence
- Full Stack Web Development
- Microsoft Excel
- Power BI
- Tableau
- Python & Programming

The approved, complete-scope specification is [CURRICULUM.md](CURRICULUM.md). The coverage manifest records the full syllabus even before lesson manuscripts are complete. Only authored readings are visible in the development reader. There are no gates between lessons, compulsory exercises, exams, question banks, labs, login or paid service dependencies.

## Current development milestone

The foundation is in active development. It has 45 original lesson manuscripts in 29 modules across the six subject families, including 25 Excel readings covering all 22 Excel modules at draft level. All six course pages offer copyable cheat sheets. The remaining approved learning content and deeper chapter-level expansion have not yet been completed and all manuscript review states are explicit. This is not a finished curriculum or a released product. See [implementation status](docs/IMPLEMENTATION_STATUS.md).

## Run locally

Node.js 24 and Python 3.12 or a compatible version are used for build and checks. The runtime is dependency-free and works as static files.

```sh
npm test
npm run build
npm run audit
npm run serve
```

Open the local server in a browser. The build uses relative URLs and hash navigation, and works at the repository's project-site path.

Browser checks (development only; no browser runtime or Playwright dependency is sent to a learner):

```sh
python -m pip install playwright==1.62.0
python -m playwright install chromium
npm run test:browser
```

## Authoring

- `content/catalog.json`: full approved module inventory and explicit editorial status.
- `content/sources.json`: verified source metadata and consultation dates.
- `content/lessons/`: lesson manuscripts grouped by primary subject.
- `tools/model.mjs`: schema, roadmap coverage and publication checks.
- `site/`: static reader, styles, official-free original icon drawings, and local preferences.
- `tools/build.mjs`: reproducible static build and versioned service worker.

Lesson text, diagrams, examples, output, glossary, notebook summaries and references are local; external references are attribution and optional verification only. Keep future content independent, original, accurate, version-aware, and reviewed against the complete approved scope. No institutional affiliation is claimed.

## Deployment: GitHub Pages only

Repository **Settings → Pages → Build and deployment → Source: GitHub Actions**. The repository workflow is already defined at `.github/workflows/verify-and-pages.yml`. No template or outside service is required.

The workflow verifies manuscripts, source/runtime integrity, examples, a 14-point baseline, and browser functionality. After all software and browser checks pass on main, GitHub Pages may serve a clearly labelled, non-indexed development preview for UI review. A complete academic release still requires all curriculum modules to be completed, reviewed against scope and explicitly published, with lesson review evidence. `npm run release:check` intentionally exits nonzero for an incomplete collection; the workflow runs this full-release check whenever the curriculum is marked ready. The preview is not a completed academic release.

UI preview and eventual release URL after successful GitHub Pages deployment: `https://swapnild007.github.io/VidyaNotes/`.

There is no Vercel configuration or backend requirement. Browsing, search, themes, personal notes and bookmarks are local. Offline reopening depends on successful caching and browser storage retention; there is no automatic cross-device sync. The backup controls work on local files.

Source code and authored notes are independent work. No university logo, curriculum manuscript or proprietary UI is republished. Sources are cited in each lesson.
