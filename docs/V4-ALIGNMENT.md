# Final v4 integration

Canonical product baseline: [BBright baseline v4](https://www.figma.com/design/evA3w2TOuO6N1AXL5Oldnv?node-id=2009-31036). Final annotated deliverables page 1978:2 is the scope map, not a separate clickable product. Reviewed readme 1978:3, behavior modules 1978:6, evaluation gates 1978:8 and dependency handoff 1978:9 before implementation.

## Preservation and implementation

Shaurya's RecommendedReview, RecommendationDetail and AssignedTests components remain the entry, evidence and destination screens. The existing shell remains. ReviewWorkflow adds the missing material/support/assignment/planning subflows inside it; it is not a switch back to the separate high-fidelity app's homepage.

| Source | Implemented local behavior |
|---|---|
| 2009:31270, 33083, 33415, 33498, 33585 | 16-minute default draft; transactional library Add/Replace; Cancel leaves selection unchanged; replacement keeps its position; review ordering |
| 2009:31592, 31614, 31636, 33393, 2174:9921 | Typeset fractions, Grade 6 examples, area models, number line, teacher-only answer keys, Grade 9 reference topic |
| 2009:34092, 34144, 35838, 36023, 36513 | Shared default; Threshold/Satisfactory/Fundamental/Honorable; Sofia no suggestion; Save/Cancel; reset teacher choice; failure retains saved support |
| 2009:31878, 34346, 34416, 34477, 34537 | Assignment confirmation fields; practice-only sending; selected recipients; explicit consent; duplicate-safe local recovery |
| 2009:34660, 34730, 34775, 34896, 34937, 35063 | Whole class (24); Lesson/Station only; conflict preview; suggested or manual schedule; linked local Calendar records; 30-second Undo |
| 2009:31478, 36753 | Existing AssignedTests list retained; newly created records start at zero; exercise totals 3/4/7; explicit sample progress; browser persistence |

## Boundaries

No production backend, student delivery, real Grade 6 bank, permission API or Calendar write is connected. Resource examples and recovery controls are synthetic. Support is saved for teacher reference, not mapped to delivered exercises. Day/Month and editable follow-up remain reference/unverified boundaries; Shaurya's existing sample follow-up is preserved and is not promoted to a verified production feature. Filters use local fixtures; real taxonomy and service contracts remain unverified.

Layout is adapted to web width, with normal-flow action bars to avoid the previously reported overlap. This is not a claim of pixel identity for every state. The final source distinguishes structural prototype QA from teacher usability testing; this implementation makes the same distinction.
