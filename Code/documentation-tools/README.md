# Documentation Tools

> Part of the [Code](../README.md) documentation.

## check-docs.mjs

Validates every Markdown file in the repository (excluding `node_modules` and build output):

- relative links point to files or folders that exist;
- in-page anchors (`file.md#section`) match a heading in the target file;
- image references (`![alt](path)` and `<img src="...">`) exist;
- the gallery manifest `Images/gallery/gallery.json` references existing files and labels every item as `photograph` or `conceptual`;
- every gallery item has non-empty `alt` text and a caption.

External `http(s)` links are listed but not fetched, so the check works offline.

### Usage

From the repository root (Node.js 20 or newer):

```bash
npm run check:docs
# or
node Code/documentation-tools/check-docs.mjs
```

The script exits with code 1 if any problem is found, so it can be used in continuous integration.
