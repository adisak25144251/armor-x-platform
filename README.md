# ARMOR-X Platform

ARMOR-X is a private-by-default Digital Twin Operations Platform for armored vehicle fleet, spare-parts inventory, and technical presentation workflows.

## Task 1 status

Workspace foundation includes:

- pnpm monorepo structure
- Next.js App Router application
- TypeScript strict mode
- Tailwind CSS
- ESLint
- Vitest + Testing Library
- VS Code recommendations and settings
- Initial ARMOR-X landing page and smoke tests

## Open in VS Code

```powershell
code armor-x-platform.code-workspace
```

## Install and verify

```powershell
corepack enable
corepack prepare pnpm@10.14.0 --activate
pnpm install
pnpm verify
pnpm dev
```

Open `http://localhost:3000`.
