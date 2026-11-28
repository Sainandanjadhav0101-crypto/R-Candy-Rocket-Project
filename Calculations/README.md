# Engineering Calculations

> Part of the [R-Candy Rocket Project](../README.md) documentation. Content type: **theory** and **method**.

> **No motor performance calculations.** This folder documents general physics, dimensional analysis and measurement uncertainty. It deliberately does not calculate, derive or predict motor sizing, chamber pressure, propellant performance, thrust, mass flow, impulse, burn time, delta-v, altitude, range or trajectory for the project motor or any other motor.

> **Theory is not a guarantee.** Theoretical equations do not guarantee real-world performance. Actual aerospace experiments require qualified supervision, certified equipment, approved test facilities and safety procedures.

## Contents

| Document | Topic |
| --- | --- |
| [fundamental-physics.md](fundamental-physics.md) | Newton's laws, momentum, energy, thermodynamics, fluid mechanics |
| [dimensional-analysis.md](dimensional-analysis.md) | SI units, unit conversion, dimensional homogeneity, dimensionless groups |
| [measurement-uncertainty.md](measurement-uncertainty.md) | GUM framework, Type A/B uncertainty, propagation, experimental error, instrumentation planning |

## Parameter table

| Parameter | Symbol | Unit | Description |
| --- | --- | --- | --- |
| Length | `L` | m | Linear dimension |
| Diameter | `D` | m | Diameter of a circular section |
| Area | `A` | m² | Cross-sectional or surface area |
| Volume | `V̄` | m³ | Space occupied |
| Mass | `m` | kg | Quantity of matter |
| Density | `ρ` | kg·m⁻³ | Mass per unit volume |
| Velocity | `V` | m·s⁻¹ | Rate of change of position |
| Acceleration | `a` | m·s⁻² | Rate of change of velocity |
| Force | `F` | N | Interaction changing momentum |
| Pressure | `p` | Pa | Normal force per unit area |
| Temperature | `T` | K | Absolute temperature |
| Energy / work | `E`, `W` | J | Capacity to do work |
| Power | `P` | W | Rate of energy transfer |
| Momentum | `p⃗` | kg·m·s⁻¹ | Mass × velocity |
| Ratio of specific heats | `γ` | — | `c_p / c_v` |
| Mach number | `M` | — | Velocity / speed of sound |
| Standard uncertainty | `u(x)` | unit of `x` | Standard deviation characterising doubt about a value |

## Scientific concepts

| Scientific Concept | Fundamental Relationship | Purpose |
| --- | --- | --- |
| Newton's second law | `ΣF = d(mV)/dt` | Relates force to rate of change of momentum |
| Newton's third law | `F₁₂ = −F₂₁` | Basis of reaction propulsion |
| Conservation of momentum | `Σ mV = constant` (isolated) | Explains rocket propulsion qualitatively |
| Density | `ρ = m / V̄` | Links mass and geometry |
| Pressure | `p = F / A` | Force distribution over area |
| Ideal gas law | `p = ρ R T` | State of an ideal gas |
| First law of thermodynamics | `ΔU = Q − W` | Energy conservation |
| Steady-flow energy equation | `h + V²/2 = constant` | Gas accelerates as enthalpy falls |
| Continuity | `ρ A V = constant` | Mass conservation in duct flow |
| Mach number | `M = V / a`, `a = √(γRT)` | Flow regime classification |

## Assumptions and limitations

- Ideal conditions are assumed unless stated (ideal gas; steady, one-dimensional, adiabatic flow).
- Literature property values are nominal.
- No calculation in this repository constitutes engineering approval.
