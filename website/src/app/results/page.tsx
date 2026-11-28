import type { Metadata } from "next";
import Link from "next/link";
import { Camera, Download, Lightbulb, Mountain, Telescope, TriangleAlert } from "lucide-react";
import { Gallery } from "@/components/gallery";
import {
  ArticleLayout,
  BulletList,
  Callout,
  Card,
  DataTable,
  PageHeader,
  Section,
  StatusBadge,
  type TocItem,
} from "@/components/ui";
import { NO_DATA_LABEL } from "@/data/site";
import { getGalleryItems } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Results & Research",
  description:
    "Project achievements, photographs, observations, lessons learned, challenges, limitations, sources of measurement uncertainty, discussion, conclusion and future research. No experimental results are fabricated.",
  alternates: { canonical: "/results/" },
};

const toc: TocItem[] = [
  { id: "status", label: "Data status" },
  { id: "achievements", label: "Project achievements" },
  { id: "photographs", label: "Actual photographs" },
  { id: "observations", label: "Observations" },
  { id: "data", label: "Experimental data" },
  { id: "learned", label: "What we learned" },
  { id: "challenges", label: "Technical challenges" },
  { id: "limitations", label: "Limitations" },
  { id: "uncertainty", label: "Sources of uncertainty" },
  { id: "discussion", label: "Discussion" },
  { id: "conclusion", label: "Conclusion" },
  { id: "future", label: "Future research" },
];

