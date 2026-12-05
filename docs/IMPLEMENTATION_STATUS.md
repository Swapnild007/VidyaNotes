# Implementation and release status

## Scope

The curriculum specification defines six primary subjects and 152 non-overlapping baseline module entries. The reader now includes 25 original manuscripts in 9 drafted modules, including the four mathematics foundations chapters for AI:

| Subject | Authored lessons | Drafted modules | Baseline modules |
|---|---:|---:|---:|
| AI | 7 | 2 | 38 |
| Full Stack | 3 | 1 | 27 |
| Excel | 5 | 2 | 22 |
| Power BI | 3 | 1 | 19 |
| Tableau | 3 | 1 | 17 |
| Python & Programming | 4 | 2 | 29 |
| Total | 25 | 9 | 152 |

A drafted module is not a completed or reviewed module. Some drafted modules have further topics remaining. No blank content is displayed as a completed lesson. All editorial and technical review records must be completed before release, with module-level coverage evidence and lesson-level review evidence. The remaining 143 modules have no authored lessons yet.

## Implemented functionality

- Responsive category catalog and nested course/lesson navigation.
- Complete reader and notebook views for all authored manuscripts.
- Internal prerequisite references without gating, section outline, next/previous reading.
- Full-text search across local material; full lesson and code copy with selectable text fallback.
- Local bookmarks, personal notes and reading positions; JSON backup export and non-destructive merge.
- Light, notebook paper and dark themes; text sizing.
- Build emits versioned same-origin offline cache and hash-route compatible static assets.
- All runtime assets and lesson data stay in the static package. Academic references are optional attribution links.
- GitHub Actions workflow verifies and gates publication exclusively to GitHub Pages.

## Verification and limitations

- Node content/build/format/state tests and independent arithmetic checks run with `npm test`.
- Authored Python examples are actually executed with exact output verification. The example HTML/CSS/JS application is exercised by the browser test.
- Excel, DAX and Tableau examples use original inputs and independently reconciled expected numbers. These examples have not been executed in the proprietary desktop products.
- The browser test covers widths 320, 390, 768, 1024, and 1440 CSS pixels and real reading, search, copy, notes, bookmarks, settings, backup, resume, offline navigation and direct routes. Its status must be established by actual test results, not the presence of the test file.
- The 14 checks in the baseline audit are engineering safeguards, not a comprehensive penetration test, full accessibility certification or proof of educational completeness.
- Completely author the remaining scope, review reference mappings and version-sensitive product details, and record substantive coverage evidence before publication. Technical checks cannot replace expert editorial review.

**Academic release decision: NO-GO until the entire approved curriculum is genuinely complete and verified. The verified development preview is available for UI and draft lesson review.**
