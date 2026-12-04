import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const file = join(
  process.cwd(),
  "node_modules",
  "nextra-theme-docs",
  "dist",
  "components",
  "copy-page.js",
);

if (existsSync(file)) {
  writeFileSync(file, "export function CopyPage() {\n  return null;\n}\n");
}
