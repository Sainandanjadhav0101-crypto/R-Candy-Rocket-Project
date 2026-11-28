/**
 * Copies repository assets into the website's public folder before `dev` / `build`.
 *
 *   /Images/**                          -> website/public/images/**
 *   non-Markdown files in doc folders   -> website/public/repo/<original path>
 *
 * The repository folders stay the single source of truth; the copies are git-ignored.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const websiteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(websiteDir, "..");
const publicDir = path.join(websiteDir, "public");

const DOC_FOLDERS = [
  "docs",
  "Chemistry",
  "Nozzle-Design",
  "Calculations",
  "Construction",
  "Safety",
  "Results",
  "Code",
];

async function exists(target) {
  try {
    await fs.access(target);
    return true;
  } catch {
    return false;
  }
}

async function copyTree(source, destination, filter = () => true) {
  let copied = 0;
  const entries = await fs.readdir(source, { withFileTypes: true });
  for (const entry of entries) {
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) {
      copied += await copyTree(from, to, filter);
    } else if (filter(entry.name)) {
      await fs.mkdir(destination, { recursive: true });
      await fs.copyFile(from, to);
      copied += 1;
    }
  }
  return copied;
}

async function main() {
  if (!(await exists(path.join(repoRoot, "README.md")))) {
    throw new Error(`Repository root not found next to the website folder (looked in ${repoRoot}).`);
  }

  const imagesTarget = path.join(publicDir, "images");
  const repoTarget = path.join(publicDir, "repo");
  await fs.rm(imagesTarget, { recursive: true, force: true });
  await fs.rm(repoTarget, { recursive: true, force: true });

  const imageCount = await copyTree(
    path.join(repoRoot, "Images"),
    imagesTarget,
    (name) => !name.endsWith(".md") && name !== ".gitkeep",
  );

  let assetCount = 0;
  for (const folder of DOC_FOLDERS) {
    const source = path.join(repoRoot, folder);
    if (await exists(source)) {
      assetCount += await copyTree(
        source,
        path.join(repoTarget, folder),
        (name) => /\.(svg|png|jpe?g|webp|gif|csv|json|txt)$/i.test(name),
      );
    }
  }

  console.log(`[sync-assets] ${imageCount} image files and ${assetCount} documentation assets copied.`);
}

main().catch((error) => {
  console.error("[sync-assets] failed:", error);
  process.exit(1);
});
