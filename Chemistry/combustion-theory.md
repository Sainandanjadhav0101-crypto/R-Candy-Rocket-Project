# Combustion Theory

> Part of the [Chemistry](README.md) documentation. Content type: **theory**.

## 1. Definition

**Combustion** is a rapid, self-sustaining, exothermic oxidation–reduction (redox) reaction between a fuel and an oxidizer. "Self-sustaining" means that heat released by the reaction raises neighbouring reactants above the conditions needed for them to react, so the reaction propagates.

## 2. Oxidizers and fuels

| Term | Definition | Example in project records |
| --- | --- | --- |
| Oxidizer | Species that accepts electrons, often by supplying oxygen | Potassium nitrate, KNO₃ |
| Fuel | Species that donates electrons; typically carbon- and hydrogen-rich | Sucrose, C₁₂H₂₂O₁₁ |
| Composite propellant | A solid in which oxidizer and fuel are distinct substances combined in one material | R-Candy (as recorded) |

Air-breathing combustion takes its oxygen from the atmosphere. A rocket propellant carries its own oxidizer, so it can burn in a closed chamber and without atmospheric oxygen. This independence from air is what makes such materials useful for propulsion and also what makes them hazardous: once ignited, they cannot be smothered in the usual way.

## 3. Redox perspective

In a redox reaction, oxidation numbers change. In nitrate–carbohydrate systems, broadly:

- carbon in the fuel is **oxidised** (towards CO and CO₂);
- hydrogen is oxidised (towards H₂O);
- nitrogen in the nitrate ion is **reduced** (towards N₂).

The energy released corresponds to the difference in chemical bond energies between reactants and products.

## 4. Stages of combustion (conceptual)

1. **Initiation** — reactants receive enough energy to overcome the activation energy barrier.
2. **Propagation** — heat transfer from the reacting zone sustains reaction in fresh material.
3. **Product formation** — hot gaseous and condensed products leave the reaction zone.
4. **Termination** — the reaction ends when reactants are consumed or conditions no longer sustain it.

## 5. Surface combustion of solids

Solid propellants burn at their exposed surfaces. The surface regression rate depends on pressure, initial temperature, composition, particle size and physical structure. Propulsion texts model this empirically. This project does **not** characterise or estimate burn behaviour for any propellant.

## 6. Combustion products (qualitative)

| Class | Examples | Notes |
| --- | --- | --- |
| Gases | CO₂, CO, H₂O, H₂, N₂ | Expand through the nozzle; CO is toxic |
| Condensed phase | Potassium salts (e.g. K₂CO₃) | Form dense white smoke; cause two-phase flow losses |
| Minor species | Trace NOₓ and others | Relevant to air quality |

Product composition depends on temperature, pressure and mixture and is normally computed with chemical-equilibrium software. It is not estimated here.

## 7. Overall reactions are bookkeeping

A single overall equation summarises mass and element balance but hides hundreds of elementary reactions, intermediate species and kinetic limitations. It should be read as an accounting statement, not as a mechanism.

## 8. Hazards inherent in combustion science

Energetic materials can ignite unexpectedly from heat, friction, impact, sparks or static discharge, and burn with intense heat. Injuries from such incidents are frequently severe. All practical work requires authorisation and qualified supervision — see [Safety/README.md](../Safety/README.md).

## References

- S. R. Turns, *An Introduction to Combustion*, 3rd ed., McGraw-Hill, 2012.
- I. Glassman, R. A. Yetter and N. G. Glumac, *Combustion*, 5th ed., Academic Press, 2014.
- G. P. Sutton and O. Biblarz, *Rocket Propulsion Elements*, 9th ed., Wiley, 2017.
