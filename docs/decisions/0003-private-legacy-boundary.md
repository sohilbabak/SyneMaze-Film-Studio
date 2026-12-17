# ADR 0003: Preserve private legacy material outside the app

Status: Accepted

Submission documents, office forms, the official stamp, proposal PDFs/LaTeX, the nested checkout, and generated legacy videos remain in their original locations and are never copied under an application `public` directory. The app uses original, non-sensitive demo content and an approved product logo only.

## Addendum, 17 November 2026: imagery for the UI/UX redesign

The redesign spec (`docs/superpowers/specs/2026-11-16-ui-ux-redesign-design.md`, approved by the owner) widens "original demo content" for imagery only. Two kinds of image now live under `apps/web/public/media/`:

- `legacy/`: the five raw AI keyframes from `Prototip_Video_SynergyMazeAI/assets/`, the owner's own legacy animatic material, copied byte for byte after a full-resolution check for text, logos, company names, stamps, forms and identifiable faces. The app labels them `Legacy animatic`. No legacy video and nothing else from that folder is copied.
- `stock/`: twenty free-licence stock stills (Unsplash, Pexels) from the owner-approved list, with no identifiable faces. The app labels them `Mock fixture` or `Sample still`; source, author and licence are in `docs/MEDIA_CREDITS.md`.

Everything else in this decision stands: no submission document, form, stamp, signature, proposal text or legacy video is copied into the app.
