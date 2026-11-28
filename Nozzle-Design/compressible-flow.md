# Compressible Flow

> Part of the [Nozzle Design](README.md) documentation. Content type: **theory**.

## 1. When is a flow compressible?

A flow is treated as **compressible** when changes in density are significant. As a common rule of thumb, density changes become important above about Mach 0.3. Nozzle flows, which pass through Mach 1, are strongly compressible.

## 2. Speed of sound

For an ideal gas the speed of sound is

```text
a = √(γ R T)
```

| Symbol | Quantity | SI unit |
| --- | --- | --- |
| `a` | Speed of sound | m·s⁻¹ |
| `γ` | Ratio of specific heats, `c_p / c_v` | — |
| `R` | Specific gas constant | J·kg⁻¹·K⁻¹ |
| `T` | Absolute static temperature | K |

## 3. Mach number

```text
M = V / a
```

| Regime | Range | Key behaviour |
| --- | --- | --- |
| Incompressible (approx.) | M < 0.3 | Density nearly constant |
| Subsonic | M < 1 | Disturbances propagate upstream |
| Sonic | M = 1 | Velocity equals local speed of sound |
| Supersonic | M > 1 | Disturbances cannot propagate upstream; shocks possible |

## 4. Continuity and the area–velocity relation

For steady, one-dimensional flow, mass conservation gives `ρ A V = constant`. Combining this with the momentum equation for isentropic flow gives the **area–velocity relation**:

```text
dA / A = (M² − 1) · dV / V
```

Interpretation:

- **M < 1:** `(M² − 1) < 0`, so velocity increases when area decreases → converging section accelerates subsonic flow.
- **M > 1:** `(M² − 1) > 0`, so velocity increases when area increases → diverging section accelerates supersonic flow.
- **M = 1:** `dA = 0` → sonic conditions can occur only at a minimum area, the **throat**.

This single relation explains why a nozzle must converge and then diverge to accelerate gas through the speed of sound.

## 5. Choked flow

When the ratio of upstream to downstream pressure is large enough, the flow at the throat reaches Mach 1 and the nozzle is **choked**. Then:

- the mass flow rate depends on upstream stagnation conditions and the throat area;
- further reduction of downstream pressure does not increase the mass flow, because pressure information cannot travel upstream through the sonic throat;
- the downstream (diverging) flow can become supersonic.

Choking also occurs in valves, orifices and gas pipelines and is a general compressible-flow phenomenon.

## 6. Isentropic trends

For ideal, isentropic flow, stagnation properties (`T₀`, `p₀`) are constant along the nozzle, while static properties change with Mach number:

| Property | Trend as M increases |
| --- | --- |
| Static temperature `T` | Decreases |
| Static pressure `p` | Decreases |
| Density `ρ` | Decreases |
| Velocity `V` | Increases |
| Local speed of sound `a` | Decreases |

The exact isentropic relations are tabulated in standard texts and the NASA Glenn resources below. They are not applied to any specific hardware in this repository.

## 7. Shocks (qualitative)

A **normal shock** is a very thin region across which supersonic flow becomes subsonic, with abrupt increases in pressure, temperature and density and a loss of stagnation pressure (an entropy increase). Shocks may appear in over-expanded nozzle flows and in exhaust plumes.

## References

- NASA Glenn Research Center, *Mach Number* — <https://www.grc.nasa.gov/www/k-12/airplane/mach.html>
- NASA Glenn Research Center, *Isentropic Flow Equations* — <https://www.grc.nasa.gov/www/k-12/airplane/isentrop.html>
- NASA Glenn Research Center, *Mass Flow Choking* — <https://www.grc.nasa.gov/www/k-12/airplane/mflchk.html>
- J. D. Anderson, *Modern Compressible Flow*, 3rd ed., McGraw-Hill, 2003.
- F. M. White, *Fluid Mechanics*, McGraw-Hill.
