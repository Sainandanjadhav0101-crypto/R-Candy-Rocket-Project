import { readRepoFile } from "./repo";

export type GalleryKind = "photograph" | "conceptual";

export type GalleryItem = {
  /** Path relative to /Images, e.g. "diagrams/de-laval-nozzle.svg" */
  file: string;
  title: string;
  caption: string;
  alt: string;
  category: "project" | "prototype" | "diagrams" | "gallery";
  kind: GalleryKind;
  credit?: string;
  date?: string;
  width?: number;
  height?: number;
};

type Manifest = { items: GalleryItem[] };

/** Reads /Images/gallery/gallery.json at build time. */
export function getGalleryItems(): GalleryItem[] {
  const manifest = JSON.parse(readRepoFile("Images/gallery/gallery.json")) as Manifest;
  return manifest.items.map((item) => ({ ...item, file: item.file.replace(/^\/+/, "") }));
}

export const gallerySrc = (item: GalleryItem) => `/images/${item.file}`;
