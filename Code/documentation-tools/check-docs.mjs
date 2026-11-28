#!/usr/bin/env node
/**
 * Documentation checker for the R-Candy Rocket Project.
 * Validates relative Markdown links, anchors, image paths and the gallery manifest.
 * Usage: node Code/documentation-tools/check-docs.mjs
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const SKIP = new Set(["node_modules", ".git", ".next", "out", "public"]);

function collectMarkdown(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(entry.name)) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectMarkdown(full));
    } else if (entry.name.toLowerCase().endsWith(".md")) {
      files.push(full);
    }
  }
  return files;
}

/** GitHub-style heading slug. */
function slugify(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[`*_~]/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s/g, "-");
}

function headingSlugs(markdown) {
  const slugs = new Set();
  const counts = new Map();
  let inFence = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) {
      continue;
    }
    const match = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/);
    if (match) {
      const base = slugify(match[1]);
      const seen = counts.get(base) ?? 0;
      slugs.add(seen === 0 ? base : `${base}-${seen}`);
      counts.set(base, seen + 1);
    }
  }
  return slugs;
}

function stripCode(markdown) {
  return markdown.replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
}

const problems = [];
const external = new Set();
const markdownFiles = collectMarkdown(repoRoot);

for (const file of markdownFiles) {
  const relFile = path.relative(repoRoot, file).replace(/\\/g, "/");
  const source = readFileSync(file, "utf8");
  const text = stripCode(source);
  const targets = [];

  for (const match of text.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    targets.push(match[1]);
  }
  for (const match of text.matchAll(/<(?:img|a)\s[^>]*(?:src|href)="([^"]+)"/g)) {
    targets.push(match[1]);
  }
  for (const match of text.matchAll(/<(https?:[^>]+)>/g)) {
    external.add(match[1]);
  }

  for (const target of targets) {
    if (/^(https?:|mailto:)/i.test(target)) {
      external.add(target);
      continue;
    }
    const [targetPath, anchor] = target.split("#");
    const resolved = targetPath ? path.resolve(path.dirname(file), decodeURIComponent(targetPath)) : file;
    if (!existsSync(resolved)) {
      problems.push(`${relFile}: missing target "${target}"`);
      continue;
    }
    if (anchor && statSync(resolved).isFile() && resolved.toLowerCase().endsWith(".md")) {
      const slugs = headingSlugs(readFileSync(resolved, "utf8"));
      if (!slugs.has(anchor)) {
        problems.push(`${relFile}: anchor "#${anchor}" not found in ${path.relative(repoRoot, resolved)}`);
      }
    }
  }
}

// Gallery manifest
const manifestPath = path.join(repoRoot, "Images", "gallery", "gallery.json");
if (!existsSync(manifestPath)) {
  problems.push("Images/gallery/gallery.json is missing");
} else {
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  for (const [index, item] of (manifest.items ?? []).entries()) {
    const label = `gallery.json item ${index + 1}`;
    if (!item.file || !existsSync(path.join(repoRoot, "Images", item.file))) {
      problems.push(`${label}: file "${item.file}" not found under Images/`);
    }
    if (!["photograph", "conceptual"].includes(item.kind)) {
      problems.push(`${label}: kind must be "photograph" or "conceptual"`);
    }
    if (!item.alt || !item.alt.trim()) {
      problems.push(`${label}: alt text is required`);
    }
    if (!item.caption || !item.caption.trim()) {
      problems.push(`${label}: caption is required`);
    }
  }
}

console.log(`Checked ${markdownFiles.length} Markdown files.`);
console.log(`External links found (not fetched): ${external.size}`);
if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s) found:`);
  for (const problem of problems) {
    console.error(`  - ${problem}`);
  }
  process.exit(1);
}
console.log("All relative links, anchors, images and gallery entries are valid.");
