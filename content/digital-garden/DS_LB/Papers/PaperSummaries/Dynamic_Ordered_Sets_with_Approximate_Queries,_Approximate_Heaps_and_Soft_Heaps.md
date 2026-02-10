---
title: "Dynamic Ordered Sets with Approximate Queries, Approximate Heaps and Soft Heaps"
authors: ['Mikkel Thorup', 'Or Zamir', 'Uri Zwick']
year: 2019
techniques: ['Reduction from exact problems to approximate problems for lower bounds.', 'Equivalence proofs between dynamic approximate structures and static problems.']
problems: ['Dynamic ordered sets with approximate SELECT, RANK, NEAREST-NEIGHBOR, approximate heaps, and soft heaps.']
---

## Dynamic Ordered Sets with Approximate Queries, Approximate Heaps and Soft Heaps

**Authors:**
- Mikkel Thorup
- Or Zamir
- Uri Zwick

**Year:** 2019

**Model:** word RAM / cell-probe

**Problems Studied:**
- Dynamic ordered sets with approximate SELECT, RANK, NEAREST-NEIGHBOR, approximate heaps, and soft heaps.

**Techniques Used:**
- Reduction from exact problems to approximate problems for lower bounds.
- Equivalence proofs between dynamic approximate structures and static problems.

**New Contribution:**
Shows a complexity separation between approximate SELECT and approximate RANK in the word RAM model. Establishes an equivalence between approximate heaps and the static ordered partitioning problem, and between soft heaps and exact sorting. This clarifies the relationship between different forms of approximate priority queues.

**Dependencies:**
    - **Technique:** Cell-probe lower bound for exact SELECT/RANK
    - **Origin paper:** Pătraşcu and Thorup (2014)
    - **Named in:** None
    - **How used:** The paper reduces the exact SELECT/RANK problem to the approximate version, thereby transferring the lower bound from the exact case.
    - **Technique:** Chronogram method
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Pătraşcu and Demaine (2004)
    - **How used:** This is the underlying technique for the Pătraşcu and Thorup (2014) lower bound that this paper builds upon.
    - **Technique:** Soft Heaps
    - **Origin paper:** Chazelle (2000)
    - **Named in:** None
    - **How used:** The paper analyzes the complexity of soft heaps in the word RAM model and shows their equivalence to exact sorting.
    - **Technique:** Priority Queue / Sorting Equivalence
    - **Origin paper:** Thorup (2007)
    - **Named in:** None
    - **How used:** The paper extends this equivalence to the approximate setting, relating approximate heaps to approximate sorting (partitioning).

**Lower Bound:**
$\Omega(\log n / \log(w\Delta)$) for approximate SELECT, and $\Omega(\log n / \log(w\Delta)$ + pred(n, t_u, n, w)) for approximate RANK.

