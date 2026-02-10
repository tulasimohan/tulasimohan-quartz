---
title: "Crossing the logarithmic barrier for dynamic Boolean data structure lower bounds"
authors: ['Kasper Green Larsen', 'Omri Weinstein', 'Huacheng Yu']
year: 2018
techniques: ['Weak simulation via one-way communication protocols', 'Cell sampling', 'Peak-to-Average Lemma using Chebyshev polynomials']
problems: ['Dynamic boolean data structure problems, especially 2D range parity (range counting over F2).']
---

## Crossing the logarithmic barrier for dynamic Boolean data structure lower bounds

**Authors:**
- Kasper Green Larsen
- Omri Weinstein
- Huacheng Yu

**Year:** 2018

**Model:** Cell-probe

**Problems Studied:**
- Dynamic boolean data structure problems, especially 2D range parity (range counting over F2).

**Techniques Used:**
- Weak simulation via one-way communication protocols
- Cell sampling
- Peak-to-Average Lemma using Chebyshev polynomials

**New Contribution:**
Introduces a 'weak simulation' method to prove the first super-logarithmic lower bounds for dynamic *boolean* data structure problems. This overcomes the large-output requirement of prior techniques by using a novel 'Peak-to-Average' lemma based on low-degree polynomials.

**Dependencies:**
    - **Technique:** Chronogram method
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** e.g., Pătraşcu and Demaine (2004)
    - **How used:** The paper's approach is a refinement of the chronogram-based framework used in prior works like Larsen (2012), adapting it to the boolean setting.
    - **Technique:** Cell Sampling
    - **Origin paper:** Panigrahy, Talwar, and Wieder (2010)
    - **Named in:** Panigrahy, Talwar, and Wieder (2010)
    - **How used:** The paper provides a new algorithmic angle on the cell sampling method, allowing it to be applied effectively to problems where queries reveal only one bit of information.

**Lower Bound:**
$\Omega(\log^1.5 n)$ on query time for dynamic 2D range parity.

