# SyneMaze Film Studio repository guide

## Scope

- Build and maintain the local SyneMaze Film Studio product in `apps/` and `packages/`.
- Treat the root proposal documents, office files, `LaTeX_AGY101_2026_REVIZE/`, the nested Git checkout, and the legacy animatic as private submission/reference material.
- Never copy a company stamp, tax/identity data, signatures, official forms, proformas, or confidential proposal text into `public/`, fixtures, screenshots, or browser-visible seed data.
- Existing user files are read-only legacy material unless a request explicitly names them for editing.

## Commands

```bash
pnpm install
pnpm db:migrate
pnpm db:seed
pnpm dev
pnpm test
pnpm lint
pnpm typecheck
pnpm build
pnpm test:e2e
```

Docker infrastructure is optional for the default offline demo and available through `docker compose up -d`. Copy `.env.example` to `.env.local`; never commit secrets.

## Engineering rules

- TypeScript strict mode; validate boundary input with Zod.
- Enforce project access in server queries/mutations, never only in UI code.
- Use explicit domain state machines and reject illegal transitions.
- Provider adapters must report capabilities; never display unsupported controls.
- Label local fixtures `mock`, legacy still-image animations `legacy animatic`, and unavailable research metrics `Not measured`.
- Store object keys and checksums, not permanent public URLs.
- Use accessible semantic controls, visible focus, localized UI strings, and responsive layouts.
- Keep `IMPLEMENTATION_PLAN.md` and `docs/STATUS.md` updated after each milestone.

## Definition of done

A change is done when the relevant user flow works, ownership checks remain intact, mock/external provenance is explicit, tests and typecheck pass, the production build succeeds, and affected routes have been browser-checked at desktop and mobile sizes.
