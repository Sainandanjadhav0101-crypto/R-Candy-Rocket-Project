# Nozzle Design

> Part of the [R-Candy Rocket Project](../README.md) documentation. Content type: **theory**.

> **Scope.** These documents explain nozzle theory conceptually. They do not provide nozzle sizing, geometry optimisation or performance calculations, and the diagram is not a manufacturing drawing.

![Conceptual De Laval nozzle](nozzle-diagram.svg)

*Figure — Conceptual De Laval nozzle with flow direction, Mach regimes and qualitative property trends (ideal, isentropic flow at design conditions). Not to scale.*

## Contents

| Document | Topic |
| --- | --- |
| [de-laval-nozzle-theory.md](de-laval-nozzle-theory.md) | What a rocket nozzle is; converging section, throat, diverging section; expansion; ideal vs real; flow separation; heat transfer and materials |
| [compressible-flow.md](compressible-flow.md) | Compressibility, Mach number, speed of sound, area–velocity relation, choked flow, isentropic trends |
| [nozzle-diagram.svg](nozzle-diagram.svg) | Original vector diagram (CC BY 4.0) |

## Summary

A rocket nozzle converts the thermal and pressure energy of hot gas into high-velocity directed flow. The **De Laval** (converging–diverging) nozzle accelerates gas from subsonic speed in the chamber, through sonic speed (Mach 1) at the throat, to supersonic speed in the diverging section. Along the way, static pressure and temperature fall while velocity rises.

| Region | Mach number | Area trend | Velocity | Pressure |
| --- | --- | --- | --- | --- |
| Converging | M < 1 | Decreasing | Increasing | Decreasing |
| Throat | M = 1 | Minimum | Sonic | Decreasing |
| Diverging | M > 1 | Increasing | Increasing | Decreasing |

## References

- NASA Glenn Research Center, *Nozzle Design* — <https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/nozzle-design/>
- NASA Glenn Research Center, *Isentropic Flow Equations* — <https://www.grc.nasa.gov/www/k-12/airplane/isentrop.html>
- J. D. Anderson, *Modern Compressible Flow*, 3rd ed., McGraw-Hill, 2003.
- G. P. Sutton and O. Biblarz, *Rocket Propulsion Elements*, 9th ed., Wiley, 2017.
