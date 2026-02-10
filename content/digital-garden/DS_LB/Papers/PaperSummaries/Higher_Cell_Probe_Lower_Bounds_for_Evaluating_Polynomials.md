---
title: "Higher Cell Probe Lower Bounds for Evaluating Polynomials"
authors: ['Kasper Green Larsen']
year: 2012
techniques: ['cell sampling', 'chronogram']
problems: ['Static and dynamic polynomial evaluation over a finite field.']
---

## Higher Cell Probe Lower Bounds for Evaluating Polynomials

**Authors:**
- Kasper Green Larsen

**Year:** 2012

**Model:** cell-probe

**Problems Studied:**
- Static and dynamic polynomial evaluation over a finite field.

**Techniques Used:**
- cell sampling
- chronogram

**New Contribution:**
For the static case, the paper introduces a modification to the cell sampling technique that makes it more powerful than communication complexity arguments for this problem, yielding the highest static cell probe lower bound to date. For the dynamic case, it applies a new combination of cell sampling and the chronogram technique to obtain a strong lower bound for randomized data structures.

**Dependencies:**
    - **Technique:** cell sampling
    - **Origin paper:** Panigrahy, Talwar, and Wieder (2010)
    - **Named in:** Panigrahy, Talwar, and Wieder (2010)
    - **How used:** The paper refines this technique by showing a single sample of cells can be used to resolve many queries, improving the resulting lower bound.
    - **Technique:** chronogram
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** Used in combination with cell sampling to prove the lower bound for the dynamic version of the problem.
    - **Technique:** cell sampling for succinct data structures
    - **Origin paper:** Gál and Miltersen (2007); Golynski (2009)
    - **Named in:** Gál and Miltersen (2007); Golynski (2009)
    - **How used:** Mentioned as prior work where the idea of sampling cells appeared, though in a different context.

**Lower Bound:**
Static: $\Omega(lg|F| / lg(Sw/nlg|F|)$)) query time. Dynamic: $\Omega(lg|F|*lgn / (lg(w*t_u/lg|F|)$*lg(w*t_u))) query time.

