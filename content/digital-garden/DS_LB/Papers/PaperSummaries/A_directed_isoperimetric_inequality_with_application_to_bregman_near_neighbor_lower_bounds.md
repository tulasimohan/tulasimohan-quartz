---
title: "A directed isoperimetric inequality with application to bregman near neighbor lower bounds"
authors: ['A. Abdullah', 'Suresh Venkatasubramanian']
year: 2014
techniques: ['Information Transfer', 'Directed Isoperimetric Inequality', 'Reduction']
problems: ['Approximate Nearest Neighbor (ANN) search for Bregman divergences']
---

## A directed isoperimetric inequality with application to bregman near neighbor lower bounds

**Authors:**
- A. Abdullah
- Suresh Venkatasubramanian

**Year:** 2014

**Model:** Cell-probe (non-adaptive)

**Problems Studied:**
- Approximate Nearest Neighbor (ANN) search for Bregman divergences

**Techniques Used:**
- Information Transfer
- Directed Isoperimetric Inequality
- Reduction

**New Contribution:**
Introduces a directed isoperimetric inequality and a reduction from the Hamming cube to a Bregman cube, allowing the adaptation of existing L1 lower bounds to the asymmetric Bregman divergence setting.

**Dependencies:**
    - **Technique:** Information complexity lower bounds for ANN
    - **Origin paper:** Panigrahy et al. - 2010 - Lower Bounds on Near Neighbor Search via Metric Expansion
    - **Named in:** Panigrahy et al. - 2010
    - **How used:** The paper's result is a reduction that leverages existing lower bound frameworks, like those for L1, and applies them to Bregman divergences.
    - **Technique:** Cell-probe lower bounds via isoperimetric inequalities
    - **Origin paper:** Pătraşcu and Viola - 2010 - Cell-Probe Lower Bounds for Succinct Partial Sums
    - **Named in:** Pătraşcu and Viola - 2010
    - **How used:** A novel *directed* version of the isoperimetric/noise inequality is developed to handle the asymmetry of the problem, extending the general technique.

**Lower Bound:**
$\Omega(n^(1 + μ/(cr)$)) space for non-adaptive r-probe data structures for c-approximate Bregman ANN.

