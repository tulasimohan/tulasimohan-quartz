---
title: The Cell Probe Complexity of Dynamic Range Counting
authors:
  - Kasper Green Larsen
year: 2012
techniques:
  - Chronogram
  - Information Transfer / Encoding Argument
problems:
  - Dynamic weighted orthogonal range counting
---

## The Cell Probe Complexity of Dynamic Range Counting

**Authors:**
- Kasper Green Larsen

**Year:** 2012

**Model:** cell-probe

**Problems Studied:**
- Dynamic weighted orthogonal range counting

**Techniques Used:**
- Chronogram
- Information Transfer / Encoding Argument

**New Contribution:**
Introduces a new technique to break the $\Omega(\log n)$ barrier for dynamic cell-probe lower bounds. It adapts Pătraşcu's (2007) framework of requiring many probes per epoch but uses a more efficient encoding argument inspired by Panigrahy et al. (2010) to avoid the need for large weights and achieve a near-quadratic improvement on the previous best bound.

**Dependencies:**
    - **Technique:** Cell-Probe Model
    - **Origin paper:** Yao - 1981 - Should tables be sorted?
    - **Named in:** Yao - 1981 - Should tables be sorted?
    - **How used:** The paper's results are proven in this standard model for data structure lower bounds.
    - **Technique:** Chronogram
    - **Origin paper:** Fredman and Saks - 1989 - The cell probe complexity of dynamic data structures
    - **Named in:** Fredman and Saks - 1989 - The cell probe complexity of dynamic data structures
    - **How used:** The proof is structured around epochs of updates, which is the defining feature of the chronogram technique.
    - **Technique:** Many Probes per Epoch via Communication Complexity
    - **Origin paper:** Pătraşcu - 2007 - Lower bounds for 2-dimensional range counting
    - **Named in:** Pătraşcu - 2007 - Lower bounds for 2-dimensional range counting
    - **How used:** Builds on Pătraşcu's idea of proving that $\Omega(\log n)$ cells must be read from *each* epoch, not just one total, but replaces the specific communication game with a more efficient encoding argument.
    - **Technique:** Static Lower Bounds via Metric Expansion/Cell Sampling
    - **Origin paper:** Panigrahy, Talwar, and Wieder - 2010 - Lower bounds on near neighbor search via metric expansion
    - **Named in:** Panigrahy, Talwar, and Wieder - 2010 - Lower bounds on near neighbor search via metric expansion
    - **How used:** The paper exploits an idea from this static lower bound work to show that if a query algorithm probes few cells on average, a small, fixed subset of cells can resolve many queries. This is the key to creating a more efficient encoding scheme than Pătraşcu's.

**Lower Bound:**
$t_q$ = $\Omega((\log n / \log(w*$t_u$)$)^2)

