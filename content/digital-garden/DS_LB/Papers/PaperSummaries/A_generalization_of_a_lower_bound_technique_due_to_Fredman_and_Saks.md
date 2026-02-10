---
title: "A generalization of a lower bound technique due to Fredman and Saks"
authors: ['Amir M. Ben-Amram', 'Zvi Galil']
year: 2001
techniques: ['chronogram method', 'Output Variability', 'Problem Variability']
problems: ['union-find', 'prefix sums']
---

## A generalization of a lower bound technique due to Fredman and Saks

**Authors:**
- Amir M. Ben-Amram
- Zvi Galil

**Year:** 2001

**Model:** cell-probe

**Problems Studied:**
- union-find
- prefix sums

**Techniques Used:**
- chronogram method
- Output Variability
- Problem Variability

**New Contribution:**
Generalizes the Fredman-Saks proof technique by separating it into two independent quantities: 'Output Variability' (characterizing the computation model) and 'Problem Variability' (characterizing the problem). This creates a reusable framework for proving lower bounds across different problems and models.

**Dependencies:**
    - **Technique:** chronogram method
    - **Origin paper:** Fredman and Saks, 'On the cell probe complexity of dynamic data structures' (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** The entire paper is a formal generalization and decomposition of this technique.

**Lower Bound:**
For Union-Find: $\Omega(\log n / \log \log n)$ per operation. For Prefix Sums: $\Omega(m \log n / \log b)$ for m operations with word size b.

