import type { Metadata } from "next";
import Link from "next/link";
import { FileText } from "lucide-react";
import {
  ArticleLayout,
  Callout,
  DataTable,
  Figure,
  PageHeader,
  Section,
  StatusBadge,
  StatusLegend,
  type TocItem,
} from "@/components/ui";
import { phases, stages } from "@/data/methodology";
import { RECORD_DISCLAIMER } from "@/data/site";
import { docHref, getAllDocs } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Construction & Engineering Methodology",
  description:
    "The fifteen-stage research methodology of the R-Candy Rocket Project, with a workflow diagram, timeline and an honest status for each stage.",
  alternates: { canonical: "/methodology/" },
};

const toc: TocItem[] = [
  { id: "approach", label: "Approach" },
  { id: "workflow", label: "Workflow diagram" },
  { id: "stages", label: "Fifteen stages" },
  { id: "timeline", label: "Timeline" },
  { id: "scientific-method", label: "Scientific method" },
  { id: "not-published", label: "What is not published" },
];

function evidenceLink(evidence: string) {
  const docs = getAllDocs();
  const doc = docs.find((entry) => entry.sourcePath === evidence);
  if (doc) {
    return (
      <Link href={docHref(doc)} className="inline-flex items-center gap-1.5 text-accent-soft hover:text-white">
        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        {evidence}
      </Link>
    );
  }
  if (evidence.startsWith("Images/")) {
    const href = evidence.endsWith("/") ? "/gallery/" : `/images/${evidence.slice("Images/".length)}`;
    return (
      <a href={href} className="inline-flex items-center gap-1.5 text-accent-soft hover:text-white">
        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
        {evidence}
      </a>
    );
  }
  return (
    <a href={`/repo/${evidence}`} className="inline-flex items-center gap-1.5 text-accent-soft hover:text-white">
      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
      {evidence}
    </a>
  );
}

export default function MethodologyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Construction & Engineering Methodology"
        title="Construction & Engineering Methodology"
        description={
          <p>
            How the project was organised, from problem identification to future work — with a clear distinction between
            stages that are evidenced in this repository, stages the team must confirm, and stages that are only proposed.
          </p>
        }
      />
      <ArticleLayout toc={toc}>
        <Section
          id="approach"
          eyebrow="Overview"
          title="Approach"
          intro={
            <p>
              The project follows a structured research methodology adapted from engineering design practice and the
              scientific method. Each stage produces a documented output, and practical stages are gated by a safety review.
            </p>
          }
        >
          <StatusLegend />
          <Callout variant="record" title="Honest status reporting" className="mt-6">
            <p>
              “Completed” is used only where the output exists in this repository. Prototype stages are marked “Team to
              confirm” until the team documents them from its own records. No stage is marked complete on the basis of intent.
            </p>
          </Callout>
        </Section>

        <Section id="workflow" eyebrow="Diagram" title="Project workflow diagram">
          <Figure
            src="/images/diagrams/research-workflow.svg"
            alt="Fifteen-stage research workflow in three rows from problem identification to future work, colour-coded by phase, with a safety review gate and a feedback loop."
            number="Fig. 1"
            caption="Research workflow. Phase colours match the timeline; the safety review gate is mandatory before any practical stage."
            width={1200}
            height={760}
            priority
          />
        </Section>

        <Section id="stages" eyebrow="Stages" title="The fifteen methodology stages">
          <ol className="space-y-3">
            {stages.map((stage) => (
              <li key={stage.id} className="panel grid gap-3 p-5 md:grid-cols-[3rem_1fr_auto] md:items-start">
                <span className="font-mono text-lg text-accent">{String(stage.id).padStart(2, "0")}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-semibold text-white">{stage.title}</h3>
                    <span className="font-mono text-[0.68rem] uppercase tracking-wider text-faint">{stage.phase}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{stage.summary}</p>
                  <p className="mt-2 text-xs text-faint">Evidence: {evidenceLink(stage.evidence)}</p>
                </div>
                <div className="md:pt-0.5">
                  <StatusBadge status={stage.status} />
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="timeline" eyebrow="Schedule" title="Project timeline">
          <Figure
            src="/images/diagrams/project-timeline.svg"
            alt="Six project phases on a timeline with documentation status labels."
            number="Fig. 2"
            caption="Project timeline. Calendar dates and the academic year are to be entered by the team; status reflects repository evidence."
            width={1200}
            height={440}
          />
          <div className="mt-6">
            <DataTable
              caption="Phases"
              columns={["Phase", "Activities", "Dates"]}
              rows={phases.map((phase) => [phase.name, phase.detail, <span key={phase.name} className="italic text-faint">[To be entered by the team]</span>])}
            />
          </div>
        </Section>

        <Section id="scientific-method" eyebrow="Method" title="Scientific methodology">
          <Figure
            src="/images/diagrams/scientific-method.svg"
            alt="Iterative scientific method cycle with a safety and supervision gate between planning and observation."
            number="Fig. 3"
            caption="The scientific method as applied in this project. Observation only ever takes place with authorisation and qualified supervision."
            width={1040}
            height={860}
          />
        </Section>

        <Section id="not-published" eyebrow="Scope" title="What this methodology does not publish">
          <Callout variant="safety" title="Excluded by design">
            <p>
              This repository does not publish propellant preparation, motor assembly, ignition, firing or test procedures,
              and does not describe hazardous testing. The methodology documents how the project was organised and evaluated,
              not how to reproduce hardware.
            </p>
            <p>{RECORD_DISCLAIMER}</p>
          </Callout>
        </Section>
      </ArticleLayout>
    </>
  );
}
