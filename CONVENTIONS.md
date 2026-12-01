# Hourglass coding conventions

Derived from the code that already exists. When in doubt, copy the nearest
existing file. Change a rule here first, then the code.

**Enforced by tooling** (a failing check means fix the code, not the check):
`npm run lint`, `npm run build` (runs `tsc -b`), `npm test`,
`npm run format:check`.
Everything else below is by convention.

## Stack

React 19 + TypeScript + Vite, Tailwind v4, shadcn/ui (base-lyra) with
Phosphor icons, React Router, TanStack Query, date-fns, Vitest.

Database: plain PostgreSQL 17 in Docker (`docker-compose.yml`), no Supabase and
no ORM. The goal is to learn SQL and schema design directly. The browser talks
to a small Node API (Hono, in `src/server/api`), and the API talks to
Postgres with the `pg` driver.

## Database

- Start it with `docker compose up -d`. Credentials live in `.env`
  (git-ignored), `.env.example` shows the keys.
- Each table is one file in `src/server/db/table/`, named after the table
  (`job_e.sql`). A table that references another is created after it.
- SQL is written by hand with the `pg` driver. No ORM. The API and its query
  functions live in `src/server/` and follow the same style rules as
  `src/lib/` (banners, prefixes).
- Names: tables plural `snake_case` (`jobs`), columns `snake_case`
  (`drive_minutes`), primary key `id`, foreign keys `<table_singular>_id`.
- Money is an integer column in Rappen (`amount_rappen integer`) with a
  `CHECK (... >= 0)`, so the database enforces the domain rule too.
  Dates are `date`, times are `time`, never strings.
- Constrain everything the domain forbids (`NOT NULL`, `CHECK`, `UNIQUE`,
  foreign keys). Invalid data must be rejected, as in the code.

## Formatting

- Double quotes, **no semicolons**, 2-space indent, trailing commas, 100
  columns. Prettier enforces this (`.prettierrc.json`).
- Run `npm run format` before committing. `npm run format:check` verifies
  without changing files.
- `src/components/ui/` (shadcn) and `src/index.css` are excluded in
  `.prettierignore` because the shadcn CLI generates them.
- **`src/lib/` and `src/server/` are not formatted by Prettier.** They are
  listed in `.prettierignore` (test files excepted), and ESLint enforces the
  layout there instead (`eslint.config.js`, the `src/lib` / `src/server`
  block). `npm run lint` checks them, and `npx eslint src/lib src/server --fix`
  fixes what can be fixed automatically.
- What ESLint enforces in `src/lib/` and `src/server/`: no semicolons, double quotes, 2-space
  indent, trailing commas, spaces inside `{ }` only, no trailing spaces, max
  one blank line, code lines up to 100 columns (comments may be longer), a
  braceless `if` puts its body on the next line, and a blank line before every
  `return`.
- What ESLint cannot do, so it stays by hand: the aligned columns in types,
  the position of trailing `//` comments, and the exact width of the banner.
- Everything outside `src/lib/` and `src/server/` is auto-formatted by
  Prettier. Do not hand-align code there.

## Naming and layout

| Thing                | Rule                                     | Example                         |
| -------------------- | ---------------------------------------- | ------------------------------- |
| React component file | `PascalCase.tsx`, one component per file | `JobCard.tsx`                   |
| Non-component file   | `kebab-case.ts`                          | `group-jobs.ts`, `nav-items.ts` |
| Test                 | next to the code, `<name>.test.ts`       | `calc.test.ts`                  |
| Component            | named export, `PascalCase`               | `export function JobCard`       |
| Function             | `camelCase`, verbs for functions         | `calculateJobTotal`             |
| Variable             | `camelCase` (prefixes in lib, server)    | `workedMinutes`                 |
| Type                 | `PascalCase`, `type` not `interface`     | `type Job = { ... }`            |

**Prefixes in `src/lib/` and `src/server/`** (ESLint enforces them,
`naming-convention`):
parameters start with `p_` (including callback parameters), local variables
with `v_` (including loop variables), non-exported module constants with
`GLOBAL_` in upper case, then the name in `camelCase` (`p_ratePerHour`,
`v_result`, `GLOBAL_MINUTES_PER_DAY`). Exported names stay plain camelCase,
because they are the public API used by other files (`formatCHF`, `fakeJobs`).
Components and everything outside `src/lib/` and `src/server/` use plain
names. Destructuring is not used for locals there, because it cannot take the
`v_` prefix.

