# Verification record — 19 August 2026

## Result

SyneMaze Film Studio is working locally at `http://localhost:3000/`.

| Check | Result |
| --- | --- |
| Local HTTP health | `HTTP/1.1 200 OK` on port 3000 |
| `pnpm test` | Passed: 3 files, 8 tests |
| `pnpm typecheck` | Passed across all 7 buildable workspace projects |
| `pnpm build` | Passed; Next.js production build and worker TypeScript build completed |
| `pnpm test:e2e` | Passed: 8/8 across Chromium desktop and WebKit mobile |

## Browser journeys covered

- Creator sign-in, complete four-step project wizard, and structured workspace entry.
- Mock generation, failed-job retry, variant state, and export lifecycle.
- Reviewer access to the shared project and denial of a creator-private project.
- Mobile production and review layouts without horizontal overflow.

## Local accounts

| Role | Email | Password |
| --- | --- | --- |
| Creator | `creator@synemaze.local` | `creator-demo` |
| Reviewer | `reviewer@synemaze.local` | `reviewer-demo` |
| Admin | `admin@synemaze.local` | `admin-demo` |

These credentials are development fixtures only. Seeded passwords are stored as scrypt hashes in `.data/development-accounts.json`.
