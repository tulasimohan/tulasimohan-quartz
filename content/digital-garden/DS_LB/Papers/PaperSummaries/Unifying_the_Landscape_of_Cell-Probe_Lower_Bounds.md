---
title: "Unifying the Landscape of Cell-Probe Lower Bounds"
authors: ['Mihai Pătraşcu']
year: 2011
techniques: ['Reduction from lopsided set disjointness']
problems: ['A unification of lower bounds for high-dimensional, constant-dimensional geometric, and dynamic data structure problems.']
---

## Unifying the Landscape of Cell-Probe Lower Bounds

**Authors:**
- Mihai Pătraşcu

**Year:** 2011

**Model:** cell-probe, communication complexity

**Problems Studied:**
- A unification of lower bounds for high-dimensional, constant-dimensional geometric, and dynamic data structure problems.

**Techniques Used:**
- Reduction from lopsided set disjointness

**New Contribution:**
Showed that a large fraction of known cell-probe lower bounds can be derived by reduction from a single communication complexity problem (lopsided set disjointness). This unified existing results, simplified proofs, and yielded new lower bounds for problems like reachability oracles and 4D range reporting.

**Dependencies:**
    - **Technique:** Lopsided Set Disjointness (LSD)
    - **Origin paper:** Miltersen, Nisan, Safra, and Wigderson (1995)
    - **Named in:** Miltersen, Nisan, Safra, and Wigderson (1995)
    - **How used:** The paper develops a new optimal randomized lower bound for LSD and uses it as the single hard problem from which all other data structure bounds are derived via reduction.
    - **Technique:** Epoch-based argument for dynamic problems
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** The paper shows that lower bounds for dynamic problems, which traditionally used the epoch argument, can be derived from the LSD framework.
    - **Technique:** Query-as-communication-game
    - **Origin paper:** Miltersen (1994)
    - **Named in:** Miltersen (1994)
    - **How used:** The reduction from a data structure to a communication problem is a foundational concept that this paper builds upon, refining it to use the specific problem of lopsided set disjointness.
    - **Technique:** Direct sum communication game
    - **Origin paper:** Pătraşcu and Thorup (2006)
    - **Named in:** Pătraşcu and Thorup (2006)
    - **How used:** The paper's framework is shown to subsume results previously obtained via direct sum arguments for problems in low dimensions.

**Lower Bound:**
$\Omega(\log n / \log \log n)$ for 4D range reporting; 2^$\Omega(d/t)$ space for partial match with query time t; $\Omega(\log n / \log(Sw/n)$) for reachability oracles with space S.

