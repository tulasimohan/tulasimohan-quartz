---
title: "(Worst-Case) Optimal Adaptive Dynamic Bitvectors"
authors: ['Gonzalo Navarro']
year: 2025
techniques: ['Chronogram method (adaptive)']
problems: ['Adaptive dynamic bitvectors']
---

## (Worst-Case) Optimal Adaptive Dynamic Bitvectors

**Authors:**
- Gonzalo Navarro

**Year:** 2025

**Model:** cell-probe

**Problems Studied:**
- Adaptive dynamic bitvectors

**Techniques Used:**
- Chronogram method (adaptive)

**New Contribution:**
Introduces an adaptive dynamic bitvector data structure and proves a matching lower bound that depends on the query/update ratio 'q'. The proof adapts the chronogram technique to this adaptive setting.

**Dependencies:**
    - **Technique:** Chronogram lower bound
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Pătraşcu and Demaine (2004)
    - **How used:** The paper modifies the chronogram proof (following an unpublished survey by Miltersen) to incorporate the query/update ratio 'q', establishing a lower bound for the adaptive case.

**Lower Bound:**
$\Omega(\log(n/q)/\log \log n)$

