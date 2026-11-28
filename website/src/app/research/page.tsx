import type { Metadata } from "next";
import { Atom, Flame, FlaskConical, Leaf, Scale, ShieldAlert, Sparkles, Thermometer, Wind } from "lucide-react";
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
import { RECORD_DISCLAIMER } from "@/data/site";
import { references } from "@/data/references";

export const metadata: Metadata = {
  title: "Research & Chemistry",
  description:
    "Educational overview of oxidizers and fuels, combustion fundamentals, chemical energy conversion, reaction thermodynamics, combustion products, chemical safety and environmental considerations.",
  alternates: { canonical: "/research/" },
};

const toc: TocItem[] = [
  { id: "scope", label: "Scope of this page" },
  { id: "oxidizers-fuels", label: "Oxidizers and fuels" },
  { id: "combustion", label: "Combustion fundamentals" },
  { id: "energy", label: "Chemical energy conversion" },
  { id: "thermodynamics", label: "Reaction thermodynamics" },
  { id: "products", label: "Combustion products" },
  { id: "record", label: "Project propellant record" },
  { id: "chemical-safety", label: "Chemical safety" },
  { id: "ideal-models", label: "Limits of ideal models" },
  { id: "environment", label: "Environmental considerations" },
  { id: "references", label: "References" },
];

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research & Chemistry"
        title="Research & Chemistry"
        description={
          <p>
            How a solid propellant stores chemical energy, how combustion releases it, and why real chemistry is always
            more complicated than ideal models — explained at an educational level.
          </p>
        }
      />
      <ArticleLayout toc={toc}>
        <Section id="scope" eyebrow="Read first" title="Scope of this page">
          <Callout variant="safety" title="Educational content only">
            <p>
              This page explains chemical principles. It intentionally contains no formulations, preparation or processing
              methods, temperatures, mixing, casting or optimisation procedures. Energetic materials can ignite
              unexpectedly and cause severe burns, injuries and fires; they must only be handled by authorised people under
              qualified supervision in approved facilities.
            </p>
          </Callout>
        </Section>

        <Section
          id="oxidizers-fuels"
          eyebrow="Section 1"
          title="Oxidizers and fuels"
          intro={
            <p>
              Ordinary burning in air draws oxygen from the atmosphere. A rocket propellant cannot rely on that: it must
              carry its own oxidizer, so that the reaction can proceed in a closed chamber and in environments with little
              or no air.
            </p>
          }
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Card icon={<Wind className="h-5 w-5" />} title="Oxidizer">
              <p>
                A substance that accepts electrons in a redox reaction, typically by supplying oxygen atoms. Nitrates,
                perchlorates and liquid oxygen are classic examples in propulsion literature. In this project&apos;s records
                the oxidizer is <strong className="text-white">potassium nitrate (KNO₃)</strong>, a crystalline salt also
                used in fertilisers.
              </p>
            </Card>
            <Card icon={<Flame className="h-5 w-5" />} title="Fuel">
              <p>
                A substance that donates electrons — in practice, carbon- and hydrogen-rich material that is oxidised to
                compounds such as carbon dioxide and water. The project records name{" "}
                <strong className="text-white">sucrose (C₁₂H₂₂O₁₁)</strong>, a common sugar, as the fuel.
              </p>
            </Card>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            In a <em>composite</em> solid propellant, oxidizer and fuel are distinct substances intimately combined in one
            solid. Because both reactants are already present, the material can sustain combustion without external air —
            which is precisely what makes such materials both useful and hazardous.
          </p>
        </Section>

        <Section
          id="combustion"
          eyebrow="Section 2"
          title="Combustion fundamentals"
          intro={
            <p>
              Combustion is a rapid, self-sustaining, exothermic oxidation–reduction reaction. Once started, the energy it
              releases heats neighbouring material enough to keep the reaction going.
            </p>
          }
        >
          <div className="grid gap-4 md:grid-cols-3">
            <Card icon={<Sparkles className="h-5 w-5" />} title="Initiation">
              <p>Reactants must receive enough energy to overcome the activation barrier before bonds rearrange.</p>
            </Card>
            <Card icon={<Flame className="h-5 w-5" />} title="Propagation">
              <p>
                Heat released at the reacting surface conducts and radiates into fresh material, so the reaction front
                advances through the solid.
              </p>
            </Card>
            <Card icon={<Thermometer className="h-5 w-5" />} title="Energy release">
              <p>
                The products have lower chemical energy than the reactants; the difference appears as hot, high-pressure
                gas.
              </p>
            </Card>
          </div>
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
            <p>
              For solid propellants, combustion takes place at the exposed surface. The rate at which the surface recedes
              depends on pressure, temperature, composition and physical structure. Propulsion textbooks describe this
              behaviour with empirical models; their details are beyond the scope of this educational project, and the
              project does not characterise burn behaviour for its own propellant.
            </p>
            <p>
              Combustion chemistry is a network of many elementary reactions, not one tidy equation. A single
              &ldquo;overall&rdquo; equation is a bookkeeping summary, useful for teaching but not a description of what
              happens molecule by molecule.
            </p>
          </div>
        </Section>

        <Section
          id="energy"
          eyebrow="Section 3"
          title="Chemical energy conversion"
          intro={
            <p>
              A rocket motor is an energy converter. Chemical potential energy becomes thermal energy, and a nozzle converts
              part of that thermal energy into directed kinetic energy of the exhaust.
            </p>
          }
        >
          <ol className="grid gap-3 md:grid-cols-3">
            {[
              ["Chemical energy", "Stored in the bonds of oxidizer and fuel molecules."],
              ["Thermal energy", "Released by combustion as hot, high-pressure gaseous products."],
              ["Kinetic energy", "Gas accelerated by expansion through the nozzle; its momentum flux gives thrust."],
            ].map(([title, text], index) => (
              <li key={title} className="panel p-5">
                <span className="font-mono text-xs text-accent">STAGE {index + 1}</span>
                <p className="mt-2 font-semibold text-white">{title}</p>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            No conversion is perfect. Heat is lost to the chamber and nozzle walls, some products remain as condensed
            particles that do not expand like gas, combustion may be incomplete and the exhaust leaves with residual thermal
            energy. Understanding these losses is part of understanding why real systems never match idealised predictions.
          </p>
        </Section>

        <Section id="thermodynamics" eyebrow="Section 4" title="Reaction thermodynamics">
          <div className="space-y-4 text-sm leading-relaxed text-muted">
            <p>
              Thermodynamics tells us how much energy a reaction can release and in which direction it tends to proceed. The
              key ideas, as taught in introductory engineering thermodynamics, are summarised below.
            </p>
          </div>
          <div className="mt-6">
            <DataTable
              caption="Key thermodynamic concepts"
              columns={["Concept", "Meaning", "Relevance to propulsion"]}
              rows={[
                ["Enthalpy (H)", "Internal energy plus flow work, pV; the natural energy measure for flowing systems.", "Energy released in a chamber is described as a change in enthalpy."],
                ["Enthalpy of formation", "Enthalpy change when a compound forms from its elements in standard states.", "Tabulated values let chemists compare reactant and product energies."],
                ["Hess's law", "Reaction enthalpy is path-independent and can be built from formation enthalpies.", "Explains how reaction energy is estimated from tables."],
                ["Exothermic reaction", "A reaction with negative enthalpy change (ΔH < 0); heat is released.", "Combustion of propellants is strongly exothermic."],
                ["Adiabatic flame temperature", "Theoretical product temperature if no heat is lost.", "An idealised upper bound; real temperatures are lower."],
                ["Chemical equilibrium", "State where forward and reverse reaction rates balance.", "At high temperature, products dissociate, altering composition."],
                ["Ratio of specific heats (γ)", "cₚ / cᵥ for the product gas mixture.", "Governs how gas expands in a nozzle (see Nozzle Design)."],
              ]}
            />
          </div>
          <p className="mt-6 text-sm leading-relaxed text-muted">
            Professional propulsion engineers compute product composition and temperature with chemical-equilibrium software
            and validated thermochemical data. This project discusses the concepts only; it does not compute these values for
            the recorded propellant.
          </p>
        </Section>

        <Section
          id="products"
          eyebrow="Section 5"
          title="Combustion products"
          intro={
            <p>
              Propellants containing carbon, hydrogen, oxygen, nitrogen and potassium produce a mixture of gaseous and
              condensed-phase products. Their exact proportions depend on conditions and are not estimated here.
            </p>
          }
        >
          <DataTable
            caption="Typical product classes for nitrate–carbohydrate systems (qualitative)"
            columns={["Product class", "Examples", "Notes"]}
            rows={[
              ["Gaseous products", "Carbon dioxide, carbon monoxide, water vapour, hydrogen, nitrogen", "Gases expand through the nozzle; carbon monoxide is toxic."],
              ["Condensed products", "Potassium salts such as potassium carbonate", "Appear as dense white smoke; do not expand like gas, causing losses."],
              ["Minor species", "Trace nitrogen oxides and other species", "Depend on temperature and mixture; relevant to air quality."],
            ]}
          />
          <p className="mt-6 text-sm leading-relaxed text-muted">
            The visible smoke from potassium-based propellants is mainly fine solid particulate. It is an irritant to the
            respiratory system and an environmental pollutant, which is one reason why any legitimate test work happens
            outdoors in controlled areas with defined exclusion zones.
          </p>
        </Section>

        <Section id="record" eyebrow="Historical record" title="Project propellant record">
          <div className="panel p-6">
            <dl className="grid gap-5 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-faint">Designation recorded</dt>
                <dd className="mt-1 font-semibold text-white">R-Candy 65:35</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-faint">Constituents named</dt>
                <dd className="mt-1 text-white">Potassium nitrate (oxidizer) · Sucrose (fuel)</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-faint">Propellant class</dt>
                <dd className="mt-1 text-white">Composite solid propellant</dd>
              </div>
            </dl>
          </div>
          <Callout variant="record" title="Record, not recipe" className="mt-5">
            <p>
              The designation above is reproduced exactly as recorded by the project team, for historical completeness only.
              It is not validated, analysed or optimised here, and no preparation information is provided.
            </p>
            <p>{RECORD_DISCLAIMER}</p>
          </Callout>
        </Section>

        <Section id="chemical-safety" eyebrow="Section 6" title="Chemical safety">
          <div className="grid gap-4 md:grid-cols-2">
            <Card icon={<FlaskConical className="h-5 w-5" />} title="Potassium nitrate">
              <p>
                An oxidising solid. Under the Globally Harmonized System it is classified as an oxidizer that may intensify
                fire (hazard statement H272). It must be kept away from combustible materials, heat and reducing agents, and
                handled with eye protection. Consult the current Safety Data Sheet (SDS) from the supplier.
              </p>
            </Card>
            <Card icon={<Atom className="h-5 w-5" />} title="Sucrose">
              <p>
                Low toxicity as a food substance, but finely divided organic powders are combustible and can form
                combustible dust clouds. Combined with an oxidizer, an ordinary food product becomes part of an energetic
                material.
              </p>
            </Card>
            <Card icon={<ShieldAlert className="h-5 w-5" />} title="Mixtures and energetic materials">
              <p>
                Oxidizer–fuel mixtures are sensitive to heat, friction, sparks and static. Accidental ignition can occur
                without warning, and burns from molten or burning material are severe. This is why such work requires
                authorisation, supervision and engineered controls.
              </p>
            </Card>
            <Card icon={<Scale className="h-5 w-5" />} title="Regulation">
              <p>
                In many jurisdictions, making or possessing energetic compositions is regulated by explosives, fireworks or
                hazardous-substance law. Compliance is a precondition of any practical work — see the Safety page.
              </p>
            </Card>
          </div>
        </Section>

        <Section
          id="ideal-models"
          eyebrow="Section 7"
          title="Limitations of ideal theoretical models"
          intro={<p>Ideal models are powerful teaching tools, but each simplification moves the model further from reality.</p>}
        >
          <BulletList
            items={[
              <><strong className="text-white">Perfect mixing and purity</strong> are assumed; real materials contain moisture, impurities and non-uniformities.</>,
              <><strong className="text-white">Complete or equilibrium combustion</strong> is assumed; real reactions may be incomplete or kinetically limited.</>,
              <><strong className="text-white">Ideal-gas behaviour</strong> is assumed; condensed particles and real-gas effects violate it.</>,
              <><strong className="text-white">Adiabatic conditions</strong> are assumed; real chambers lose heat to their walls.</>,
              <><strong className="text-white">Steady state</strong> is assumed; real start-up and tail-off are transient.</>,
              <><strong className="text-white">Uniform properties</strong> are assumed; real flows have gradients, boundary layers and non-uniform composition.</>,
            ]}
          />
          <Callout variant="info" title="Why this matters" className="mt-6">
            <p>
              Theoretical values are upper bounds or reference points, not predictions of what a particular piece of hardware
              will do. Only properly controlled, supervised measurement can establish real behaviour.
            </p>
          </Callout>
        </Section>

        <Section id="environment" eyebrow="Section 8" title="Environmental considerations">
          <div className="grid gap-4 md:grid-cols-2">
            <Card icon={<Wind className="h-5 w-5" />} title="Air quality">
              <p>Particulate smoke, carbon monoxide and trace nitrogen oxides affect local air quality and health.</p>
            </Card>
            <Card icon={<Leaf className="h-5 w-5" />} title="Soil and water">
              <p>Nitrate residues are water-soluble and can contribute to nutrient pollution of soil and water.</p>
            </Card>
            <Card icon={<Flame className="h-5 w-5" />} title="Wildfire risk">
              <p>Hot particles and exhaust can ignite dry vegetation; this is a serious environmental and public hazard.</p>
            </Card>
            <Card icon={<ShieldAlert className="h-5 w-5" />} title="Waste">
              <p>
                Chemical waste and unused energetic materials must be disposed of by authorised personnel according to
                institutional and legal requirements — never improvised.
              </p>
            </Card>
          </div>
        </Section>

        <Section id="references" eyebrow="Sources" title="References">
          <ReferenceList
            items={[
              references.sutton,
              references.turns,
              references.glassman,
              references.cengel,
              references.nasaRockets,
              references.pubchemKno3,
              references.pubchemSucrose,
              references.prudent,
            ]}
          />
        </Section>
      </ArticleLayout>
    </>
  );
}