export default function ResultsPage() {
  const photographs = getGalleryItems().filter((item) => item.kind === "photograph");

  return (
    <>
      <PageHeader
        eyebrow="Results & Research"
        title="Results & Research"
        description={
          <p>
            What the project has achieved, what it has taught us and what remains to be done — reported with a strict rule:
            nothing is claimed that has not been documented.
          </p>
        }
      />
      <ArticleLayout toc={toc}>
        <Section id="status" eyebrow="Read first" title="Data status">
          <div className="rounded-2xl border border-dashed border-line-strong bg-space-900/70 p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-faint">Experimental results</p>
            <p className="mt-2 text-2xl font-semibold text-white">{NO_DATA_LABEL}</p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              No thrust, chamber pressure, burn time, flight, altitude or other performance data are reported. Placeholders
              below show where verified data would appear if it were ever produced through properly authorised and supervised
              work.
            </p>
          </div>
        </Section>

        <Section id="achievements" eyebrow="Section 1" title="Project achievements">
          <DataTable
            caption="Achievements and their evidence"
            columns={["Achievement", "Evidence", "Status"]}
            rows={[
              ["Literature review of propulsion, combustion, compressible flow and metrology", "docs/literature-review.md", <StatusBadge key="1" status="completed" />],
              ["Six original conceptual engineering diagrams", "Images/diagrams/", <StatusBadge key="2" status="completed" />],
              ["Safety, risk-assessment and ethics framework", "Safety/", <StatusBadge key="3" status="completed" />],
              ["Measurement-uncertainty framework and data template", "Calculations/, Results/data-template.csv", <StatusBadge key="4" status="completed" />],
              ["Public research portfolio website and documentation", "website/, README.md", <StatusBadge key="5" status="completed" />],
              ["Original photographs of the physical prototype", "Images/prototype/", <StatusBadge key="p" status="completed" />],
              ["Historical prototype record (components, recorded dimensions)", "Construction/prototype-documentation.md", <StatusBadge key="6" status="confirm" />],
              ["Experimental measurements", "—", <StatusBadge key="7" status="no-data" />],
            ]}
          />
        </Section>

        <Section id="photographs" eyebrow="Section 2" title="Actual photographs">
          {photographs.length > 0 ? (
            <Gallery items={photographs} showFilters={false} />
          ) : (
            <div className="rounded-xl border border-dashed border-line-strong bg-space-900/70 p-8 text-center">
              <Camera className="mx-auto h-8 w-8 text-faint" aria-hidden="true" />
              <p className="mt-3 font-medium text-white">Original photographs not yet uploaded.</p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-muted">
                The project team will add its own photographs. Generated or stock images are never used to represent the
                actual prototype. See the <Link href="/gallery/" className="text-accent-soft underline-offset-2 hover:underline">gallery</Link> for
                conceptual illustrations.
              </p>
            </div>
          )}
        </Section>

        <Section id="observations" eyebrow="Section 3" title="Observations">
          <p className="mb-5 text-sm leading-relaxed text-muted">
            Qualitative observations from documentation and inspection are entered by the team in{" "}
            <code className="font-mono text-accent-soft">Results/observations.md</code>.
          </p>
          <DataTable
            caption="Observation log"
            columns={["ID", "Category", "Observation", "Recorded by", "Verified"]}
            rows={[
              ["OBS-01", "Inspection", <span key="1" className="italic text-faint">Not yet documented</span>, "[Team member]", "—"],
              ["OBS-02", "Documentation", <span key="2" className="italic text-faint">Not yet documented</span>, "[Team member]", "—"],
              ["OBS-03", "Measurement", <span key="3" className="italic text-faint">Experimental data not yet documented</span>, "—", "—"],
            ]}
          />
        </Section>

        <Section id="data" eyebrow="Section 4" title="Experimental data placeholder">
          <Callout variant="pending" title={NO_DATA_LABEL}>
            <p>
              A structured CSV template defines the fields any future dataset must include: instrument, calibration
              reference, uncertainty, conditions, observer and supervisor verification.
            </p>
            <p>
              <a href="/repo/Results/data-template.csv" download className="inline-flex items-center gap-2 font-medium text-accent-soft hover:text-white">
                <Download className="h-4 w-4" aria-hidden="true" /> Download data-template.csv
              </a>
            </p>
          </Callout>
        </Section>

        <Section id="learned" eyebrow="Section 5" title="What we learned">
          <div className="grid gap-4 md:grid-cols-2">
            <Card icon={<Lightbulb className="h-5 w-5" />} title="Science">
              <BulletList
                items={[
                  "Thrust is fundamentally a momentum-conservation effect.",
                  "A De Laval nozzle works because subsonic and supersonic flows respond oppositely to area change.",
                  "Choked flow couples the chamber to the throat.",
                  "Combustion chemistry is far more complex than a single balanced equation.",
                ]}
              />
            </Card>
            <Card icon={<Lightbulb className="h-5 w-5" />} title="Engineering practice">
              <BulletList
                items={[
                  "Documentation is an engineering deliverable, not an afterthought.",
                  "Every number needs a unit, a source and an uncertainty.",
                  "Safety and legal compliance define what work is possible at all.",
                  "Separating record, theory and proposal keeps a report honest.",
                ]}
              />
            </Card>
          </div>
        </Section>

        <Section id="challenges" eyebrow="Section 6" title="Technical challenges">
          <BulletList
            items={[
              "Translating advanced compressible-flow theory into accurate explanations without oversimplifying.",
              "Reconstructing a clear project history from incomplete records.",
              "Designing an instrumentation concept with realistic uncertainty while recognising that testing requires facilities the team does not control.",
              "Communicating an energetic-materials topic publicly without publishing hazardous information.",
            ]}
          />
        </Section>

        <Section id="limitations" eyebrow="Section 7" title="Limitations">
          <Card icon={<TriangleAlert className="h-5 w-5" />} title="Limitations of the present work">
            <BulletList
              items={[
                "No verified experimental data are available; conclusions are therefore conceptual.",
                "Prototype records are historical and have not been independently verified.",
                "Theory is presented at an introductory level using ideal models.",
                "The team did not have access to certified test facilities or calibrated propulsion instrumentation.",
              ]}
            />
          </Card>
        </Section>

        <Section id="uncertainty" eyebrow="Section 8" title="Sources of measurement uncertainty">
          <DataTable
            caption="Uncertainty sources relevant to any future measurement"
            columns={["Source", "Type", "Example"]}
            rows={[
              ["Instrument resolution", "Type B", "Smallest division of a caliper or display."],
              ["Calibration", "Type B", "Uncertainty stated on a calibration certificate; drift since calibration."],
              ["Repeatability", "Type A", "Scatter between repeated readings of the same quantity."],
              ["Environmental conditions", "Type B", "Temperature effects on dimensions and sensors."],
              ["Data acquisition", "Type B", "Sampling rate, quantisation, electrical noise."],
              ["Operator effects", "Type A / B", "Parallax, alignment, timing."],
              ["Record transcription", "Systematic", "Errors when copying historical records."],
            ]}
          />
        </Section>

        <Section id="discussion" eyebrow="Section 9" title="Discussion">
          <div className="space-y-4 text-sm leading-relaxed text-muted">
            <p>
              The project&apos;s principal outcome is understanding rather than measurement. By studying a small
              solid-propellant rocket as an integrated system, the team connected momentum conservation, thermochemistry and
              compressible flow into one coherent explanation of how a rocket works.
            </p>
            <p>
              Equally important was recognising the boundary between what students can responsibly do and what requires
              professional facilities. The absence of experimental data is reported as a limitation, not hidden; it reflects
              the conditions under which hazardous testing is legitimately possible.
            </p>
          </div>
        </Section>

        <Section id="conclusion" eyebrow="Section 10" title="Conclusion">
          <p className="text-sm leading-relaxed text-muted">
            The R-Candy Rocket Project has produced a documented, referenced and safety-led study of rocket propulsion
            fundamentals, De Laval nozzle theory and measurement practice, together with an honest record of the
            team&apos;s prototype work. Experimental data are not yet documented, and no performance claims are made.
          </p>
        </Section>

        <Section id="future" eyebrow="Section 11" title="Future research">
          <div className="grid gap-4 md:grid-cols-3">
            <Card icon={<Telescope className="h-5 w-5" />} title="Cold-flow studies">
              <p>Non-combustion experiments with compressed air through transparent nozzle models, under supervision.</p>
            </Card>
            <Card icon={<Telescope className="h-5 w-5" />} title="Computational fluid dynamics">
              <p>CFD of generic textbook nozzles to visualise shocks, expansion and separation.</p>
            </Card>
            <Card icon={<Mountain className="h-5 w-5" />} title="Supervised collaboration">
              <p>Partnership with a university laboratory or recognised rocketry organisation using certified motors.</p>
            </Card>
          </div>
          <p className="mt-5 text-sm text-muted">
            Details: <Link href="/documentation/docs/future-research/" className="text-accent-soft hover:text-white">docs/future-research.md</Link>
          </p>
        </Section>
      </ArticleLayout>
    </>
  );
}
