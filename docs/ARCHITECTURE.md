# Architecture

## Decision summary

SyneMaze Film Studio is a TypeScript modular monolith with a separate worker entry point. Domain logic, provider contracts, persistence, UI primitives, and media/export logic are split into workspace packages without creating networked microservices.

## Runtime shape

```text
Browser
  → Web app / server route handlers
      → authorization-aware repositories
      → project/story/asset/timeline domain services
      → generation/export job records
  → private object store (signed access only)

Worker
  → generation queue → provider adapter → variant + provenance
  → export queue → FFmpeg/ffprobe → artifacts + manifest + checksums
```

The documented production-shaped stack is Next.js, PostgreSQL, Redis/BullMQ, MinIO, and FFmpeg. The default demo uses deterministic mock providers and local development storage so it starts without paid API credentials.

## Data and authorization

Stable string IDs, timestamps, revision numbers, soft deletion where appropriate, foreign-key constraints, and ownership indexes are defined in the database package. Every project query receives an authenticated actor and checks ownership or explicit membership. Admin scope does not silently grant access to private project media.

## Job states

Generation: `draft → queued → submitted → running → succeeded | failed | canceled`.

Project: `draft → planning → storyboard → production → editing → review → exported | archived`.

Approval: `pending → approved | changes_requested | rejected`.

Domain functions validate each transition. Job submission uses idempotency keys. Transient failures use bounded exponential backoff with jitter; authentication, policy, validation, and insufficient-credit errors do not retry indefinitely.

## Provider contracts

`TextPlannerProvider`, `ImageProvider`, `VideoProvider`, and `SpeechProvider` expose identity, model configuration, capabilities, estimates when defensible, submit/status/cancel behavior, normalized state/errors, and provenance. Controls render from adapter capabilities. Cost remains unknown unless a provider supplies or documents a defensible value.

## Security model

- Server-side sessions in secure, HTTP-only cookies outside local development.
- Password hashing, input validation, CSRF-aware mutations, rate limits, and redacted logs.
- Upload rights confirmation and separate consent records for identifiable face/voice references.
- MIME/extension/signature/size/media metadata validation, normalized object keys, and checksums.
- No secrets or permanent object URLs in browser payloads.
- Project metadata export and soft-deletion workflows.

## Sponsor metrics

Only deterministic overlays inserted by the application are measured. Each result stores definition/version, exact inputs, timestamp, formula output, and evidence. Implemented formulas cover exposure seconds, exposure percent, logo/frame area percent, normalized center distance, appearance count, and safe-area violations. CV, attention, sentiment, ROI, and contextual brand-safety measures remain `Not measured`.

## Manifest flow

An export manifest binds project ID, timeline revision, ordered clips/items, providers/models, prompts/settings, transformations, timestamps, checksums, and known provenance. Export artifacts are valid only when their manifest timeline revision matches the rendered revision.
