---
title: "Tight bounds for the partial-sums problem"
authors: ['M. Pătraşcu', 'E. D. Demaine']
year: 2004
techniques: ['Information Transfer', 'Chronogram', 'Kolmogorov Complexity']
problems: ['online partial-sums']
---

## Tight bounds for the partial-sums problem

**Authors:**
- M. Pătraşcu
- E. D. Demaine

**Year:** 2004

**Model:** cell-probe

**Problems Studied:**
- online partial-sums

**Techniques Used:**
- Information Transfer
- Chronogram
- Kolmogorov Complexity

**New Contribution:**
The paper develops a general framework for proving cell-probe lower bounds by applying Kolmogorov complexity. It analyzes the 'information transfer' across a partition of the operation timeline, which is structured as a tree. This refines the chronogram method by using incompressibility to quantify the minimum communication (cell probes) required between different time intervals on average.

**Dependencies:**
    - **Technique:** Chronogram
    - **Origin paper:** Fredman and Saks, 'The cell probe complexity of dynamic data structures' (STOC 1989)
    - **Named in:** Fredman and Saks, 'The cell probe complexity of dynamic data structures' (STOC 1989)
    - **How used:** The paper's lower bound framework is a significant refinement and generalization of the chronogram idea, analyzing communication between intervals in a more structured way (a tree over time) and using Kolmogorov complexity to formalize the argument.

**Lower Bound:**
$\Omega(1 + \log n / \log(b/δ)$)

