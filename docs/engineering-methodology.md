# Engineering Methodology

> Part of the [R-Candy Rocket Project](../README.md) documentation. See also [Construction/project-workflow.md](../Construction/project-workflow.md).

![Research workflow](../Images/diagrams/research-workflow.svg)

## 1. Methodological framework

The project combines an engineering design process with the scientific method. Each stage has an input, an activity, an output and an evidence record. Practical stages are preceded by a **safety review gate**: no practical activity may proceed without authorisation, qualified supervision, suitable facilities and documented controls.

![Scientific method cycle](../Images/diagrams/scientific-method.svg)

## 2. Stages

| # | Stage | Output | Evidence | Status |
| --- | --- | --- | --- | --- |
| 1 | Problem identification | Problem statement | [project-motivation.md](project-motivation.md) | Completed |
| 2 | Research and literature review | Annotated sources | [literature-review.md](literature-review.md) | Completed |
| 3 | Concept development | System concept | [rocket-system-concept.svg](../Images/diagrams/rocket-system-concept.svg) | Completed |
| 4 | Engineering requirements | Requirements list | [research-objectives.md](research-objectives.md) | Completed |
| 5 | CAD and conceptual design | Conceptual diagrams | [Images/diagrams](../Images/diagrams) | Completed |
| 6 | Component selection | Component record | [prototype-documentation.md](../Construction/prototype-documentation.md) | Team to confirm |
| 7 | Prototype development | Prototype record | [prototype-documentation.md](../Construction/prototype-documentation.md) | Team to confirm |
| 8 | Inspection | Inspection record | [inspection-record.md](../Construction/inspection-record.md) | Team to confirm |
| 9 | Instrumentation planning | Measurement concept | [measurement-uncertainty.md](../Calculations/measurement-uncertainty.md) | Proposed |
| 10 | Data collection | Dataset | [data-template.csv](../Results/data-template.csv) | Experimental data not yet documented |
| 11 | Observation | Observation log | [observations.md](../Results/observations.md) | Team to confirm |
| 12 | Analysis | Analysis with uncertainty | [Results/README.md](../Results/README.md) | Pending data |
| 13 | Limitations | Limitations statement | [project-limitations.md](project-limitations.md) | Completed |
| 14 | Lessons learned | Reflection | [lessons-learned.md](lessons-learned.md) | Completed |
| 15 | Future work | Research proposals | [future-research.md](future-research.md) | Proposed |

## 3. Status definitions

- **Completed** — the output exists in this repository.
- **Team to confirm** — the team holds records that must be entered and checked before the status changes.
- **Proposed** — planned work not yet carried out; would require authorisation and supervision where practical.
- **Experimental data not yet documented / Pending data** — no verified measurements exist.

## 4. Documentation controls

- Each document states its content type (record, theory or proposal) where relevant.
- Changes are tracked with Git; status changes require committed evidence.
- References are cited in-line and collected in the [README](../README.md#25-references).

## 5. Exclusions

This methodology does not include and does not publish propellant preparation, motor assembly, ignition, firing or hazardous test procedures.
