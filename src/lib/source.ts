import { readFileSync } from "fs";
import path from "path";

/**
 * Read a component's raw source so the showcase can hand out the exact prompt
 * (= real code) that reproduces each section identically. Server-only — only
 * ever called from Server Components. `rel` is relative to the `src/` folder.
 */
export function readSource(rel: string): string {
  try {
    return readFileSync(path.join(process.cwd(), "src", rel), "utf8").trimEnd();
  } catch {
    return `// source unavailable: src/${rel}`;
  }
}
