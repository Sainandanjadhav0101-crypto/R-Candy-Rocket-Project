# Dimensional Analysis and SI Units

> Part of the [Calculations](README.md) documentation. Content type: **method**.

## 1. SI base quantities

| Quantity | Dimension | SI unit | Symbol |
| --- | --- | --- | --- |
| Mass | [M] | kilogram | kg |
| Length | [L] | metre | m |
| Time | [T] | second | s |
| Thermodynamic temperature | [Θ] | kelvin | K |
| Amount of substance | [N] | mole | mol |
| Electric current | [I] | ampere | A |
| Luminous intensity | [J] | candela | cd |

## 2. Derived quantities

| Quantity | Dimensions | SI unit |
| --- | --- | --- |
| Area | [L]² | m² |
| Volume | [L]³ | m³ |
| Density | [M][L]⁻³ | kg·m⁻³ |
| Velocity | [L][T]⁻¹ | m·s⁻¹ |
| Force | [M][L][T]⁻² | N |
| Pressure | [M][L]⁻¹[T]⁻² | Pa |
| Energy | [M][L]²[T]⁻² | J |
| Power | [M][L]²[T]⁻³ | W |
| Momentum | [M][L][T]⁻¹ | kg·m·s⁻¹ |
| Specific gas constant | [L]²[T]⁻²[Θ]⁻¹ | J·kg⁻¹·K⁻¹ |

## 3. Dimensional homogeneity

Every term in a physically valid equation must have the same dimensions. Example — the ideal gas law, `p = ρ R T`:

```text
[ρ][R][T] = [M][L]⁻³ · [L]²[T]⁻²[Θ]⁻¹ · [Θ] = [M][L]⁻¹[T]⁻² = [p]  ✓
```

A dimensional check catches algebraic slips and unit errors before they propagate.

## 4. Unit conversion practice

1. Record the original value and unit exactly as found (traceability).
2. Convert to coherent SI units before any calculation.
3. Keep conversion factors exact where they are defined (e.g. 1 in = 25.4 mm exactly).
4. Round only the final result, consistent with its uncertainty.

| From | To | Factor |
| --- | --- | --- |
| 1 mm | m | 1 × 10⁻³ |
| 1 mm² | m² | 1 × 10⁻⁶ |
| 1 g | kg | 1 × 10⁻³ |
| 1 bar | Pa | 1 × 10⁵ |
| 1 psi | Pa | ≈ 6.894 76 × 10³ |
| 1 kgf | N | 9.806 65 (exact) |
| θ °C | K | T = θ + 273.15 |

## 5. Dimensionless groups

Dimensionless numbers compare competing effects and allow results to be compared across scales:

| Group | Definition | Compares |
| --- | --- | --- |
| Mach number | `M = V / a` | Flow speed to speed of sound |
| Reynolds number | `Re = ρ V L / μ` | Inertial to viscous forces |
| Ratio of specific heats | `γ = c_p / c_v` | Gas thermodynamic property |
| Prandtl number | `Pr = c_p μ / k` | Momentum to thermal diffusivity |

The Buckingham Π theorem formalises how a problem with *n* variables and *k* independent dimensions can be expressed using *n − k* dimensionless groups.

## 6. Writing quantities correctly (SI Brochure / NIST SP 811)

- Leave a space between number and unit: `101 325 Pa`, not `101325Pa`.
- Unit symbols are not pluralised and take no full stop: `5 kg`, not `5 kgs.`
- Use `K` for kelvin (no degree sign).

## References

- BIPM, *The International System of Units (SI Brochure)*, 9th ed. — <https://www.bipm.org/en/publications/si-brochure>
- NIST SP 811 — <https://www.nist.gov/pml/special-publication-811>
