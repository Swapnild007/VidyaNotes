# Implementation and release status

## Scope

The curriculum specification defines six primary subjects and 152 non-overlapping baseline module entries. The reader now includes 45 original manuscripts in 29 drafted modules. Excel has authored draft coverage of all 22 modules, now expanded to 180 substantive lesson sections (15,277 explanatory paragraph words, excluding formulas, examples and notes); editorial and proprietary-runtime review remain pending:

| Subject | Authored lessons | Drafted modules | Baseline modules |
|---|---:|---:|---:|
| AI | 7 | 2 | 38 |
| Full Stack | 3 | 1 | 27 |
| Excel | 25 | 22 | 22 |
| Power BI | 3 | 1 | 19 |
| Tableau | 3 | 1 | 17 |
| Python & Programming | 4 | 2 | 29 |
| Total | 45 | 29 | 152 |

A drafted module is not a completed or reviewed module. Some drafted modules have further topics remaining. No blank content is displayed as a completed lesson. All editorial and technical review records must be completed before release, with module-level coverage evidence and lesson-level review evidence. The remaining 123 modules have no authored lessons yet.

## Implemented functionality

- Responsive category catalog and nested course/lesson navigation.
- Complete reader and notebook views for all authored manuscripts.
- Internal prerequisite references without gating, section outline, next/previous reading.
- Full-text search across local material; full lesson and code copy with selectable text fallback.
- Copyable, automatically updated course cheat sheets on all six subject pages; each links to its actual reading and includes Excel formula examples where available.
- Local bookmarks, personal notes and reading positions; JSON backup export and non-destructive merge.
- Light, notebook paper and dark themes; text sizing.
- Build emits release-versioned assets and same-origin offline snapshots. Online navigation checks the network first, newly installed workers activate automatically after caching a coherent release, settings offer an update check, and the footer displays the library version.
- All runtime assets and lesson data stay in the static package. Academic references are optional attribution links.
- GitHub Actions workflow verifies and gates publication exclusively to GitHub Pages.

## Verification and limitations

- Node content/build/format/state tests and independent arithmetic checks run with `npm test`.
- Authored Python examples are actually executed with exact output verification. The example HTML/CSS/JS application is exercised by the browser test.
- Excel, DAX and Tableau examples use original inputs and independently reconciled expected numbers. These examples have not been executed in the proprietary desktop products. Excel's 20 new module readings include independently checked calculations, official Microsoft documentation references and explicit compatibility limitations; M, VBA, DAX and Office Scripts samples have not been executed in their respective hosts.
- Browser regression covers a simulated legacy five-reading cache upgrading to the current full Excel catalogue without clearing personal browser data, plus offline reload.
- The browser test covers widths 320, 390, 768, 1024, and 1440 CSS pixels and real reading, search, copy, notes, bookmarks, settings, backup, resume, offline navigation and direct routes. Its status must be established by actual test results, not the presence of the test file.
- The 14 checks in the baseline audit are engineering safeguards, not a comprehensive penetration test, full accessibility certification or proof of educational completeness.
- Completely author the remaining scope, review reference mappings and version-sensitive product details, and record substantive coverage evidence before publication. Technical checks cannot replace expert editorial review.

**Academic release decision: NO-GO until the entire approved curriculum is genuinely complete and verified. The verified development preview is available for UI and draft lesson review.**
