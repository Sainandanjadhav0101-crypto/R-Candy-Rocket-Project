import Link from "next/link";
import {
  ArrowUpRight,
  Atom,
  BookOpen,
  Calculator,
  Cog,
  FlaskConical,
  Gauge,
  GraduationCap,
  Handshake,
  Images,
  Layers,
  Lightbulb,
  Microscope,
  Ruler,
  ShieldCheck,
  Target,
  Thermometer,
  Users,
  Waves,
  Workflow,
} from "lucide-react";
import { Gallery } from "@/components/gallery";
import { GitHubIcon } from "@/components/logo";
import {
  ButtonLink,
  Callout,
  Card,
  Container,
  DataTable,
  Figure,
  StatusBadge,
  StatusLegend,
} from "@/components/ui";
import { navItems, NO_DATA_LABEL, RECORD_DISCLAIMER, site } from "@/data/site";
import { isPlaceholder, team } from "@/data/team";
import { getGalleryItems } from "@/lib/gallery";

const motivations = [
  {
    icon: <Layers className="h-5 w-5" />,
    title: "One system, many disciplines",
    text: "A rocket motor brings thermodynamics, fluid mechanics, chemistry, mechanical design, materials and instrumentation together in a single, tightly coupled system.",
  },
  {
    icon: <Lightbulb className="h-5 w-5" />,
    title: "Understanding the fundamentals",
    text: "We wanted to understand why a rocket produces thrust — momentum, energy conversion and compressible flow — rather than only memorising the equations.",
  },
  {
    icon: <GraduationCap className="h-5 w-5" />,
    title: "Theory into a physical project",
    text: "The project turns classroom concepts into an engineering artefact that must be specified, documented, inspected and critically evaluated.",
  },
  {
    icon: <Waves className="h-5 w-5" />,
    title: "Geometry, flow and measurement",
    text: "We wanted to explore how a motor, the shape of a De Laval nozzle, the behaviour of the gas and the measurement system relate to one another.",
  },
  {
    icon: <Workflow className="h-5 w-5" />,
    title: "How aerospace systems are engineered",
    text: "Real aerospace work is designed, analysed, documented, tested and evaluated under strict controls. We wanted to learn that process, not just the hardware.",
  },
  {
    icon: <Handshake className="h-5 w-5" />,
    title: "Curiosity, teamwork and responsibility",
    text: "The project demands scientific thinking, collaboration, problem-solving and — above all — a responsible attitude to hazards and to honest reporting.",
  },
];

const objectives = [
  "Study the physical principles of rocket propulsion: Newton's laws, conservation of momentum and energy conversion.",
  "Understand combustion of solid propellants at an educational, conceptual level, including products, energy release and hazards.",
  "Explain the operating principle of a converging–diverging (De Laval) nozzle using compressible-flow theory.",
  "Document the project's historical prototype records honestly, distinguishing records, theory and proposals.",
  "Develop an instrumentation and measurement-uncertainty framework suitable for future, properly supervised work.",
  "Build a safety, risk-assessment and ethics framework that governs every stage of the project.",
  "Publish an open, well-referenced research portfolio that other students can learn from safely.",
];

const disciplines = [
  { icon: <Thermometer className="h-5 w-5" />, title: "Thermodynamics", text: "Energy conservation, enthalpy, the conversion of chemical energy into thermal and kinetic energy." },
  { icon: <Waves className="h-5 w-5" />, title: "Fluid mechanics", text: "Compressible flow, Mach number, choked flow and the behaviour of gas in a nozzle." },
  { icon: <FlaskConical className="h-5 w-5" />, title: "Chemistry & combustion", text: "Oxidizer–fuel redox chemistry, reaction products, chemical hazards and environmental effects." },
  { icon: <Cog className="h-5 w-5" />, title: "Mechanical design", text: "Pressure-vessel concepts, structural margins, CAD-based conceptual design and documentation." },
  { icon: <Atom className="h-5 w-5" />, title: "Materials science", text: "Heat resistance, thermal stress, erosion and the selection of materials for hot-gas environments." },
  { icon: <Gauge className="h-5 w-5" />, title: "Instrumentation", text: "Sensors, calibration, data acquisition and the evaluation of measurement uncertainty." },
  { icon: <Ruler className="h-5 w-5" />, title: "Physics & dynamics", text: "Forces, momentum, impulse as a concept, dimensional analysis and SI units." },
  { icon: <ShieldCheck className="h-5 w-5" />, title: "Safety & ethics", text: "Risk assessment, legal compliance, supervision and responsible communication of research." },
];

