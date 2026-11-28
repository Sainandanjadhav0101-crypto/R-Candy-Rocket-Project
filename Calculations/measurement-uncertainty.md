# Measurement Uncertainty and Experimental Error

> Part of the [Calculations](README.md) documentation. Content type: **method**. The instrumentation section is a **proposal** for future, supervised work.

## 1. Why uncertainty matters

A measured value without an uncertainty cannot be compared with theory, with another measurement or with a requirement. The international framework is the JCGM *Guide to the Expression of Uncertainty in Measurement* (GUM).

## 2. Terminology

| Term | Meaning |
| --- | --- |
| Measurand | The quantity intended to be measured |
| Error | Difference between a measured value and the (unknowable) true value |
| Uncertainty | Parameter characterising the dispersion of values reasonably attributable to the measurand |
| Standard uncertainty, `u` | Uncertainty expressed as a standard deviation |
| Combined standard uncertainty, `u_c` | Uncertainty of a result computed from several inputs |
| Expanded uncertainty, `U` | `U = k · u_c`; with `k = 2`, ≈ 95 % coverage for a normal distribution |
| Accuracy | Closeness to the true value (qualitative) |
| Precision | Closeness of repeated measurements to each other |
| Traceability | Unbroken chain of calibrations to national or international standards |

## 3. Evaluating standard uncertainty

**Type A** (statistical): from *n* repeated readings with standard deviation `s`,

```text
u = s / √n
```

**Type B** (other information): calibration certificates, specifications, resolution. For a digital resolution `δ` (rectangular distribution),

```text
u = δ / (2√3)
```

## 4. Propagation of uncertainty

For a result `y = f(x₁, x₂, …)` with uncorrelated inputs,

```text
u_c(y) = √( Σ (∂f/∂xᵢ)² · u²(xᵢ) )
```

For products and quotients, relative uncertainties add in quadrature:

```text
u_c(y)/|y| = √( Σ (u(xᵢ)/xᵢ)² )
```

## 5. Worked example (hypothetical, non-hazardous)

Density of an aluminium calibration block, `ρ = m / (L·W·H)`. **Teaching values, not project data.**

| Input | Value | `u` | Relative `u` |
| --- | --- | --- | --- |
| `m` | 81.00 g | 0.05 g | 6.2 × 10⁻⁴ |
| `L` | 50.00 mm | 0.02 mm | 4.0 × 10⁻⁴ |
| `W` | 30.00 mm | 0.02 mm | 6.7 × 10⁻⁴ |
| `H` | 20.00 mm | 0.02 mm | 1.0 × 10⁻³ |

```text
ρ      = 0.081 00 kg / (3.000 × 10⁻⁵ m³) = 2700 kg·m⁻³
u_c/ρ  = √(6.2² + 4.0² + 6.7² + 10.0²) × 10⁻⁴ ≈ 1.4 × 10⁻³
u_c    ≈ 3.8 kg·m⁻³
Result : ρ = (2700 ± 8) kg·m⁻³   (U, k = 2)
```

The height measurement dominates the budget, so improving it would improve the result most.

## 6. Experimental error

| Type | Description | Mitigation |
| --- | --- | --- |
| Random | Unpredictable scatter | Repeat measurements; statistics |
| Systematic | Consistent bias | Calibration; independent methods |
| Resolution | Instrument increment | Adequate instruments; Type B term |
| Environmental | Temperature, vibration, noise | Control and record conditions |
| Human / procedural | Misreading, transcription | Written procedures; double entry; review |

## 7. Instrumentation planning (proposal)

For any future measurement — carried out only in an approved facility under qualified supervision — the plan should specify:

1. **Measurand and purpose** — what is measured and why.
2. **Instrument selection** — range, resolution, response time, calibration status.
3. **Calibration** — traceable calibration before and after measurement.
4. **Data acquisition** — sampling rate adequate for the signal (Nyquist criterion), anti-aliasing, time synchronisation.
5. **Uncertainty budget** — prepared *before* the measurement.
6. **Data recording** — using [Results/data-template.csv](../Results/data-template.csv), including conditions and supervisor verification.
7. **Review** — independent check of data and analysis.

## 8. Reporting rules

- Report results as `value ± U (k = …) unit`.
- Round the uncertainty to one or two significant figures and the value to the same decimal place.
- State the coverage factor and the method of evaluation.

## References

- JCGM 100:2008 (GUM) — <https://www.bipm.org/en/committees/jc/jcgm/publications>
- J. R. Taylor, *An Introduction to Error Analysis*, 2nd ed., University Science Books, 1997.
