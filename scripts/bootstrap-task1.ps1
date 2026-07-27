$ErrorActionPreference = "Stop"

Write-Host "[ARMOR-X] Enabling Corepack..."
corepack enable
corepack prepare pnpm@10.14.0 --activate

Write-Host "[ARMOR-X] Installing workspace dependencies..."
pnpm install

Write-Host "[ARMOR-X] Running lint, typecheck, tests, and production build..."
pnpm verify

Write-Host "[ARMOR-X] Task 1 verification passed. Starting development server..."
pnpm dev