const outcomes = [
  "Explain thrust generation in terms of momentum conservation and Newton's third law.",
  "Describe subsonic, sonic and supersonic flow in a De Laval nozzle and the meaning of choked flow.",
  "Distinguish ideal theoretical models from real behaviour, and articulate their limitations.",
  "Apply dimensional analysis and SI units consistently, and estimate measurement uncertainty.",
  "Identify hazards, assess risk and recognise when work must stop without qualified supervision.",
  "Write technical documentation that separates evidence, theory and proposals.",
];

const statusRows = [
  { item: "Motivation, objectives and literature review", status: "completed" as const },
  { item: "Conceptual system and nozzle diagrams", status: "completed" as const },
  { item: "Safety, ethics and risk-assessment framework", status: "completed" as const },
  { item: "Original prototype photographs", status: "completed" as const },
  { item: "Prototype records (components and recorded dimensions)", status: "confirm" as const },
  { item: "Inspection record", status: "confirm" as const },
  { item: "Instrumentation plan for supervised future work", status: "proposed" as const },
  { item: "Experimental measurements and analysis", status: "no-data" as const },
];

export default function HomePage() {
  const galleryItems = getGalleryItems();
  const pages = navItems.filter((item) => item.href !== "/");

  return (
    <>
      {/* ------------------------------------------------------------ HERO */}
      <section className="relative overflow-hidden border-b border-line" aria-labelledby="hero-heading">
        <div className="bg-grid grid-fade absolute inset-0" aria-hidden="true" />
        <div className="absolute -top-48 right-0 h-[30rem] w-[44rem] rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
        <Container className="relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="eyebrow fade-up">Student aerospace research project · Educational prototype record</p>
            <h1 id="hero-heading" className="fade-up mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
              Engineering the Science of <span className="text-accent">Rocket Propulsion</span>
            </h1>
            <p className="fade-up-delay mt-6 max-w-xl text-lg leading-relaxed text-muted">
              A student-led aerospace engineering project exploring propulsion fundamentals, thermodynamics, fluid flow,
              nozzle theory, and responsible experimental engineering.
            </p>
            <div className="fade-up-delay mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/research/">Explore Research</ButtonLink>
              <ButtonLink href="/documentation/" variant="secondary">
                Project Documentation
              </ButtonLink>
              <ButtonLink href="/gallery/" variant="ghost">
                View Gallery
              </ButtonLink>
            </div>
            <dl className="fade-up-delay mt-12 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
              {[
                ["8", "Disciplines"],
                ["15", "Method stages"],
                ["6", "Diagrams"],
                ["0", "Fabricated data"],
              ].map(([value, label]) => (
                <div key={label} className="bg-space-900 px-4 py-4">
                  <dt className="font-mono text-[0.65rem] uppercase tracking-wider text-faint">{label}</dt>
                  <dd className="mt-1 text-2xl font-semibold text-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="fade-up-delay">
            <div className="panel frame-marks p-4 sm:p-6">
              <div className="mb-3 flex items-center justify-between font-mono text-[0.68rem] uppercase tracking-wider text-faint">
                <span>{site.projectRecordName}</span>
                <span className="hidden text-accent sm:inline">Concept view</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element -- static SVG */}
              <img
                src="/images/diagrams/rocket-system-concept.svg"
                alt="Conceptual side view of a generic rocket showing nose cone, body tube, motor casing, propellant region, De Laval nozzle and fins."
                width={1200}
                height={560}
                className="h-auto w-full rounded-lg"
              />
              <p className="mt-3 text-xs leading-relaxed text-faint">
                Conceptual illustration — not to scale and not a drawing of the actual prototype.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* ------------------------------------------- WHY WE CHOSE THIS PROJECT */}
      <section id="why" aria-labelledby="why-heading" className="relative border-b border-line bg-space-900/50">
        <Container className="py-20">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
            <div>
              <p className="eyebrow">Project motivation</p>
              <h2 id="why-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Why We Chose This Project
              </h2>
              <div className="mt-6 space-y-5 text-[1.05rem] leading-relaxed text-[#c9d6e8]">
                <p>
                  Most of us first met rocket propulsion as a single line in a physics textbook: <em>for every action
                  there is an equal and opposite reaction</em>. It is a neat sentence, but it hides an extraordinary amount
                  of engineering. We wanted to know what actually happens between the chemical energy stored in a propellant
                  and the motion of a vehicle — and why a carefully shaped nozzle matters so much.
                </p>
                <p>
                  Rocket propulsion is one of the few topics where almost everything we study comes together at once.
                  Thermodynamics explains how energy is released and converted. Fluid mechanics explains how hot gas
                  accelerates through a converging–diverging nozzle. Chemistry describes the oxidizer, the fuel and their
                  products. Mechanical design, materials science and instrumentation determine whether a system can be
                  built, inspected and measured responsibly.
                </p>
                <p>
                  Above all, we wanted to experience the gap between theory and reality. Equations assume ideal gases,
                  perfect geometry and no losses; real systems have none of these. Learning to respect that gap — through
                  documentation, uncertainty, inspection and safety discipline — is, for us, the real engineering lesson.
                </p>
              </div>
              <blockquote className="mt-8 border-l-2 border-accent pl-5 text-lg leading-relaxed text-white">
                “We did not want rocket propulsion to remain a set of equations on a whiteboard. We wanted to understand it
                well enough to explain it, document it honestly, and respect its hazards.”
              </blockquote>
            </div>
            <div>
              <div className="grid gap-4 sm:grid-cols-2">
                {motivations.map((item) => (
                  <Card key={item.title} icon={item.icon} title={item.title}>
                    <p>{item.text}</p>
                  </Card>
                ))}
              </div>
              <Callout variant="info" title="An educational prototype — not a weapon" className="mt-6">
                <p>
                  This is an educational prototype record and research demonstration. Its purpose is learning: scientific
                  understanding, engineering documentation and responsible practice. It is not a weapon, a product or a
                  guide, and it makes no performance claims.
                </p>
              </Callout>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------------------------------------------- OVERVIEW */}
      <Container className="py-20">
        <section id="overview" aria-labelledby="overview-heading" className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Project overview</p>
            <h2 id="overview-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white">
              What the project is — and what it is not
            </h2>
            <p className="mt-5 leading-relaxed text-muted">
              The <strong className="text-white">{site.projectRecordName}</strong> project studies a small solid-propellant
              rocket system as an integrated engineering problem. The team&apos;s records describe a cylindrical motor
              casing, a converging–diverging (De Laval) nozzle and a propellant recorded as{" "}
              <strong className="text-white">R-Candy 65:35</strong> (potassium nitrate and sucrose).
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              This website treats that information as a <em>historical project record</em>. The scientific content
              explains the underlying principles at an educational level. It deliberately excludes preparation methods,
              assembly or test procedures and any performance calculation for the specific motor.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ["Record", "What the team documented"],
                ["Theory", "Established textbook science"],
                ["Proposal", "Future, supervised work"],
              ].map(([title, text]) => (
                <div key={title} className="rounded-lg border border-line bg-space-900 px-4 py-3">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">{title}</p>
                  <p className="mt-1 text-sm text-muted">{text}</p>
                </div>
              ))}
            </div>
            <Callout variant="record" title="Historical record disclaimer" className="mt-6">
              <p>{RECORD_DISCLAIMER}</p>
            </Callout>
          </div>
          <Figure
            src="/images/diagrams/de-laval-nozzle.svg"
            alt="Conceptual cross-section of a De Laval nozzle with converging section, throat and diverging section, Mach regimes and qualitative pressure and velocity trends."
            number="Fig. 1"
            caption="Conceptual De Laval nozzle with qualitative flow trends. Explained in detail on the Nozzle Design page."
            width={1200}
            height={940}
          />
        </section>

        {/* -------------------------------------------------- OBJECTIVES */}
        <section id="objectives" aria-labelledby="objectives-heading" className="mt-24">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow">Aim &amp; objectives</p>
              <h2 id="objectives-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white">
                Research objectives
              </h2>
              <div className="panel mt-6 p-6">
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-accent" aria-hidden="true" />
                  <p className="font-semibold text-white">Aim</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  To understand, document and communicate the scientific and engineering principles of a small
                  solid-propellant rocket with a De Laval nozzle, through rigorous research, honest record-keeping and a
                  safety-first engineering methodology.
                </p>
              </div>
            </div>
            <ol className="grid gap-3">
              {objectives.map((objective, index) => (
                <li key={objective} className="panel flex gap-4 p-4">
                  <span className="font-mono text-sm text-accent">O{index + 1}</span>
                  <span className="text-sm leading-relaxed text-[#cfdbeb]">{objective}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ------------------------------------------------- DISCIPLINES */}
        <section id="disciplines" aria-labelledby="disciplines-heading" className="mt-24">
          <p className="eyebrow">Interdisciplinary scope</p>
          <h2 id="disciplines-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Engineering disciplines involved
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">
            The project is valuable precisely because no single subject can explain it. Each discipline contributes part
            of the picture, and each interacts with the others.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {disciplines.map((item) => (
              <Card key={item.title} icon={item.icon} title={item.title}>
                <p>{item.text}</p>
              </Card>
            ))}
          </div>
          <div className="mt-8">
            <Figure
              src="/images/diagrams/engineering-disciplines-map.svg"
              alt="Engineering disciplines map with the rocket propulsion project at the centre connected to eight disciplines."
              number="Fig. 2"
              caption="Engineering disciplines map — the knowledge areas the project draws on."
              width={1200}
              height={800}
            />
          </div>
        </section>

        {/* ---------------------------------------------------- OUTCOMES + STATUS */}
        <section className="mt-24 grid gap-12 lg:grid-cols-2" aria-label="Learning outcomes and project status">
          <div id="outcomes">
            <p className="eyebrow">Learning</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Key learning outcomes</h2>
            <ul className="mt-6 space-y-3">
              {outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-3 rounded-lg border border-line bg-space-900/70 p-4 text-sm leading-relaxed text-[#cfdbeb]">
                  <Microscope className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
          <div id="status">
            <p className="eyebrow">Transparency</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Project status</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Status labels describe what is evidenced in this repository. Nothing is marked complete on the basis of
              intention alone.
            </p>
            <div className="mt-5">
              <DataTable
                caption="Workstream status"
                columns={["Workstream", "Status"]}
                rows={statusRows.map((row) => [row.item, <StatusBadge key={row.item} status={row.status} />])}
              />
            </div>
            <div className="mt-4">
              <StatusLegend />
            </div>
            <Callout variant="pending" title={NO_DATA_LABEL} className="mt-5">
              <p>No thrust, pressure, flight, altitude or other experimental results are reported on this website.</p>
            </Callout>
          </div>
        </section>

        {/* ------------------------------------------------------ GALLERY */}
        <section id="gallery-preview" aria-labelledby="gallery-heading" className="mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Visual record</p>
              <h2 id="gallery-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white">
                Project image gallery
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                Original photographs of the prototype taken by the project team, alongside clearly labelled conceptual
                illustrations. No generated images are used to represent the prototype.
              </p>
            </div>
            <Link href="/gallery/" className="inline-flex items-center gap-2 text-sm font-semibold text-accent-soft hover:text-white">
              <Images className="h-4 w-4" aria-hidden="true" /> Open full gallery
            </Link>
          </div>
          <div className="mt-8">
            <Gallery items={galleryItems} showFilters={false} limit={3} />
          </div>
        </section>

        {/* --------------------------------------------------------- TEAM */}
        <section id="team" aria-labelledby="team-heading" className="mt-24">
          <p className="eyebrow">People</p>
          <h2 id="team-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Project team
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Team details are maintained in <code className="font-mono text-accent-soft">website/src/data/team.ts</code>.
            Bracketed values are placeholders awaiting confirmed information.
          </p>
          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_2fr]">
            <div className="panel p-6">
              <Users className="h-6 w-6 text-accent" aria-hidden="true" />
              <dl className="mt-4 space-y-4 text-sm">
                {[
                  ["College", team.college],
                  ["Department", team.department],
                  ["Academic year", team.academicYear],
                  ["Project guide", `${team.guide.name} — ${team.guide.designation}`],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-mono text-[0.68rem] uppercase tracking-wider text-faint">{label}</dt>
                    <dd className={`mt-1 ${isPlaceholder(value) ? "italic text-faint" : "text-white"}`}>{value}</dd>
                  </div>
                ))}
                <div>
                  <dt className="font-mono text-[0.68rem] uppercase tracking-wider text-faint">{team.maintainer.name}</dt>
                  <dd className="mt-1">
                    <a
                      href={`https://github.com/${team.maintainer.github}`}
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-accent-soft hover:text-white"
                    >
                      <GitHubIcon /> @{team.maintainer.github}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <ul className="grid gap-4 sm:grid-cols-2">
              {team.members.map((member, index) => (
                <li key={`${member.name}-${index}`} className="panel flex items-center gap-4 p-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line-strong bg-space-800 font-mono text-sm text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className={`block font-semibold ${isPlaceholder(member.name) ? "italic text-faint" : "text-white"}`}>
                      {member.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted">{member.role}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ------------------------------------------------------ EXPLORE */}
        <section id="explore" aria-labelledby="explore-heading" className="mt-24">
          <p className="eyebrow">Navigate the research</p>
          <h2 id="explore-heading" className="mt-3 text-3xl font-semibold tracking-tight text-white">
            Explore the project
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pages.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className="panel panel-hover group flex h-full flex-col p-5">
                  <span className="flex items-center justify-between">
                    <span className="font-semibold text-white">{page.longLabel}</span>
                    <ArrowUpRight className="h-4 w-4 text-faint transition-colors group-hover:text-accent" aria-hidden="true" />
                  </span>
                  <span className="mt-2 text-sm leading-relaxed text-muted">{page.description}</span>
                </Link>
              </li>
            ))}
            <li>
              <a href={site.repoUrl} rel="noopener noreferrer" className="panel panel-hover group flex h-full flex-col p-5">
                <span className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-semibold text-white">
                    <GitHubIcon /> Repository
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-faint transition-colors group-hover:text-accent" aria-hidden="true" />
                </span>
                <span className="mt-2 text-sm leading-relaxed text-muted">Source code and documentation on GitHub.</span>
              </a>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link href="/documentation/readme/" className="inline-flex items-center gap-2 text-accent-soft hover:text-white">
              <BookOpen className="h-4 w-4" aria-hidden="true" /> Read the full project report
            </Link>
            <span className="text-faint">·</span>
            <Link href="/calculations/" className="inline-flex items-center gap-2 text-accent-soft hover:text-white">
              <Calculator className="h-4 w-4" aria-hidden="true" /> Calculation documentation
            </Link>
          </div>
        </section>
      </Container>
    </>
  );
}
