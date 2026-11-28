import type { Metadata } from "next";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Flame, Gauge, Thermometer, Wind } from "lucide-react";
import {
  ArticleLayout,
  BulletList,
  Callout,
  Card,
  DataTable,
  Equation,
  Figure,
  PageHeader,
  ReferenceList,
  Section,
  type TocItem,
} from "@/components/ui";
import { references } from "@/data/references";

export const metadata: Metadata = {
  title: "Nozzle Design",
  description:
    "Educational explanation of rocket nozzles and the De Laval nozzle: converging section, throat, diverging section, compressible flow, Mach number, choked flow, expansion, flow separation and heat transfer.",
  alternates: { canonical: "/nozzle-design/" },
};

const toc: TocItem[] = [
  { id: "what-is", label: "What is a rocket nozzle?" },
  { id: "de-laval", label: "The De Laval nozzle" },
  { id: "sections", label: "Converging, throat, diverging" },
  { id: "compressible", label: "Compressible flow" },
  { id: "mach", label: "Mach number" },
  { id: "choked", label: "Choked flow" },
  { id: "trends", label: "Pressure and velocity" },
  { id: "expansion", label: "Expansion concepts" },
  { id: "ideal-real", label: "Ideal vs real nozzles" },
  { id: "separation", label: "Flow separation" },
  { id: "heat", label: "Heat transfer & materials" },
  { id: "references", label: "References" },
];

