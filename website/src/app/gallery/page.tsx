import type { Metadata } from "next";
import Link from "next/link";
import { Gallery } from "@/components/gallery";
import { Callout, Container, PageHeader } from "@/components/ui";
import { getGalleryItems } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Project Gallery",
  description:
    "Original project photographs and clearly labelled conceptual engineering illustrations from the R-Candy Rocket Project.",
  alternates: { canonical: "/gallery/" },
};

export default function GalleryPage() {
  const items = getGalleryItems();
  const photoCount = items.filter((item) => item.kind === "photograph").length;

  return (
    <>
      <PageHeader
        eyebrow="Project Gallery"
        title="Project Gallery"
        description={
          <p>
            Original photographs supplied by the project team, alongside original conceptual diagrams. Every image is
            labelled so that illustrations are never mistaken for photographs of the prototype.
          </p>
        }
      />
      <Container className="py-12">
        <div className="mb-8 grid gap-4 lg:grid-cols-2">
          <Callout variant={photoCount > 0 ? "info" : "pending"} title={photoCount > 0 ? `${photoCount} original photograph(s)` : "Original photographs not yet uploaded"}>
            <p>
              {photoCount > 0
                ? "Photographs are original images taken by the project team; metadata has been removed and a background number plate blurred."
                : "The project owner will upload original photographs."}{" "}
              No AI-generated or stock images are used to depict the actual prototype. Select any image to enlarge it; use
              the arrow keys to browse and Escape to close.
            </p>
          </Callout>
          <Callout variant="record" title="Adding photographs">
            <p>
              Place image files in <code className="font-mono text-accent-soft">Images/project/</code>,{" "}
              <code className="font-mono text-accent-soft">Images/prototype/</code> or{" "}
              <code className="font-mono text-accent-soft">Images/gallery/</code>, then add an entry with{" "}
              <code className="font-mono text-accent-soft">&quot;kind&quot;: &quot;photograph&quot;</code> to{" "}
              <code className="font-mono text-accent-soft">Images/gallery/gallery.json</code>. Full steps:{" "}
              <Link href="/documentation/images/" className="text-accent-soft underline-offset-2 hover:underline">
                Images/README.md
              </Link>
              .
            </p>
          </Callout>
        </div>
        <Gallery items={items} />
      </Container>
    </>
  );
}
