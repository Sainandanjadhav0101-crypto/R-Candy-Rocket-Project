import fs from "node:fs";
import path from "node:path";

/**
 * The website lives in /website; documentation lives one level up at the repository root.
 * These helpers run only at build time (static export), never in the browser.
 */
export const REPO_ROOT = path.resolve(process.cwd(), "..");

export function readRepoFile(repoPath: string): string {
  const absolute = path.join(REPO_ROOT, repoPath);
  if (!fs.existsSync(absolute)) {
    throw new Error(`Repository file not found: ${repoPath} (looked in ${absolute})`);
  }
  return fs.readFileSync(absolute, "utf8");
}

export function repoFileExists(repoPath: string): boolean {
  return fs.existsSync(path.join(REPO_ROOT, repoPath));
}
