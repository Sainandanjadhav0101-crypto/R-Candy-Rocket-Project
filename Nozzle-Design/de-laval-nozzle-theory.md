# De Laval Nozzle Theory

> Part of the [Nozzle Design](README.md) documentation. Content type: **theory**.

## 1. What is a rocket nozzle?

A rocket nozzle is a shaped duct at the aft end of a motor that converts the enthalpy of hot combustion gas into kinetic energy of a directed exhaust jet. By conservation of momentum, the momentum carried away by the exhaust corresponds to an equal and opposite force on the vehicle (Newton's third law). Pressure acting on the internal surfaces of the chamber and nozzle is the physical mechanism through which that force is transmitted to the structure.

## 2. What is a De Laval nozzle?

The converging–diverging nozzle is named after **Gustaf de Laval** (1845–1913), who used it to accelerate steam to supersonic speed in impulse turbines. It is the standard geometry for rocket nozzles because it is the simplest duct shape that can accelerate a gas continuously from subsonic to supersonic speed.

## 3. The three regions

### 3.1 Converging section

The cross-sectional area decreases in the flow direction. For subsonic flow, decreasing area increases velocity; pressure, temperature and density fall.

### 3.2 Throat

The minimum area. In normal (choked) operation the flow reaches **Mach 1** at, or very near, the throat. The throat limits the mass flow rate through the nozzle — see [compressible-flow.md](compressible-flow.md#5-choked-flow).

### 3.3 Diverging section

The area increases. For supersonic flow, increasing area further increases velocity, and pressure and temperature continue to fall. This is the region in which most of the conversion of thermal to kinetic energy takes place.

## 4. Pressure and velocity relationships

In ideal, adiabatic flow the stagnation (total) enthalpy is constant: `h₀ = h + V²/2`. As velocity increases, static enthalpy — and for an ideal gas, static temperature — decreases. For isentropic flow, static pressure falls with temperature. The result is the familiar qualitative picture: pressure and temperature decrease monotonically from chamber to exit while velocity and Mach number increase.

## 5. Nozzle expansion concepts

The pressure of the gas at the exit plane, `p_e`, is compared with ambient pressure, `p_a`:

| Condition | Relationship | Qualitative behaviour |
| --- | --- | --- |
| Ideally expanded | `p_e = p_a` | Reference condition of ideal theory |
| Under-expanded | `p_e > p_a` | Further expansion outside the nozzle through expansion waves |
| Over-expanded | `p_e < p_a` | Shock waves in the plume; in severe cases, inside the nozzle |

Because ambient pressure falls with altitude, a fixed-geometry nozzle can match ideal expansion at only one operating condition. The trade-offs involved are a classic topic in aerospace engineering and are discussed here only conceptually.

## 6. Ideal versus real nozzle performance

| Ideal assumption | Real effect |
| --- | --- |
| One-dimensional, uniform, axial flow | Divergence of the exit flow; non-uniform profiles |
| Inviscid | Boundary-layer friction |
| Adiabatic walls | Heat transfer to walls |
| Ideal gas with constant `γ` | Variable composition; condensed particles lag the gas (two-phase losses) |
| Steady flow | Start-up and shut-down transients |
| Fixed geometry | Throat erosion or deposits change the geometry |

Engineers bridge the gap with empirical correction factors, computational fluid dynamics and instrumented testing in certified facilities. **Theoretical equations do not guarantee real-world performance.**

## 7. Flow separation (theoretical phenomenon)

In strongly over-expanded flow, the adverse pressure gradient near the wall can cause the boundary layer to separate. Separation is associated with shock–boundary-layer interaction and can produce unsteady, asymmetric side loads — a recognised issue for large engines tested at sea level. It is studied using theory, cold-gas experiments, flow visualisation and CFD.

## 8. Heat transfer and materials

- **Heat flux** from gas to wall is highest near the throat.
- **Thermal stress** results from steep temperature gradients and can crack brittle materials.
- **Erosion** by hot gas and particles changes throat geometry over time.
- **Materials** used professionally include graphite, refractory metals, ceramics and ablative composites, selected through qualified thermal and structural analysis.

## 9. Scope

No dimensions, area ratios, contour definitions or performance figures are provided in this repository, and none should be inferred from the conceptual diagram.

## References

- J. D. Anderson, *Modern Compressible Flow*, 3rd ed., McGraw-Hill, 2003.
- G. P. Sutton and O. Biblarz, *Rocket Propulsion Elements*, 9th ed., Wiley, 2017.
- P. G. Hill and C. R. Peterson, *Mechanics and Thermodynamics of Propulsion*, 2nd ed., Addison-Wesley, 1992.
- NASA Glenn Research Center, *Nozzle Design* — <https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/nozzle-design/>
