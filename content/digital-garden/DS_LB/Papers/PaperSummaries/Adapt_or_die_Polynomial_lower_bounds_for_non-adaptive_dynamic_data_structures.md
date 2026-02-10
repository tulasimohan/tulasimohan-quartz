---
title: "Adapt or die: Polynomial lower bounds for non-adaptive dynamic data structures"
authors: ['Joshua Brody', 'Kasper Green Larsen']
year: 2015
techniques: ['Encoding argument', 'Communication complexity reduction']
problems: ['Primarily the Indexing Problem and Set Disjointness Problem for non-adaptive data structures. Also applications to graph reachability, subgraph connectivity, and range mode.']
---

## Adapt or die: Polynomial lower bounds for non-adaptive dynamic data structures

**Authors:**
- Joshua Brody
- Kasper Green Larsen

**Year:** 2015

**Model:** cell-probe

**Problems Studied:**
- Primarily the Indexing Problem and Set Disjointness Problem for non-adaptive data structures. Also applications to graph reachability, subgraph connectivity, and range mode.

**Techniques Used:**
- Encoding argument
- Communication complexity reduction

**New Contribution:**
The paper demonstrates that restricting dynamic data structures to be non-adaptive allows for the proof of polynomial cell-probe lower bounds, breaking the polylogarithmic barrier that holds for adaptive structures. It formalizes different notions of non-adaptivity and connects non-adaptive data structures to the wire complexity of depth-2 circuits.

**Dependencies:**
    - **Technique:** Cell-Probe Model
    - **Origin paper:** Yao (1981)
    - **Named in:** Yao (1981)
    - **How used:** The paper's results are proven within the cell-probe model, restricted to non-adaptive algorithms.
    - **Technique:** Communication Complexity Reduction
    - **Origin paper:** Miltersen et al. (1998)
    - **Named in:** Miltersen et al. (1998)
    - **How used:** A reduction from the Set Disjointness (DISJ) communication problem is used to prove the lower bound for the Set Disjointness data structure problem with memoryless updates.
    - **Technique:** Encoding Argument
    - **Origin paper:** Shannon (1948)
    - **Named in:** Shannon (1948)
    - **How used:** An encoding argument, based on Shannon's source coding theorem, is used to prove the lower bound for the Indexing problem with a non-adaptive query algorithm.
    - **Technique:** Multiphase Problem Framework
    - **Origin paper:** Pătraşcu (2010)
    - **Named in:** Pătraşcu (2010)
    - **How used:** The problems studied are identified as special cases of the multiphase problem, providing context for their difficulty and the importance of achieving polynomial lower bounds.

**Lower Bound:**
For non-adaptive query algorithms on the Indexing problem: t_q = $\Omega(n/w)$ or t_u = $\Omega(k/w)$. For memoryless update algorithms on the Set Disjointness problem: t_q = $\Omega(n/w)$.

