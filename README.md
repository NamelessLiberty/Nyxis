# Nyxis

Self hosted Finance stuff

## Structure

- `Next/` — Next.js frontend (port `10009`)
- `Elysia/` — Elysia v2 API backend (port `11009`)
- `Lib/` — Shared client types and components (`@NamelessLiberty/nyxis-lib`)
- `nyxis.json` — App configuration (ports, enabled targets, version, Infisical settings)

## Configuration

1. **App config (`nyxis.json`):**
   - Enable/disable `next` and `elysia` targets and adjust ports (`10009` / `11009`).
   - Configure `infisical.env`, `infisical.path` (`/nyxis`), and `infisical.projectId`.
2. **Environment variables (`.env.nyxis`):**
   - Pull from Infisical (also regenerates `Elysia/src/env/env.ts` and `env.d.ts`):
     ```bash
     bun run infisical-get
     ```
   - Or create `.env.nyxis` manually (at minimum `RATE_LIMIT_SECRET`) and run:
     ```bash
     bun run update-env
     ```
   - Push local changes back to Infisical:
     ```bash
     bun run infisical-push
     ```
3. **CI/CD (`.woodpecker.yml`):**
   - Configure repository secrets in Woodpecker: `infisical_token`, `elysia_url`, `next_url`.

## Starting & Building

- **Development (runs enabled targets with `.env.nyxis` injected):**
  ```bash
  bun dev
  ```
- **Build (Next.js + Elysia AOT binary):**
  ```bash
  bun build
  ```
- **Start production build:**
  ```bash
  bun start
  ```
- **Docker Compose:**
  ```bash
  docker compose up -d --build
  ```
- **Tests & Typecheck:**
  ```bash
  bun test
  bun check-types
  ```
- **Version Bump:**
  ```bash
  bun bump <major|minor|hotfix>
  ```
