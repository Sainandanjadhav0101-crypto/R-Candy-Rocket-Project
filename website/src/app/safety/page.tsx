import type { Metadata } from "next";
import {
  Archive,
  Flame,
  FlaskConical,
  Gauge,
  Gavel,
  Glasses,
  HardHat,
  Leaf,
  Siren,
  Thermometer,
  UserCheck,
  Wrench,
} from "lucide-react";
import {
  ArticleLayout,
  BulletList,
  Callout,
  Card,
  DataTable,
  PageHeader,
  ReferenceList,
  Section,
  type TocItem,
} from "@/components/ui";
import { references } from "@/data/references";

export const metadata: Metadata = {
  title: "Safety & Responsible Engineering",
  description:
    "Chemical, fire, pressure, thermal and mechanical hazards; PPE; laboratory safety; risk assessment; storage; emergency planning; environmental responsibility; legal compliance and qualified supervision.",
  alternates: { canonical: "/safety/" },
};

const toc: TocItem[] = [
  { id: "statement", label: "Safety statement" },
  { id: "hazards", label: "Hazard categories" },
  { id: "ppe", label: "Protective equipment" },
  { id: "laboratory", label: "Laboratory safety" },
  { id: "risk", label: "Risk assessment" },
  { id: "storage", label: "Safe storage" },
  { id: "emergency", label: "Emergency planning" },
  { id: "environment", label: "Environmental responsibility" },
  { id: "legal", label: "Legal compliance" },
  { id: "responsible", label: "Responsible research" },
  { id: "supervision", label: "Qualified supervision" },
  { id: "references", label: "References" },
];

const hazards = [
  {
    icon: <FlaskConical className="h-5 w-5" />,
    title: "Chemical hazards",
    hazard: "Oxidizers intensify fires; combustion products include carbon monoxide and irritant particulate; chemicals may irritate skin, eyes and lungs.",
    control: "Safety Data Sheets, minimal quantities, segregation, ventilation, eye protection and supervised handling only.",
  },
  {
    icon: <Flame className="h-5 w-5" />,
    title: "Fire hazards",
    hazard: "Energetic materials can ignite from heat, friction, sparks or static and burn intensely without external air.",
    control: "Elimination of ignition sources, fire-resistant work areas, appropriate extinguishing media and trained personnel.",
  },
  {
    icon: <Gauge className="h-5 w-5" />,
    title: "Pressure hazards",
    hazard: "Any closed vessel containing hot gas can fail suddenly, releasing energy and fragments.",
    control: "Only certified, professionally engineered hardware in approved facilities, with remote operation and barricades.",
  },
  {
    icon: <Thermometer className="h-5 w-5" />,
    title: "Thermal hazards",
    hazard: "Hot surfaces, molten material and exhaust cause severe burns; components stay hot long after use.",
    control: "Defined cool-down periods, thermal protection, exclusion zones and supervised handling.",
  },
  {
    icon: <Wrench className="h-5 w-5" />,
    title: "Mechanical hazards",
    hazard: "Tools, machining, sharp edges and projectiles can cause cuts, crushing and impact injuries.",
    control: "Workshop induction, machine guarding, supervision and appropriate PPE for every task.",
  },
];

