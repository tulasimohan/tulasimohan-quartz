---
title: "Simple Average-Case Lower Bounds for Approximate Near-Neighbor from Isoperimetric Inequalities"
authors: ['Yitong Yin']
year: 2016
techniques: ['Richness Lemma (Rectangle Method)', 'Cell-Sampling', 'Isoperimetric Inequalities']
problems: ['Average-case cell-probe complexity of the approximate near-neighbor (ANN) problem for deterministic or Las Vegas randomized algorithms.']
---

## Simple Average-Case Lower Bounds for Approximate Near-Neighbor from Isoperimetric Inequalities

**Authors:**
- Yitong Yin

**Year:** 2016

**Model:** cell-probe model

**Problems Studied:**
- Average-case cell-probe complexity of the approximate near-neighbor (ANN) problem for deterministic or Las Vegas randomized algorithms.

**Techniques Used:**
- Richness Lemma (Rectangle Method)
- Cell-Sampling
- Isoperimetric Inequalities

**New Contribution:**
Proves a strong average-case lower bound for ANN by developing a more powerful version of the richness lemma using cell-sampling techniques. This establishes a tighter connection between cell-probe complexity and isoperimetric inequalities, extending prior worst-case results to the average-case for Las Vegas algorithms.

**Dependencies:**
    - **Technique:** Richness Lemma (Rectangle Method)
    - **Origin paper:** Miltersen, Nisan, Safra, and Wigderson (1998)
    - **Named in:** Miltersen, Nisan, Safra, and Wigderson (1998)
    - **How used:** The paper develops a stronger version of the richness lemma to handle average-case analysis.
    - **Technique:** Cell-Sampling
    - **Origin paper:** Panigrahy, Talwar, and Wieder (2010)
    - **Named in:** Panigrahy, Talwar, and Wieder (2010)
    - **How used:** The cell-sampling idea, later refined by Larsen (2012), is the core mechanism used to prove the paper's stronger richness lemma.
    - **Technique:** Connection to Isoperimetric Inequalities
    - **Origin paper:** Panigrahy, Talwar, and Wieder (2010)
    - **Named in:** Panigrahy, Talwar, and Wieder (2010) (as 'metric expansion')
    - **How used:** The paper builds on and refines this general approach to relate the data structure's complexity to the expansion properties of the underlying metric space.

**Lower Bound:**
$\Omega(d/\log s)$

