export type Reference = { label: string; href?: string; note?: string };

export const references = {
  nasaRockets: {
    label: "NASA Glenn Research Center — Beginner's Guide to Rockets",
    href: "https://www.grc.nasa.gov/www/k-12/rocket/",
    note: "Educational introduction to rocket principles, thrust and nozzles.",
  },
  nasaNozzle: {
    label: "NASA Glenn Research Center — Nozzle Design (Beginner's Guide to Aeronautics)",
    href: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/nozzle-design/",
  },
  nasaIsentropic: {
    label: "NASA Glenn Research Center — Isentropic Flow",
    href: "https://www.grc.nasa.gov/www/k-12/airplane/isentrop.html",
  },
  nasaMach: {
    label: "NASA Glenn Research Center — Mach Number",
    href: "https://www.grc.nasa.gov/www/k-12/airplane/mach.html",
  },
  nasaChoked: {
    label: "NASA Glenn Research Center — Mass Flow Choking",
    href: "https://www.grc.nasa.gov/www/k-12/airplane/mflchk.html",
  },
  nasaNewton: {
    label: "NASA Glenn Research Center — Newton's Laws of Motion",
    href: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/",
  },
  nasaThermo: {
    label: "NASA Glenn Research Center — First Law of Thermodynamics",
    href: "https://www.grc.nasa.gov/www/k-12/airplane/thermo1.html",
  },
  nasaThrust: {
    label: "NASA Glenn Research Center — Rocket Thrust Equation (Beginner's Guide to Aeronautics)",
    href: "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/rocket-thrust-equation/",
    note: "General educational explanation of how momentum and pressure contribute to thrust.",
  },
  sutton: {
    label: "G. P. Sutton and O. Biblarz, Rocket Propulsion Elements, 9th ed. Hoboken, NJ: Wiley, 2017.",
    note: "Standard university reference text for propulsion fundamentals.",
  },
  hillPeterson: {
    label: "P. G. Hill and C. R. Peterson, Mechanics and Thermodynamics of Propulsion, 2nd ed. Addison-Wesley, 1992.",
  },
  anderson: {
    label: "J. D. Anderson, Modern Compressible Flow: With Historical Perspective, 3rd ed. McGraw-Hill, 2003.",
  },
  cengel: {
    label: "Y. A. Çengel and M. A. Boles, Thermodynamics: An Engineering Approach. McGraw-Hill (current edition).",
  },
  white: {
    label: "F. M. White, Fluid Mechanics. McGraw-Hill (current edition).",
  },
  turns: {
    label: "S. R. Turns, An Introduction to Combustion: Concepts and Applications, 3rd ed. McGraw-Hill, 2012.",
  },
  glassman: {
    label: "I. Glassman, R. A. Yetter and N. G. Glumac, Combustion, 5th ed. Academic Press, 2014.",
  },
  taylor: {
    label: "J. R. Taylor, An Introduction to Error Analysis, 2nd ed. University Science Books, 1997.",
  },
  gum: {
    label: "JCGM 100:2008 — Evaluation of measurement data: Guide to the expression of uncertainty in measurement (GUM).",
    href: "https://www.bipm.org/en/committees/jc/jcgm/publications",
  },
  siBrochure: {
    label: "BIPM — The International System of Units (SI Brochure), 9th edition.",
    href: "https://www.bipm.org/en/publications/si-brochure",
  },
  nist811: {
    label: "NIST Special Publication 811 — Guide for the Use of the International System of Units (SI).",
    href: "https://www.nist.gov/pml/special-publication-811",
  },
  mitPropulsion: {
    label: "MIT OpenCourseWare — 16.512 Rocket Propulsion (Fall 2005).",
    href: "https://ocw.mit.edu/courses/16-512-rocket-propulsion-fall-2005/",
  },
  mitIntroPropulsion: {
    label: "MIT OpenCourseWare — 16.50 Introduction to Propulsion Systems (Spring 2012).",
    href: "https://ocw.mit.edu/courses/16-50-introduction-to-propulsion-systems-spring-2012/",
  },
  prudent: {
    label:
      "National Research Council, Prudent Practices in the Laboratory: Handling and Management of Chemical Hazards, Updated ed. National Academies Press, 2011.",
    href: "https://nap.nationalacademies.org/catalog/12654/prudent-practices-in-the-laboratory-handling-and-management-of-chemical-hazards-updated-version",
  },
  osha: {
    label: "U.S. Occupational Safety and Health Administration — Laboratory Safety.",
    href: "https://www.osha.gov/laboratories",
  },
  pubchemKno3: {
    label: "PubChem — Potassium nitrate (compound summary, safety and hazards).",
    href: "https://pubchem.ncbi.nlm.nih.gov/compound/Potassium-nitrate",
  },
  pubchemSucrose: {
    label: "PubChem — Sucrose (compound summary).",
    href: "https://pubchem.ncbi.nlm.nih.gov/compound/Sucrose",
  },
  nspe: {
    label: "National Society of Professional Engineers — Code of Ethics for Engineers.",
    href: "https://www.nspe.org/career-growth/ethics/nspe-code-ethics-engineers",
  },
} satisfies Record<string, Reference>;