export default function SafetyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Safety & Responsible Engineering"
        title="Safety & Responsible Engineering"
        description={
          <p>
            Safety is not a section of this project — it is the condition under which every other section exists. This page
            sets out the hazards, controls, legal duties and ethical principles that govern the work.
          </p>
        }
      />
      <ArticleLayout toc={toc}>
        <Section id="statement" eyebrow="Mandatory" title="Safety statement">
          <div className="rounded-2xl border-2 border-caution/50 bg-caution/[0.07] p-6 sm:p-8">
            <p className="text-lg font-semibold leading-relaxed text-amber-50">
              Homemade rocket motors and propellants must not be manufactured, handled, or tested without proper
              authorization, qualified supervision, suitable facilities, and applicable safety controls.
            </p>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-amber-50/80">
              <p>
                This website and repository do not contain, and will not provide, instructions for preparing propellants,
                assembling motors, igniting, firing or testing homemade rocket motors.
              </p>
              <p>
                Students interested in rocketry should pursue it through supervised, legal routes: university laboratories,
                recognised rocketry associations and certified commercial model-rocket motors used according to the
                applicable safety code.
              </p>
            </div>
          </div>
        </Section>

        <Section id="hazards" eyebrow="Section 1" title="Hazard categories">
          <div className="grid gap-4 md:grid-cols-2">
            {hazards.map((item) => (
              <Card key={item.title} icon={item.icon} title={item.title}>
                <p>
                  <strong className="text-white">Hazard:</strong> {item.hazard}
                </p>
                <p>
                  <strong className="text-white">Typical controls:</strong> {item.control}
                </p>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="ppe" eyebrow="Section 2" title="Personal protective equipment">
          <p className="mb-5 text-sm leading-relaxed text-muted">
            PPE is the last line of defence in the hierarchy of controls — after elimination, substitution, engineering
            controls and administrative controls. The required PPE is set by the facility&apos;s risk assessment.
          </p>
          <DataTable
            caption="General laboratory PPE (determined by the facility's risk assessment)"
            columns={["Equipment", "Protects against"]}
            rows={[
              ["Safety glasses or goggles to a recognised standard; face shield where specified", "Splashes, particles, flying debris"],
              ["Flame-resistant laboratory coat or clothing", "Flash fire and hot material"],
              ["Chemical-resistant gloves appropriate to the substance", "Skin contact with chemicals"],
              ["Thermal gloves", "Hot surfaces and components"],
              ["Closed, sturdy footwear", "Spills and dropped objects"],
              ["Hearing protection", "Loud noise from equipment or operations"],
              ["Respiratory protection where specified", "Dusts and fumes"],
            ]}
          />
        </Section>

        <Section id="laboratory" eyebrow="Section 3" title="Laboratory safety">
          <div className="grid gap-4 md:grid-cols-2">
            <Card icon={<Glasses className="h-5 w-5" />} title="Before work">
              <BulletList
                items={[
                  "Induction for the specific laboratory or workshop.",
                  "Read relevant Safety Data Sheets and the risk assessment.",
                  "Confirm supervision and authorisation are in place.",
                  "Know the location of exits, extinguishers, eyewash and first-aid kits.",
                ]}
              />
            </Card>
            <Card icon={<HardHat className="h-5 w-5" />} title="During and after work">
              <BulletList
                items={[
                  "Never work alone; follow the supervisor's instructions.",
                  "Keep work areas clean, uncluttered and free of ignition sources.",
                  "Label all containers clearly; no food or drink in the lab.",
                  "Report every incident and near miss, however minor.",
                ]}
              />
            </Card>
          </div>
        </Section>

        <Section id="risk" eyebrow="Section 4" title="Risk assessment">
          <p className="mb-5 text-sm leading-relaxed text-muted">
            Risk combines the likelihood of harm with its severity. The project uses a qualitative 3 × 3 matrix to
            prioritise controls; a full facility risk assessment is always the responsibility of the qualified supervisor.
          </p>
          <DataTable
            caption="Qualitative risk matrix"
            columns={["Likelihood ↓ / Severity →", "Minor", "Serious", "Severe"]}
            rows={[
              ["Likely", <span key="a" className="text-caution">Medium</span>, <span key="b" className="text-red-300">High</span>, <span key="c" className="text-red-300">High — do not proceed</span>],
              ["Possible", <span key="d" className="text-emerald-300">Low</span>, <span key="e" className="text-caution">Medium</span>, <span key="f" className="text-red-300">High</span>],
              ["Unlikely", <span key="g" className="text-emerald-300">Low</span>, <span key="h" className="text-emerald-300">Low</span>, <span key="i" className="text-caution">Medium</span>],
            ]}
          />
          <p className="mt-5 text-sm leading-relaxed text-muted">
            A detailed hazard register is maintained in <code className="font-mono text-accent-soft">Safety/risk-assessment.md</code>.
          </p>
        </Section>

        <Section id="storage" eyebrow="Section 5" title="Safe storage">
          <Card icon={<Archive className="h-5 w-5" />} title="General principles">
            <BulletList
              items={[
                "Chemicals are stored only in authorised locations under institutional control, in original labelled containers.",
                "Oxidizers are segregated from fuels, combustibles and incompatible substances.",
                "Quantities are kept to the minimum required and recorded in an inventory.",
                "Energetic materials are subject to legal storage requirements and must never be kept at home or in ordinary rooms.",
              ]}
            />
          </Card>
        </Section>

        <Section id="emergency" eyebrow="Section 6" title="Emergency planning">
          <Card icon={<Siren className="h-5 w-5" />} title="Every activity needs a plan before it starts">
            <BulletList
              items={[
                "Emergency contacts, including local emergency services and the institution's safety officer.",
                "Trained first-aider present; burns first-aid supplies and eyewash available.",
                "Appropriate fire extinguishers and a clear evacuation route.",
                "Defined assembly point and procedure for accounting for all people.",
                "Incident reporting and investigation process.",
              ]}
            />
          </Card>
        </Section>

        <Section id="environment" eyebrow="Section 7" title="Environmental responsibility">
          <Card icon={<Leaf className="h-5 w-5" />} title="Minimise impact">
            <BulletList
              items={[
                "Avoid generating chemical waste; dispose of it only through authorised channels.",
                "Consider air emissions, nitrate residues and wildfire risk in any outdoor activity.",
                "Respect protected land, wildlife and neighbours; obtain landowner and authority permissions.",
              ]}
            />
          </Card>
        </Section>

        <Section id="legal" eyebrow="Section 8" title="Legal compliance">
          <Card icon={<Gavel className="h-5 w-5" />} title="Know and follow the law">
            <p>
              The manufacture, possession, storage, transport and use of energetic materials and rocket motors is regulated in
              most countries by explosives, fireworks, hazardous-substance and aviation law. Requirements vary by
              jurisdiction. Before any practical work, the responsible institution must identify and comply with the
              applicable national and local regulations and obtain any licences and permissions required — for example, from
              the national explosives regulator and the civil aviation authority.
            </p>
            <p>This repository does not provide legal advice.</p>
          </Card>
        </Section>

        <Section id="responsible" eyebrow="Section 9" title="Responsible research">
          <BulletList
            items={[
              <><strong className="text-white">Honesty:</strong> report only what was observed and measured; never fabricate or embellish results.</>,
              <><strong className="text-white">Public safety first:</strong> do not publish information that would enable others to create hazards.</>,
              <><strong className="text-white">Peaceful purpose:</strong> the project is educational and must never be adapted for harm.</>,
              <><strong className="text-white">Competence:</strong> work only within the limits of one&apos;s training and under supervision.</>,
              <><strong className="text-white">Accountability:</strong> document decisions, owners and approvals.</>,
            ]}
          />
          <p className="mt-5 text-sm leading-relaxed text-muted">
            These principles reflect professional engineering codes of ethics, such as the NSPE Code of Ethics, which place
            the safety, health and welfare of the public first.
          </p>
        </Section>

        <Section id="supervision" eyebrow="Section 10" title="Qualified supervision">
          <Callout variant="safety" title="Supervision is a precondition, not a formality">
            <p>
              Qualified supervision means a competent person — appointed by the responsible institution, with relevant
              training and experience — who has reviewed the risk assessment, has authority to stop work and is present
              throughout. Without it, practical work must not begin.
            </p>
          </Callout>
          <div className="mt-5">
            <Card icon={<UserCheck className="h-5 w-5" />} title="Status for this project">
              <p>
                Supervision and approval records are to be documented by the team. This website does not claim any
                institutional approval, certification or safety sign-off that has not been documented.
              </p>
            </Card>
          </div>
        </Section>

        <Section id="references" eyebrow="Sources" title="References">
          <ReferenceList items={[references.prudent, references.osha, references.pubchemKno3, references.nspe]} />
        </Section>
      </ArticleLayout>
    </>
  );
}
