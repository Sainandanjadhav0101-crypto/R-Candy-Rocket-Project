import type { Metadata } from "next";
import { Box, Gauge, Layers, Move, Ruler, Scale, Sigma, Zap } from "lucide-react";
import {
  ArticleLayout,
  BulletList,
  Callout,
  Card,
  DataTable,
  Equation,
  PageHeader,
  ReferenceList,
  Section,
  type TocItem,
} from "@/components/ui";
import { references } from "@/data/references";

export const metadata: Metadata = {
  title: "Engineering Calculations",
  description:
    "Research-style documentation of the role of dimensional analysis, SI units, density, pressure, area, force, energy, momentum, measurement uncertainty and experimental error in engineering work.",
  alternates: { canonical: "/calculations/" },
};

const toc: TocItem[] = [
  { id: "purpose", label: "Purpose and scope" },
  { id: "roles", label: "Role of each quantity" },
  { id: "parameters", label: "Parameter table" },
  { id: "concepts", label: "Scientific concepts" },
  { id: "si", label: "SI units & conversions" },
  { id: "dimensional", label: "Dimensional analysis" },
  { id: "uncertainty", label: "Measurement uncertainty" },
  { id: "example", label: "Worked metrology example" },
  { id: "error", label: "Experimental error" },
  { id: "assumptions", label: "Assumptions & limitations" },
  { id: "references", label: "References" },
];

const roles = [
  { icon: <Ruler className="h-5 w-5" />, title: "Geometry & dimensional analysis", text: "Lengths, areas and volumes describe a system; dimensional analysis checks that every equation is physically consistent." },
  { icon: <Scale className="h-5 w-5" />, title: "Unit conversions", text: "Converting all inputs into coherent SI units before any calculation prevents the most common — and most dangerous — numerical errors." },
  { icon: <Box className="h-5 w-5" />, title: "Density", text: "Mass per unit volume; links the geometry of a component to its mass and is used to characterise materials." },
  { icon: <Gauge className="h-5 w-5" />, title: "Pressure", text: "Force per unit area; central to fluid mechanics, structural loading of vessels and the behaviour of gases." },
  { icon: <Layers className="h-5 w-5" />, title: "Area", text: "Cross-sectional areas govern how forces are distributed and how fluids flow through ducts." },
  { icon: <Move className="h-5 w-5" />, title: "Force", text: "The cause of acceleration (Newton's second law); measured in newtons." },
  { icon: <Zap className="h-5 w-5" />, title: "Energy", text: "Conserved quantity that changes form: chemical, thermal, kinetic. Tracks what is converted and what is lost." },
  { icon: <Sigma className="h-5 w-5" />, title: "Momentum", text: "Mass times velocity; its conservation explains why ejecting mass in one direction pushes a vehicle in the other." },
];

