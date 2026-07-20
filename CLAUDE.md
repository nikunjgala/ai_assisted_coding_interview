# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Structure

This is a monorepo for the Brex AI Assisted Interview Playground — a minimal "message" system used as a coding-interview starting point. It contains **two interchangeable backend implementations** (pick one to run against) and a single frontend:

- `backend-kotlin/` — Spring Boot (Kotlin) backend, REST + GraphQL, H2 in-memory DB
- `backend-python/` — FastAPI (Python) backend, REST + GraphQL (Strawberry), SQLite via SQLAlchemy
- `frontend/` — T3 Stack (Next.js App Router + TypeScript + Tailwind + Apollo Client)

Both backends expose the same shape of API (message CRUD) and are meant to be run one-at-a-time on port 8080 for the frontend to talk to. Only run one backend at a time.

## Commands

### Kotlin backend (`backend-kotlin/`)
```bash
./gradlew build              # compile + run tests + ktlint check
./gradlew bootRun --console=plain   # run dev server on :8080 (spring.profiles.active=dev, hot reload via devtools)
./gradlew test                # run all tests (JUnit 5)
./gradlew test --tests "brex.interview.ApplicationTests"   # run a single test class
./gradlew ktlintCheck         # lint only
./gradlew ktlintFormat        # auto-format
```
GraphiQL UI: `http://localhost:8080/graphiql`. REST base: `http://localhost:8080/api/`.

### Python backend (`backend-python/`)
```bash
poetry install
poetry run uvicorn src.app.main:app --reload --port 8080
poetry run pytest             # run all tests
poetry run pytest tests/path/to/test_file.py::test_name   # run a single test
poetry run black . && poetry run isort .    # format
poetry run mypy .             # type check
```
REST docs: `http://localhost:8080/docs`. GraphQL Playground: `http://localhost:8080/graphql`.

Note: `src/app/main.py` **drops and recreates all tables and reseeds the DB on every server start** (`Base.metadata.drop_all` / `create_all` + `seed_database`) — expect data loss on restart, this is intentional for a throwaway interview environment.

### Frontend (`frontend/`)
```bash
npm install
npm run dev                   # Next.js dev server (turbopack) on :3000
npm run build                 # production build
npm run check                 # next lint + tsc --noEmit
npm run lint / npm run lint:fix
npm run typecheck
npm run format:check / npm run format:write   # prettier
npm run codegen               # regenerate src/generated/graphql.ts from the live GraphQL schema — the backend MUST be running first
```
No test runner is currently configured in the frontend.

## Architecture

### Backends
Both backends implement the same single-entity domain: a `Message` (`id`, `content`, `createdAt`) with `latest messages` query/list and `create message` mutation/POST, exposed via both REST and GraphQL side-by-side (not one wrapping the other — separate controller/resolver layers over shared persistence).

- **Kotlin**: layered as `rest/` (REST controllers) + `graphql/` (GraphQL controllers) → `service/` (business logic) → `repository/` (Spring Data JPA) → `model/` (JPA entities). `dto/` + `converter/` translate entities to `MessageDTO` for API responses — controllers never return entities directly. Schema/CORS config lives in `config/`. DB schema is provisioned via `resources/schema/*.sql` + seeded via `resources/data.sql` (`spring.jpa.hibernate.ddl-auto=none`, so schema is NOT auto-generated from entities — edit the SQL files directly for schema changes). GraphQL schema is defined in `resources/graphql/schema.graphqls`.
- **Python**: `api/rest/` and `api/graphql/` are independent routers/resolvers mounted in `main.py` (`/api` and `/graphql` prefixes respectively), both querying the same SQLAlchemy session (`database/session.py`) and `models/` directly — there's no separate service layer. `schemas/` holds Pydantic request/response models for REST; the GraphQL side defines its own `strawberry.type` shapes in `api/graphql/schema.py` rather than reusing the Pydantic schemas.

When changing the message data shape, both backends' REST + GraphQL layers need updating independently since neither backend shares code between its two API styles.

### Frontend
Standard T3-app layout using the Next.js App Router (`src/app/`). Apollo Client (`src/lib/apollo-client.ts`) is hardcoded to `http://localhost:8080/graphql` and configured with `fetchPolicy: "no-cache"` — GraphQL data is not cached client-side. GraphQL operations are written by hand in `src/graphql/queries.ts`; `npm run codegen` reads those operations plus the live schema and generates typed hooks into `src/generated/graphql.ts` (a generated file — do not hand-edit it, re-run codegen instead). Components under `src/components/` consume the generated hooks (see `HelloWorldDashboard.tsx` for the pattern: `useQuery`/`useMutation` from generated types, manual `refetch()` after mutations rather than cache updates).

Env vars are validated via `@t3-oss/env-nextjs` in `src/env.js` — add new vars to both the zod schema there and `.env.example`.
