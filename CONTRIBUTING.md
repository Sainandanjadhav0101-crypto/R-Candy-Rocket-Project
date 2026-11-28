# Contributing to the R-Candy Rocket Project

Thank you for helping improve this educational research portfolio. Contributions that improve accuracy, clarity, accessibility, references and safety are welcome.

## Content-safety rules (mandatory)

Pull requests **will be rejected** if they add any of the following:

- propellant formulations, ingredient preparation, processing temperatures, mixing, casting or curing methods;
- motor or nozzle sizing, geometry optimisation or performance-enhancement guidance;
- motor assembly, ignition, firing or test procedures;
- performance predictions (thrust, chamber pressure, mass flow, impulse, burn time, delta-v, altitude, range, trajectory) for any specific motor;
- fabricated, estimated or unverified experimental results, photographs or approvals;
- generated or stock images presented as photographs of the prototype.

If you find such content already in the repository, please report it as described in [SECURITY.md](SECURITY.md).

## Honesty rules

- Mark every statement as **record**, **theory** or **proposal** where it is not obvious.
- Do not change a methodology status to *Completed* without evidence committed to the repository.
- Add a reference for every non-trivial technical claim. Prefer NASA, university course material, standards bodies and established textbooks.
- Use SI units, and state assumptions and limitations.

## How to contribute

1. Fork the repository and create a branch: `git checkout -b docs/improve-nozzle-explanation`.
2. Make focused changes.
3. Run the checks:

   ```bash
   npm run check:docs   # Markdown links and image paths
   npm run build        # website production build
   ```

4. Open a pull request describing what changed and why, with references.

## Adding photographs

Follow [Images/README.md](Images/README.md). Only add original photographs you have the right to publish, with accurate captions, descriptive alt text and `"kind": "photograph"` in `Images/gallery/gallery.json`. Do not include people without their consent.

## Style

- Write in clear, precise, professional English.
- Keep Markdown headings hierarchical (one `#` per file).
- Website code: TypeScript, functional React components, Tailwind CSS utility classes, accessible markup.

By contributing you agree that your contributions are licensed under the terms in [LICENSE](LICENSE) and that you will follow the [Code of Conduct](CODE_OF_CONDUCT.md).