export default function NozzlePage() {
  return (
    <>
      <PageHeader
        eyebrow="Nozzle Design"
        title="Nozzle Design"
        description={
          <p>
            Why a rocket nozzle first narrows and then widens, what happens to the gas at the throat, and how compressible
            flow theory explains the conversion of thermal energy into directed motion.
          </p>
        }
      >
        <Callout variant="info" title="Conceptual theory only">
          <p>
            This page explains principles. It does not provide nozzle sizing, geometry selection, optimisation or
            performance calculations, and the diagrams are not manufacturing drawings.
          </p>
        </Callout>
      </PageHeader>

      <ArticleLayout toc={toc}>
        <Section
          id="what-is"
          eyebrow="Section 1"
          title="What is a rocket nozzle?"
          intro={
            <p>
              A rocket nozzle is a carefully shaped duct at the aft end of a motor. Its job is to convert the thermal and
              pressure energy of hot combustion gas into high-velocity, directed exhaust flow. By Newton&apos;s third law,
              the momentum carried away by the exhaust is matched by an equal and opposite force on the vehicle.
            </p>
          }
        >
          <p className="text-sm leading-relaxed text-muted">
            Without a nozzle, gas would leave the chamber in a disorganised way with much of its energy still in the form of
            heat and pressure. A nozzle organises the flow, accelerates it and points it in one direction.
          </p>
        </Section>

        <Section
          id="de-laval"
          eyebrow="Section 2"
          title="The De Laval nozzle"
          intro={
            <p>
              Named after the Swedish engineer Gustaf de Laval, who developed it for steam turbines in the late nineteenth
              century, the converging–diverging nozzle is the standard geometry for rockets. It is the only simple duct shape
              that can accelerate a gas continuously from subsonic to supersonic speed.
            </p>
          }
        >
          <Figure
            src="/images/diagrams/de-laval-nozzle.svg"
            alt="Conceptual De Laval nozzle cross-section with combustion chamber, converging section, throat and diverging section; streamlines flow left to right with labels M less than 1, M equals 1 and M greater than 1; plots below show pressure and temperature decreasing and velocity and Mach number increasing."
            number="Fig. 1"
            caption="Conceptual De Laval nozzle showing flow direction, Mach regimes and qualitative property trends for ideal, isentropic flow at design conditions. Not to scale; no dimensions implied."
            width={1200}
            height={940}
            priority
          />
        </Section>

        <Section id="sections" eyebrow="Section 3" title="Converging section, throat and diverging section">
          <div className="grid gap-4 md:grid-cols-3">
            <Card icon={<ArrowDownRight className="h-5 w-5" />} title="Converging section">
              <p>
                The flow area decreases. For subsonic gas, a smaller area means higher velocity, so the gas accelerates while
                its pressure and temperature fall.
              </p>
            </Card>
            <Card icon={<Gauge className="h-5 w-5" />} title="Throat">
              <p>
                The narrowest cross-section. In normal operation the flow reaches exactly the local speed of sound here
                (Mach 1). The throat limits how much gas can pass through the nozzle.
              </p>
            </Card>
            <Card icon={<ArrowUpRight className="h-5 w-5" />} title="Diverging section">
              <p>
                The area increases again. Counter-intuitively, supersonic gas <em>accelerates</em> as area grows, while
                pressure and temperature keep falling as thermal energy becomes kinetic energy.
              </p>
            </Card>
          </div>
        </Section>

        <Section
          id="compressible"
          eyebrow="Section 4"
          title="Compressible fluid flow"
          intro={
            <p>
              At low speeds, gases behave almost as if their density were constant. At speeds comparable to the speed of
              sound, density changes become large and the flow must be treated as compressible. Nozzle flow is strongly
              compressible.
            </p>
          }
        >
          <div className="space-y-3">
            <Equation label="Continuity (steady, 1-D)">ρ · A · V = constant</Equation>
            <Equation label="Area–velocity relation (isentropic)">dA / A = (M² − 1) · dV / V</Equation>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            The area–velocity relation, derived in every compressible-flow textbook, explains the De Laval shape
            qualitatively. When <span className="equation">M &lt; 1</span> the bracket is negative, so velocity rises as area
            falls. When <span className="equation">M &gt; 1</span> it is positive, so velocity rises as area grows. At{" "}
            <span className="equation">M = 1</span>, area must be at a minimum — the throat. Here{" "}
            <span className="equation">ρ</span> is density, <span className="equation">A</span> cross-sectional area,{" "}
            <span className="equation">V</span> velocity and <span className="equation">M</span> Mach number.
          </p>
        </Section>

        <Section id="mach" eyebrow="Section 5" title="Mach number">
          <div className="space-y-3">
            <Equation label="Definition">M = V / a</Equation>
            <Equation label="Speed of sound, ideal gas">a = √(γ · R · T)</Equation>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            The Mach number compares flow velocity with the local speed of sound, <span className="equation">a</span>, which
            depends on the ratio of specific heats <span className="equation">γ</span>, the specific gas constant{" "}
            <span className="equation">R</span> and the absolute temperature <span className="equation">T</span>. Because
            temperature falls along the nozzle, the local speed of sound falls too.
          </p>
          <div className="mt-6">
            <DataTable
              caption="Flow regimes"
              columns={["Regime", "Mach range", "Behaviour"]}
              monoColumns={[1]}
              rows={[
                ["Subsonic", "M < 1", "Pressure disturbances travel upstream; flow accelerates in a converging duct."],
                ["Sonic", "M = 1", "Flow velocity equals the local speed of sound; occurs at the throat in choked operation."],
                ["Supersonic", "M > 1", "Disturbances cannot travel upstream; flow accelerates in a diverging duct."],
              ]}
            />
          </div>
        </Section>

        <Section
          id="choked"
          eyebrow="Section 6"
          title="The choked-flow concept"
          intro={
            <p>
              When the pressure ratio across a nozzle is large enough, the flow at the throat reaches Mach 1. The nozzle is
              then said to be <strong className="text-white">choked</strong>.
            </p>
          }
        >
          <BulletList
            items={[
              "Once choked, the mass flow rate through the throat cannot increase by lowering downstream pressure further, because information about downstream conditions cannot travel upstream through sonic flow.",
              "The mass flow is then set by upstream (chamber) conditions and the throat area. This coupling between chamber and throat is why throat geometry is so central to motor behaviour.",
              "Choking is a general phenomenon of compressible flow, also seen in gas valves, orifices and jet engines.",
            ]}
          />
        </Section>

        <Section id="trends" eyebrow="Section 7" title="Pressure and velocity relationships">
          <DataTable
            caption="Qualitative trends in ideal, isentropic flow at design conditions"
            columns={["Region", "Mach number", "Velocity", "Static pressure", "Static temperature"]}
            rows={[
              ["Chamber", "Very low", "Low", "Highest", "Highest"],
              ["Converging section", "Rising toward 1", "Increasing", "Decreasing", "Decreasing"],
              ["Throat", "1", "Equal to local speed of sound", "Decreasing", "Decreasing"],
              ["Diverging section", "Above 1, rising", "Increasing", "Decreasing", "Decreasing"],
              ["Exit plane", "Highest", "Highest", "Lowest in nozzle", "Lowest in nozzle"],
            ]}
          />
          <p className="mt-5 text-sm leading-relaxed text-muted">
            The underlying principle is energy conservation: in an adiabatic nozzle the total (stagnation) enthalpy is
            constant, so as velocity rises the static enthalpy — and therefore temperature — must fall.
          </p>
        </Section>

        <Section
          id="expansion"
          eyebrow="Section 8"
          title="Nozzle expansion concepts"
          intro={
            <p>
              Engineers compare the pressure of the gas at the exit plane with the surrounding (ambient) pressure. Three
              qualitative conditions are described in the literature.
            </p>
          }
        >
          <div className="grid gap-4 md:grid-cols-3">
            <Card icon={<ArrowRight className="h-5 w-5" />} title="Ideally expanded">
              <p>Exit pressure equals ambient pressure. Considered the reference condition in idealised theory.</p>
            </Card>
            <Card icon={<Wind className="h-5 w-5" />} title="Under-expanded">
              <p>Exit pressure is above ambient. The gas continues to expand outside the nozzle, forming expansion waves.</p>
            </Card>
            <Card icon={<Gauge className="h-5 w-5" />} title="Over-expanded">
              <p>
                Exit pressure is below ambient. Shock waves form in the plume or, in severe cases, inside the nozzle.
              </p>
            </Card>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Because ambient pressure changes with altitude, a fixed nozzle can only match ideal conditions at one operating
            point. This trade-off is a recurring theme in aerospace engineering. It is discussed here only as a concept.
          </p>
        </Section>

        <Section id="ideal-real" eyebrow="Section 9" title="Ideal versus real nozzle performance">
          <DataTable
            caption="Ideal assumptions and real-world departures"
            columns={["Ideal assumption", "Real behaviour"]}
            rows={[
              ["One-dimensional, uniform flow", "Flow leaves with a divergence angle; velocity is not perfectly axial."],
              ["Inviscid flow", "Viscous boundary layers form on walls, causing friction losses."],
              ["Adiabatic walls", "Large heat transfer from gas to wall."],
              ["Ideal gas, constant γ", "Composition and γ vary; condensed particles lag behind the gas."],
              ["Steady state", "Start-up and tail-off transients."],
              ["Fixed geometry", "Throat erosion and deposits change geometry during operation."],
            ]}
          />
          <p className="mt-5 text-sm leading-relaxed text-muted">
            In professional practice, empirical correction factors, computational fluid dynamics and instrumented testing in
            certified facilities are used to bridge this gap. Theory alone never guarantees real-world performance.
          </p>
        </Section>

        <Section
          id="separation"
          eyebrow="Section 10"
          title="Flow separation — a theoretical phenomenon"
          intro={
            <p>
              In strongly over-expanded conditions, the adverse pressure gradient near the nozzle wall can cause the
              boundary layer to detach from the wall. This is known as flow separation.
            </p>
          }
        >
          <BulletList
            items={[
              "Separation is associated with shock waves interacting with the boundary layer inside the diverging section.",
              "It can produce unsteady, asymmetric side loads on the nozzle — a significant concern for large rocket engines tested at sea level.",
              "It is studied with theory, cold-gas experiments, flow visualisation and CFD. It is described here only as a phenomenon in the scientific literature.",
            ]}
          />
        </Section>

        <Section id="heat" eyebrow="Section 11" title="Heat transfer and material considerations">
          <div className="grid gap-4 md:grid-cols-3">
            <Card icon={<Flame className="h-5 w-5" />} title="Heat flux">
              <p>
                Heat transfer from gas to wall is greatest near the throat, where gas density and velocity combine to give
                the highest convective heat transfer.
              </p>
            </Card>
            <Card icon={<Thermometer className="h-5 w-5" />} title="Thermal stress">
              <p>Rapid, uneven heating produces temperature gradients that can crack brittle materials.</p>
            </Card>
            <Card icon={<Gauge className="h-5 w-5" />} title="Erosion">
              <p>Hot gas and solid particles can erode the throat, changing its geometry and therefore motor behaviour.</p>
            </Card>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Professional nozzles use materials such as graphite, refractory metals, ceramics and ablative composites, chosen
            through detailed thermal and structural analysis. Material selection is a qualified engineering decision, not a
            matter for improvisation.
          </p>
        </Section>

        <Section id="references" eyebrow="Sources" title="References">
          <ReferenceList
            items={[
              references.nasaNozzle,
              references.nasaIsentropic,
              references.nasaMach,
              references.nasaChoked,
              references.anderson,
              references.sutton,
              references.hillPeterson,
              references.mitPropulsion,
            ]}
          />
        </Section>
      </ArticleLayout>
    </>
  );
}
