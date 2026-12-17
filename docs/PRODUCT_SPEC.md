# Product specification

## Product

SyneMaze Film Studio is an AI-assisted production workspace for creators and branded-content teams. It turns an idea or brief into structured story data, reusable assets, shot-level variants, an approved timeline, reproducible sponsor-placement geometry, and provenance-aware exports.

It is not a proprietary foundation video model. In this milestone, generation is deterministic and local unless an explicitly configured external adapter says otherwise.

## Capability map

| Need | SyneMaze feature | Delivery status target |
| --- | --- | --- |
| Start from an idea, brief, script, image, or reference video | New Project wizard + rights declaration | Implemented locally |
| Keep story knowledge outside chat | Story document, scenes, beats, shot notes | Implemented locally |
| Reuse people, places, props, brand rules | Versioned Asset Bible | Implemented locally |
| Plan shot by shot | Storyboard grid/list and focused shot editor | Implemented locally |
| Generate and compare media | Capability-aware provider jobs and variants | Deterministic mock; external optional |
| Assemble approved media | Deliberately simple multi-track timeline | Implemented locally |
| Caption, title, mix, and brand | Caption/audio/title/overlay timeline items | Implemented locally |
| Export and trace provenance | MP4 presets + poster/captions/JSON manifest | Local FFmpeg path |
| Measure sponsor placement | Reproducible overlay geometry and evidence | Implemented locally |
| Evaluate attention, sentiment, ROI, or brand safety | Research-only metrics | `Not measured` |

## Roles

- Creator owns projects and performs production work.
- Reviewer accesses only shared projects and can comment or decide approvals.
- Admin sees provider/queue/storage health and aggregate local usage, never raw secrets.

## Core workflow

Create project → approve local story plan → curate Asset Bible → build and reorder shots → generate/compare/approve variants → arrange timeline → add captions/audio/logo overlay → inspect sponsor evidence → review → export video and manifest.

## UX principles

- Structured data is primary; the assistant proposes next actions without becoming the database.
- Every generated item states `Mock`, `Externally generated`, or `Legacy animatic`.
- Status is expressed with text and iconography, not color alone.
- Desktop supports dense production work; mobile emphasizes review, comments, approval, and small edits.
- English and Turkish copy comes from dictionaries with a visible selector.

## Explicit non-claims

- No claim of generated motion from the legacy animatic.
- No hard-coded quality, coherence, attention, sales lift, sentiment, ROI, or brand-safety scores.
- No fake customers, testimonials, usage totals, prices, or provider success states.
