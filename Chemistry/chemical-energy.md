# Chemical Energy and Reaction Thermodynamics

> Part of the [Chemistry](README.md) documentation. Content type: **theory**.

## 1. Energy conversion chain

A rocket motor converts energy in three conceptual stages:

| Stage | Form of energy | Process |
| --- | --- | --- |
| 1 | Chemical potential energy | Stored in molecular bonds of oxidizer and fuel |
| 2 | Thermal (and pressure) energy | Released by combustion as hot, high-pressure gas |
| 3 | Directed kinetic energy | Produced by expansion through the nozzle |

## 2. Key thermodynamic concepts

| Concept | Definition | Relevance |
| --- | --- | --- |
| Internal energy, `U` | Microscopic energy of a system | Changes with heat and work (first law) |
| Enthalpy, `H = U + pV` | Energy measure for flowing systems | Natural variable for chamber and nozzle analysis |
| Standard enthalpy of formation, `ΔH_f°` | Enthalpy change forming a compound from elements in standard states | Tabulated data for reaction energy estimates |
| Reaction enthalpy, `ΔH_r` | `Σ ΔH_f°(products) − Σ ΔH_f°(reactants)` (Hess's law) | Negative for exothermic reactions |
| Adiabatic flame temperature | Product temperature with no heat loss | Idealised upper bound |
| Chemical equilibrium | Forward and reverse rates balance | High temperatures cause dissociation |
| Ratio of specific heats, `γ = c_p / c_v` | Property of the product gas | Governs nozzle expansion |
| Molar mass of products | Mean molecular mass of exhaust | Affects gas properties and expansion |

## 3. First law applied to a steady-flow device

For a steady, adiabatic flow with no shaft work, the steady-flow energy equation reduces to

```text
h + V²/2 = constant
```

where `h` is specific enthalpy and `V` velocity. In a nozzle, therefore, any increase in kinetic energy is accompanied by an equal decrease in static enthalpy (and, for an ideal gas, in temperature).

## 4. Second law and losses

The second law requires that entropy of an isolated system does not decrease. Every real process — friction, heat transfer across finite temperature differences, mixing, shocks — generates entropy and reduces the fraction of chemical energy that can become directed kinetic energy.

## 5. Limitations of ideal theoretical models

| Ideal assumption | Real departure |
| --- | --- |
| Pure, uniform reactants | Moisture, impurities, non-uniform mixing |
| Complete or equilibrium combustion | Incomplete combustion, kinetic limits |
| Ideal gas | Condensed particles, real-gas effects |
| Adiabatic chamber | Heat loss to walls |
| Steady state | Ignition transients and tail-off |
| Frozen or equilibrium composition in nozzle | Composition changes during expansion at finite rates |

Ideal values are reference points, not predictions. Professional analysis uses validated thermochemical databases, equilibrium codes and, ultimately, controlled testing.

## 6. Scope note

This project discusses these concepts qualitatively. It does not calculate reaction enthalpy, flame temperature, product composition or performance parameters for the recorded propellant.

## References

- Y. A. Çengel and M. A. Boles, *Thermodynamics: An Engineering Approach*, McGraw-Hill.
- S. R. Turns, *An Introduction to Combustion*, 3rd ed., McGraw-Hill, 2012.
- NASA Glenn Research Center, *First Law of Thermodynamics* — <https://www.grc.nasa.gov/www/k-12/airplane/thermo1.html>