export default function CalculationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Engineering Calculations"
        title="Engineering Calculations"
        description={
          <p>
            How quantities, units, physical laws and uncertainty are used to reason rigorously about an engineering system —
            documented in a research style, with every assumption and limitation stated.
          </p>
        }
      />
      <ArticleLayout toc={toc}>
        <Section id="purpose" eyebrow="Read first" title="Purpose and scope">
          <div className="space-y-4">
            <Callout variant="safety" title="No motor performance calculations are provided">
              <p>
                This page documents general physics and metrology. It deliberately does not calculate, derive or predict
                motor sizing, chamber pressure, propellant performance, thrust, mass flow, impulse, burn time, delta-v,
                altitude, range or trajectory for the project motor or any other motor.
              </p>
            </Callout>
            <Callout variant="info" title="Theory does not guarantee real-world performance">
              <p>
                Equations describe idealised behaviour under stated assumptions. Real hardware departs from those
                assumptions in ways that can be dangerous. Actual aerospace experiments require qualified supervision,
                certified equipment, approved test facilities and documented safety procedures.
              </p>
            </Callout>
          </div>
        </Section>

        <Section id="roles" eyebrow="Section 1" title="The role of each quantity">
          <div className="grid gap-4 sm:grid-cols-2">
            {roles.map((role) => (
              <Card key={role.title} icon={role.icon} title={role.title}>
                <p>{role.text}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Section id="parameters" eyebrow="Section 2" title="Parameter table" intro={<p>Symbols and SI units used across the project documentation.</p>}>
          <DataTable
            caption="Parameters, symbols and SI units"
            columns={["Parameter", "Symbol", "Unit", "Description"]}
            monoColumns={[1, 2]}
            rows={[
              ["Length", "L", "m", "Linear dimension of a component or distance."],
              ["Diameter", "D", "m", "Diameter of a circular cross-section."],
              ["Area", "A", "m²", "Cross-sectional or surface area."],
              ["Volume", "V̄", "m³", "Space occupied by a body or fluid."],
              ["Mass", "m", "kg", "Quantity of matter; SI base unit."],
              ["Density", "ρ", "kg·m⁻³", "Mass per unit volume, ρ = m / V̄."],
              ["Velocity", "V", "m·s⁻¹", "Rate of change of position."],
              ["Acceleration", "a", "m·s⁻²", "Rate of change of velocity."],
              ["Force", "F", "N = kg·m·s⁻²", "Interaction that changes momentum."],
              ["Pressure", "p", "Pa = N·m⁻²", "Normal force per unit area."],
              ["Temperature", "T", "K", "Absolute thermodynamic temperature."],
              ["Energy / work", "E, W", "J = N·m", "Capacity to do work; conserved."],
              ["Power", "P", "W = J·s⁻¹", "Rate of energy transfer."],
              ["Momentum", "p⃗", "kg·m·s⁻¹", "Mass × velocity; vector quantity."],
              ["Specific gas constant", "R", "J·kg⁻¹·K⁻¹", "Gas constant per unit mass of a particular gas."],
              ["Ratio of specific heats", "γ", "—", "cₚ / cᵥ; dimensionless."],
              ["Mach number", "M", "—", "Velocity / local speed of sound; dimensionless."],
              ["Standard uncertainty", "u(x)", "unit of x", "Standard deviation that characterises the doubt about a measured value."],
            ]}
          />
        </Section>

        <Section id="concepts" eyebrow="Section 3" title="Scientific concepts and fundamental relationships">
          <DataTable
            caption="Fundamental relationships used for understanding (not for motor design)"
            columns={["Scientific Concept", "Fundamental Relationship", "Purpose"]}
            monoColumns={[1]}
            rows={[
              ["Newton's first law", "ΣF = 0 ⇒ V = constant", "Defines inertia and equilibrium."],
              ["Newton's second law", "ΣF = d(mV)/dt", "Relates net force to the rate of change of momentum."],
              ["Newton's third law", "F₁₂ = −F₂₁", "Explains reaction forces — the basis of rocket propulsion."],
              ["Conservation of momentum", "Σ(mV) = constant (isolated system)", "Exhaust momentum one way gives vehicle momentum the other."],
              ["Density", "ρ = m / V̄", "Links geometry and mass; characterises materials."],
              ["Pressure", "p = F / A", "Distributes force over area; basis of fluid statics."],
              ["Ideal gas law", "p = ρ R T", "Relates pressure, density and temperature of an ideal gas."],
              ["First law of thermodynamics", "ΔU = Q − W", "Energy is conserved across heat and work interactions."],
              ["Steady-flow energy equation", "h + V²/2 = constant (adiabatic, no work)", "Explains why gas speeds up as its enthalpy falls in a nozzle."],
              ["Second law of thermodynamics", "ΔS ≥ 0 (isolated system)", "Explains why every real process has losses."],
              ["Continuity (mass conservation)", "ρ A V = constant", "Mass flow is conserved along a steady duct flow."],
              ["Speed of sound and Mach number", "a = √(γRT), M = V / a", "Classifies compressible flow regimes."],
              ["Kinetic energy", "Eₖ = ½ m V²", "Energy associated with motion."],
            ]}
          />
        </Section>

        <Section id="si" eyebrow="Section 4" title="SI units and unit conversions">
          <p className="text-sm leading-relaxed text-muted">
            All project documentation uses the International System of Units (SI) as defined in the BIPM SI Brochure.
            Non-SI values from records (for example millimetres, grams or bar) are converted to coherent SI units before any
            physical reasoning and the original value is retained for traceability.
          </p>
          <div className="mt-6">
            <DataTable
              caption="Common conversions used in documentation"
              columns={["Quantity", "From", "To SI", "Factor"]}
              monoColumns={[3]}
              rows={[
                ["Length", "1 mm", "m", "1 × 10⁻³"],
                ["Area", "1 mm²", "m²", "1 × 10⁻⁶"],
                ["Mass", "1 g", "kg", "1 × 10⁻³"],
                ["Pressure", "1 bar", "Pa", "1 × 10⁵"],
                ["Pressure", "1 psi", "Pa", "≈ 6.894 76 × 10³"],
                ["Temperature", "θ °C", "K", "T = θ + 273.15"],
                ["Force", "1 kgf", "N", "9.806 65 (exact, by definition)"],
              ]}
            />
          </div>
        </Section>

        <Section id="dimensional" eyebrow="Section 5" title="Dimensional analysis">
          <p className="text-sm leading-relaxed text-muted">
            Every term in a valid physical equation has the same dimensions. Checking dimensions using the base quantities
            mass [M], length [L], time [T] and temperature [Θ] catches algebraic and unit errors before they propagate.
          </p>
          <div className="mt-5 space-y-3">
            <Equation label="Force">[F] = [M][L][T]⁻²</Equation>
            <Equation label="Pressure">[p] = [F]/[A] = [M][L]⁻¹[T]⁻²</Equation>
            <Equation label="Energy">[E] = [F][L] = [M][L]²[T]⁻²</Equation>
            <Equation label="Check: p = ρRT">[M][L]⁻³ · [L]²[T]⁻²[Θ]⁻¹ · [Θ] = [M][L]⁻¹[T]⁻² ✓</Equation>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Dimensionless groups such as the Mach number and the ratio of specific heats are especially useful because they
            allow behaviour to be compared across scales without reference to a particular unit system.
          </p>
        </Section>

        <Section
          id="uncertainty"
          eyebrow="Section 6"
          title="Measurement uncertainty"
          intro={
            <p>
              No measurement is exact. Following the JCGM <em>Guide to the Expression of Uncertainty in Measurement</em>
              (GUM), every reported value should carry an estimate of its uncertainty.
            </p>
          }
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Card title="Type A evaluation">
              <p>Uncertainty evaluated statistically from repeated observations, e.g. the standard deviation of the mean.</p>
              <p className="equation">u = s / √n</p>
            </Card>
            <Card title="Type B evaluation">
              <p>
                Uncertainty evaluated from other information: calibration certificates, instrument resolution and
                manufacturer specifications. For a resolution <span className="equation">δ</span> with a rectangular
                distribution:
              </p>
              <p className="equation">u = δ / (2√3)</p>
            </Card>
          </div>
          <div className="mt-5 space-y-3">
            <Equation label="Combined standard uncertainty (uncorrelated inputs)">u_c(y) = √( Σ (∂f/∂xᵢ)² · u²(xᵢ) )</Equation>
            <Equation label="Expanded uncertainty">U = k · u_c(y),  k = 2 ≈ 95 % coverage</Equation>
          </div>
        </Section>

        <Section
          id="example"
          eyebrow="Section 7"
          title="Worked metrology example — density of a calibration block"
          intro={
            <p>
              A generic, non-hazardous example illustrating uncertainty propagation. The numbers are hypothetical teaching
              values for an aluminium calibration block; they are <strong className="text-white">not</strong> project data.
            </p>
          }
        >
          <DataTable
            caption="Hypothetical input measurements"
            columns={["Input", "Value", "Standard uncertainty", "Relative uncertainty"]}
            monoColumns={[1, 2, 3]}
            rows={[
              ["Mass, m", "81.00 g", "0.05 g", "6.2 × 10⁻⁴"],
              ["Length, L", "50.00 mm", "0.02 mm", "4.0 × 10⁻⁴"],
              ["Width, W", "30.00 mm", "0.02 mm", "6.7 × 10⁻⁴"],
              ["Height, H", "20.00 mm", "0.02 mm", "1.0 × 10⁻³"],
            ]}
          />
          <div className="mt-5 space-y-3">
            <Equation label="Model">ρ = m / (L · W · H)</Equation>
            <Equation label="Result">ρ = 0.081 00 kg / 3.000 × 10⁻⁵ m³ = 2700 kg·m⁻³</Equation>
            <Equation label="Relative combined uncertainty">u_c/ρ = √(6.2² + 4.0² + 6.7² + 10.0²) × 10⁻⁴ ≈ 1.4 × 10⁻³</Equation>
            <Equation label="Reported">ρ = (2700 ± 8) kg·m⁻³  (U, k = 2)</Equation>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            The height measurement contributes most to the uncertainty budget, so a better height measurement would improve
            the result most. This kind of reasoning — identifying the dominant source of uncertainty — is the main purpose of
            an uncertainty budget.
          </p>
        </Section>

        <Section id="error" eyebrow="Section 8" title="Experimental error">
          <DataTable
            caption="Classes of experimental error"
            columns={["Type", "Description", "Mitigation"]}
            rows={[
              ["Random error", "Unpredictable scatter between repeated readings.", "Repeat measurements; report mean and standard deviation."],
              ["Systematic error", "Consistent bias, e.g. a mis-zeroed instrument.", "Calibration against traceable standards; independent checks."],
              ["Resolution limit", "Smallest increment an instrument can show.", "Select instruments with adequate resolution; include as Type B uncertainty."],
              ["Environmental influence", "Temperature, humidity, vibration or electrical noise.", "Control and record conditions; shielding and filtering."],
              ["Human / procedural error", "Misreading, transcription mistakes, parallax.", "Written procedures, double entry, peer review of data."],
            ]}
          />
        </Section>

        <Section id="assumptions" eyebrow="Section 9" title="Assumptions and limitations">
          <BulletList
            items={[
              "Relationships above assume idealised conditions (ideal gas, steady, one-dimensional, adiabatic flow) unless stated otherwise.",
              "Material properties from literature are nominal; real samples vary.",
              "Uncertainty estimates are only as good as the information used to construct them.",
              "No calculation in this repository constitutes engineering approval of any hardware.",
              "The project publishes no performance predictions for its motor, and none should be inferred from these relationships.",
            ]}
          />
        </Section>

        <Section id="references" eyebrow="Sources" title="References">
          <ReferenceList
            items={[
              references.siBrochure,
              references.nist811,
              references.gum,
              references.taylor,
              references.nasaNewton,
              references.nasaThermo,
              references.cengel,
              references.white,
            ]}
          />
        </Section>
      </ArticleLayout>
    </>
  );
}
