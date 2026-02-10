---
title: "Optimal succinct rank data structure via approximate nonnegative tensor decomposition"
authors: ['Huacheng Yu']
year: 2018
techniques: ['approximate nonnegative tensor decomposition']
problems: ['succinct rank data structure']
---

## Optimal succinct rank data structure via approximate nonnegative tensor decomposition

**Authors:**
- Huacheng Yu

**Year:** 2018

**Model:** cell-probe

**Problems Studied:**
- succinct rank data structure

**Techniques Used:**
- approximate nonnegative tensor decomposition

**New Contribution:**
Establishes a connection between creating succinct data structures and the problem of approximate nonnegative tensor decomposition. It provides an explicit construction for the rank problem by approximating a specific tensor with a sum of a few nonnegative rank-1 tensors.

**Dependencies:**
    - **Technique:** cell-probe lower bound for succinct partial sums
    - **Origin paper:** Pătraşcu and Viola, 2010
    - **Named in:** Pătraşcu and Viola, 2010
    - **How used:** The paper's data structure is shown to be optimal by matching the lower bound established in this prior work.

**Lower Bound:**
The paper constructs a data structure that achieves a time-space tradeoff of $r = n / (\log n)^{\Omega(t)} + n^{(1-c)}$ for $O(t)$ query time, matching the known lower bound for a range of r.

