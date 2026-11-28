# Fundamental Physics

> Part of the [Calculations](README.md) documentation. Content type: **theory**. Relationships are presented for understanding only.

## 1. Newton's laws of motion

| Law | Statement | Relationship |
| --- | --- | --- |
| First | A body remains at rest or in uniform motion unless acted on by a net force. | `ΣF = 0 ⇒ V = constant` |
| Second | The net force equals the rate of change of momentum. | `ΣF = d(mV)/dt` (`= m a` for constant mass) |
| Third | For every action there is an equal and opposite reaction. | `F₁₂ = −F₂₁` |

For a rocket, mass changes as propellant is expelled, so the momentum form of the second law (applied to a carefully defined control volume) is the appropriate one.

## 2. Conservation of momentum

In an isolated system, total momentum is constant. When a rocket expels exhaust gas rearward, the exhaust gains rearward momentum and the vehicle gains an equal amount of forward momentum. This is the essence of reaction propulsion and does not require the exhaust to "push against" air — which is why rockets work in vacuum.

Conceptually, the force on a rocket arises from two contributions identified in textbooks: the rate at which momentum leaves with the exhaust, and any difference between exhaust-plane pressure and ambient pressure acting over the exit area. This project discusses these contributions qualitatively and makes no numerical evaluation for any motor.

## 3. Energy

| Form | Relationship | Note |
| --- | --- | --- |
| Kinetic energy | `E_k = ½ m V²` | Energy of motion |
| Work | `W = ∫ F · ds` | Energy transferred by a force |
| Power | `P = dE/dt` | Rate of energy transfer |

## 4. Thermodynamics

- **Zeroth law** — defines temperature and thermal equilibrium.
- **First law** — `ΔU = Q − W`; energy is conserved.
- **Second law** — entropy of an isolated system does not decrease; real processes have losses.
- **Ideal gas law** — `p = ρ R T`.
- **Enthalpy** — `h = u + p/ρ`; the natural energy variable for flowing fluids.

## 5. Fluid mechanics

- **Continuity:** `ρ A V = constant` for steady one-dimensional flow.
- **Momentum:** forces on a fluid equal the rate of change of its momentum (control-volume form of Newton's second law).
- **Energy:** `h + V²/2 = constant` for adiabatic flow without work.
- **Compressibility:** characterised by the Mach number, `M = V/a`. See [compressible-flow.md](../Nozzle-Design/compressible-flow.md).

## 6. Pressure and stress (conceptual)

Pressure is force per unit area, `p = F/A`. Internal pressure in a closed cylindrical vessel produces circumferential (hoop) and longitudinal stresses in its wall; this is why pressure vessels must be designed, manufactured and certified by qualified engineers to recognised codes. No vessel analysis is provided in this repository.

## References

- NASA Glenn Research Center, *Newton's Laws of Motion* — <https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/>
- NASA Glenn Research Center, *Rocket Thrust Equation* — <https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/rocket-thrust-equation/>
- Y. A. Çengel and M. A. Boles, *Thermodynamics: An Engineering Approach*, McGraw-Hill.
- F. M. White, *Fluid Mechanics*, McGraw-Hill.
