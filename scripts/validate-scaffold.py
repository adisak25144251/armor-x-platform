from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REQUIRED_FILES = (
    "package.json",
    "pnpm-workspace.yaml",
    ".editorconfig",
    ".gitignore",
    "armor-x-platform.code-workspace",
    "apps/web/package.json",
    "apps/web/tsconfig.json",
    "apps/web/src/app/layout.tsx",
    "apps/web/src/app/page.tsx",
    "apps/web/vitest.config.ts",
    "apps/web/src/app/page.test.tsx",
)

missing = [path for path in REQUIRED_FILES if not (ROOT / path).is_file()]
if missing:
    raise SystemExit(f"Missing required files: {', '.join(missing)}")

for json_file in ROOT.rglob("*.json"):
    json.loads(json_file.read_text(encoding="utf-8"))

web_package = json.loads((ROOT / "apps/web/package.json").read_text(encoding="utf-8"))
required_scripts = {"dev", "build", "lint", "test", "test:run", "typecheck"}
actual_scripts = set(web_package.get("scripts", {}))
missing_scripts = required_scripts - actual_scripts
if missing_scripts:
    raise SystemExit(f"Missing web scripts: {', '.join(sorted(missing_scripts))}")

print("ARMOR-X Task 1 scaffold validation passed.")
