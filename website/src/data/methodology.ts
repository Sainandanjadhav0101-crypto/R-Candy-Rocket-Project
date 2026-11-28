/**
 * Project methodology stages.
 *
 * STATUS POLICY — keep this honest:
 *  - "completed"   : evidence exists in this repository (documents, diagrams, records).
 *  - "confirm"     : the team must confirm from its own records before this is changed to "completed".
 *  - "proposed"    : planned or recommended work that has not been carried out.
 *  - "no-data"     : no experimental data has been documented.
 */
export type StageStatus = "completed" | "confirm" | "proposed" | "no-data";

export type Stage = {
  id: number;
  title: string;
  phase: string;
  status: StageStatus;
  summary: string;
  evidence: string;
};

export const stages: Stage[] = [
  {
    id: 1,
    title: "Problem identification",
    phase: "Foundation",
    status: "completed",
    summary:
      "Defined the learning problem: how can students connect classroom thermodynamics, fluid mechanics and chemistry to a real aerospace propulsion system in a safe, documented way?",
    evidence: "docs/project-motivation.md",
  },
  {
    id: 2,
    title: "Research and literature review",
    phase: "Foundation",
    status: "completed",
    summary:
      "Reviewed educational propulsion references (NASA Glenn Research Center, standard propulsion, thermodynamics and compressible-flow textbooks, metrology guides).",
    evidence: "docs/literature-review.md",
  },
  {
    id: 3,
    title: "Concept development",
    phase: "Concept",
    status: "completed",
    summary:
      "Framed the concept at system level: a solid-propellant motor in a cylindrical casing exhausting through a converging–diverging (De Laval) nozzle, studied as an educational system.",
    evidence: "Images/diagrams/rocket-system-concept.svg",
  },
  {
    id: 4,
    title: "Engineering requirements",
    phase: "Concept",
    status: "completed",
    summary:
      "Recorded educational, documentation and safety requirements: honest reporting, SI units, supervision, risk assessment and no publication of hazardous procedures.",
    evidence: "docs/research-objectives.md",
  },
  {
    id: 5,
    title: "CAD and conceptual design",
    phase: "Concept",
    status: "completed",
    summary:
      "Produced original conceptual vector diagrams of the system, nozzle and workflow. These are teaching illustrations, not manufacturing drawings.",
    evidence: "Images/diagrams/",
  },
  {
    id: 6,
    title: "Component selection",
    phase: "Prototype record",
    status: "confirm",
    summary:
      "Project records name a cylindrical motor casing, a De Laval nozzle and an R-Candy (potassium nitrate / sucrose) solid propellant. Selection rationale to be documented by the team.",
    evidence: "Construction/prototype-documentation.md",
  },
  {
    id: 7,
    title: "Prototype development",
    phase: "Prototype record",
    status: "completed",
    summary:
      "A physical prototype exists and is documented with original photographs: cardboard body tube, conical nose cone, aft closure with nozzle opening and a guide-rod stand. Supervision records are still to be documented by the team.",
    evidence: "Construction/prototype-documentation.md",
  },
  {
    id: 8,
    title: "Inspection",
    phase: "Prototype record",
    status: "confirm",
    summary:
      "A visual and dimensional inspection record template is provided. Entries are to be completed from the team's own logbook.",
    evidence: "Construction/inspection-record.md",
  },
  {
    id: 9,
    title: "Instrumentation planning",
    phase: "Measurement",
    status: "proposed",
    summary:
      "Identified measurement concepts (calibrated instruments, data logging, uncertainty budgets) for any future work carried out in an approved facility under qualified supervision.",
    evidence: "Calculations/measurement-uncertainty.md",
  },
  {
    id: 10,
    title: "Data collection",
    phase: "Measurement",
    status: "no-data",
    summary: "Experimental data not yet documented. A structured data template is provided for future, properly supervised work.",
    evidence: "Results/data-template.csv",
  },
  {
    id: 11,
    title: "Observation",
    phase: "Measurement",
    status: "confirm",
    summary:
      "Qualitative observations (e.g. from inspection and documentation) are to be entered by the team. No test observations are reported on this website.",
    evidence: "Results/observations.md",
  },
  {
    id: 12,
    title: "Analysis",
    phase: "Analysis",
    status: "no-data",
    summary: "Quantitative analysis is pending documented, verified data. Theory pages explain concepts only.",
    evidence: "Results/README.md",
  },
  {
    id: 13,
    title: "Limitations",
    phase: "Analysis",
    status: "completed",
    summary:
      "Documented the limits of ideal models, of the available records and of student-level resources.",
    evidence: "docs/project-limitations.md",
  },
  {
    id: 14,
    title: "Lessons learned",
    phase: "Reflection",
    status: "completed",
    summary:
      "Recorded lessons about interdisciplinary research, documentation discipline and safety culture.",
    evidence: "docs/lessons-learned.md",
  },
  {
    id: 15,
    title: "Future work",
    phase: "Reflection",
    status: "proposed",
    summary:
      "Proposed safer research directions such as cold-flow nozzle visualisation, CFD of generic nozzles and supervised laboratory collaboration.",
    evidence: "docs/future-research.md",
  },
];

export const phases = [
  { name: "Foundation", detail: "Motivation, problem statement, literature review" },
  { name: "Concept", detail: "System concept, requirements, conceptual diagrams" },
  { name: "Prototype record", detail: "Component records, prototype documentation, inspection" },
  { name: "Measurement", detail: "Instrumentation planning, data collection, observation" },
  { name: "Analysis", detail: "Analysis, uncertainty, limitations" },
  { name: "Reflection", detail: "Lessons learned, future research, publication" },
];