Folders under `src/`:

- `pages/` one file per route, suffixed `Page`
- `components/<feature>/` feature components (`jobs/`, `layout/`)
- `components/ui/` shadcn-generated primitives. Add with the shadcn CLI,
  avoid hand-editing
- `lib/` pure logic and helpers, no React
- `server/` the Node API (`api/`) and the database (`db/table/`, one SQL file
  per table). Never imported by the browser code
- `types/` shared types

Only `App.tsx` uses a default export. Everything else is a named export.

## Imports

- Order: external packages, then `@/` aliases, then relative (`./`), each
  group alphabetical.
- Use the `@/` alias for anything outside the current folder.
- Type-only imports use `import type` (required by `verbatimModuleSyntax`).

## TypeScript

- No `any`. Use `unknown` and narrow.
- Props are typed inline for small components: `{ job }: { job: Job }`.
  Extract a named `type` once it has more than ~3 props.
- Prefer union types over enums (`"open" | "invoiced" | "paid"`).
- `erasableSyntaxOnly` is on, so no enums, namespaces or parameter properties.

## React

- Function components and hooks only.
- Keep components small and presentational. Move logic into `lib/`.
- No side effects or data fetching in the render body. Server data goes
  through TanStack Query.
- Lists need a stable `key` (the id, never the array index).
- Tailwind classes inline. Combine conditional classes with `cn()` from
  `@/lib/utils`. No custom CSS unless Tailwind cannot express it.
- Icons from `@phosphor-icons/react`, imported with the `Icon` suffix
  (`ClockIcon`).

## Domain rules (do not break)

- **Money:** the currency is CHF. Compute in integer Rappen (cents) and
  convert at the end. Never add floats directly (see `amountInRappen`).
- **Dates and times:** dates are `"yyyy-MM-dd"` strings, times are `"HH:mm"`.
  Parse and format with date-fns or the `lib/` helpers, never hand-rolled.
- **Invalid data throws.** Bad times or negative rates must fail loudly
  instead of reaching an invoice.

## Comments

- Explain **why**, not what. Do not narrate obvious code.
- **Type fields in `src/lib/` and `src/server/`:** one aligned column of
  fields, with a trailing `//` comment for anything with a unit or format (for
  example `// CHF per hour`). Trade-off: editors do not show `//` comments on
  hover. Standalone types (`Rounding`) and everything outside those folders
  use `/** ... */`.
- **Every function declaration in `src/lib/` and `src/server/` needs a
  banner.** ESLint enforces this
  (`jsdoc/require-jsdoc`), so a missing one fails `npm run lint`. Layout:
  - Opens with `/** ` then stars (**not** `/***`, which is not a doc comment
    to JSDoc, ESLint or the editor), closes with ` ***/`, 112 characters wide.
  - Sections in order: function name, description (why and what is thrown),
    `@param`, `@returns`. List parameters under the real names in the code.
  - A short one-line `/** ... */` is also accepted for trivial helpers.
- Use the real tags `@param` and `@returns` (lowercase).
- Keep comments true: when behaviour or a unit changes, update the comment in
  the same commit.
- Functions in `src/lib/` and `src/server/` build a `v_result` and return it on
  one line at the end. Guard clauses may return early.

## Tests

- Vitest. Every function in `lib/` with logic gets tests, written together
  with the function.
- Structure: `describe("<function>")` and `it("<behaviour in plain words>")`.
- Cover the normal case, the edges (midnight wrap, zero, minimums), and
  invalid input.

## Git and safety

- Small commits that say what changed and why, in the imperative
  ("Add calculateJobTotal with Vitest tests").
- Never commit secrets (database password, keys). They live in `.env`
  (git-ignored).
- **Fake data only** in the repo (`lib/fake-jobs.ts`), as the README says.
- Before pushing: `npm run format:check && npm run lint && npm run build && npm test`.
