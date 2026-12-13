# FundFlow

Fund tracking and liquidation auditing for student organization treasurers and auditors, built so the year-end financial statements are ready for external audit.

Scope and rules are in [`docs/requirements.md`](docs/requirements.md).

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS 4
- PostgreSQL + Prisma 6
- decimal.js for all money math
- Vitest

## Setup

Requires Node 22 and a PostgreSQL database.

```bash
# 1. Install (also runs prisma generate)
npm install

# 2. Database
cp .env.example .env          # then edit DATABASE_URL if needed
# no Postgres yet? run one in Docker:
# docker run --name fundflow-db -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:16
npm run db:migrate -- --name init

# 3. Run
npm run dev                   # http://localhost:3000
```

On Windows PowerShell, use `copy .env.example .env` instead of `cp`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check, no output |
| `npm run format` | Prettier on the whole project |
| `npm test` | Run tests once |
| `npm run test:watch` | Tests in watch mode |
| `npm run db:migrate` | Create and apply a migration |
| `npm run db:studio` | Browse the database in Prisma Studio |

## Project layout

```
docs/                requirements and design notes
prisma/schema.prisma data model (mirrors R1–R20)
src/app/             pages and routes
src/lib/db.ts        shared Prisma client
src/lib/money.ts     peso helpers (exact decimals, ₱ formatting)
tests/unit/          Vitest tests
```

## VS Code

Open the folder and install the recommended extensions when prompted (ESLint, Prettier, Tailwind CSS IntelliSense, Prisma, Vitest). Files format on save.

## Money rules

- Amounts are `Decimal(12, 2)` in the database and `Decimal` in code. Never use `number` or `Float` for pesos.
- Valid range is ₱0.01 to ₱999,999,999.99.
- Withdrawals and deposits move money between Cash on Hand and Cash in Accounting. They are never income or expenses.
