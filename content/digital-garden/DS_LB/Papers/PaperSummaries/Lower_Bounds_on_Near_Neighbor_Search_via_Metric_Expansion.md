---
title: "Lower Bounds on Near Neighbor Search via Metric Expansion"
authors: ['Rina Panigrahy', 'Kunal Talwar', 'Udi Wieder']
year: 2010
techniques: ['Metric Expansion', 'Robust Expansion', 'Cell Sampling', 'Path Sampling']
problems: ['Approximate Nearest Neighbor Search (ANNS)']
---

## Lower Bounds on Near Neighbor Search via Metric Expansion

**Authors:**
- Rina Panigrahy
- Kunal Talwar
- Udi Wieder

**Year:** 2010

**Model:** cell-probe

**Problems Studied:**
- Approximate Nearest Neighbor Search (ANNS)

**Techniques Used:**
- Metric Expansion
- Robust Expansion
- Cell Sampling
- Path Sampling

**New Contribution:**
Introduces a unifying framework that reduces proving cell-probe lower bounds for NNS to computing graph expansion parameters. It introduces 'robust expansion' to handle randomized algorithms and unifies previous geometric and communication complexity arguments.

**Dependencies:**
    - **Technique:** Communication Complexity Lower Bounds
    - **Origin paper:** Miltersen, Nisan, Safra, and Wigderson - 1998 - On data structures and asymmetric communication complexity
    - **Named in:** Miltersen, Nisan, Safra, and Wigderson - 1998
    - **How used:** The paper's framework unifies the communication complexity approach, which was a standard method for proving cell-probe lower bounds.
    - **Technique:** Randomized Lower Bounds via Lopsided Set Disjointness
    - **Origin paper:** Andoni, Indyk, and Pătraşcu - 2006 - On the optimality of the dimensionality reduction method
    - **Named in:** Andoni, Indyk, and Pătraşcu - 2006
    - **How used:** The paper's metric expansion framework is shown to imply the results from this paper, which previously used communication complexity arguments for randomized NNS bounds.
    - **Technique:** Geometric Lower Bound Argument
    - **Origin paper:** Panigrahy, Talwar, and Wieder - 2008 - A geometric approach to lower bounds for approximate near-neighbor search and partial match
    - **Named in:** Panigrahy, Talwar, and Wieder - 2008
    - **How used:** The current work is a direct generalization and strengthening of the authors' own previous geometric technique.

**Lower Bound:**
Bounds are tied to expansion properties. For instance, for a deterministic t-probe data structure, (St/n)ᵗ > Φᵥ, where S is space and Φᵥ is the vertex expansion of the associated graph.

