/**
 * EDIT THIS FILE to publish your team details.
 *
 * Every value in square brackets is a placeholder. Replace it with real information only;
 * do not list affiliations, approvals or roles that have not been confirmed.
 */
export type TeamMember = {
  name: string;
  role: string;
  github?: string;
};

export const team = {
  college: "[College / Institution name]",
  department: "[Department name]",
  academicYear: "[Academic year, e.g. 20XX–20XX]",
  guide: {
    name: "[Project guide name]",
    designation: "[Designation, Department]",
  },
  maintainer: {
    name: "Repository maintainer",
    github: "Sainandanjadhav0101-crypto",
  },
  members: [
    { name: "[Student name]", role: "[Role — e.g. research and documentation]" },
    { name: "[Team member name]", role: "[Role — e.g. conceptual design and CAD]" },
    { name: "[Team member name]", role: "[Role — e.g. instrumentation planning]" },
    { name: "[Team member name]", role: "[Role — e.g. safety review and risk assessment]" },
  ] satisfies TeamMember[],
};

export const isPlaceholder = (value: string) => value.trim().startsWith("[");
