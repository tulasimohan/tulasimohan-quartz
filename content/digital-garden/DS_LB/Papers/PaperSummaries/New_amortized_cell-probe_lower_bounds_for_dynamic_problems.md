---
title: "New amortized cell-probe lower bounds for dynamic problems"
authors: ['Sayan Bhattacharya', 'Monika Henzinger', 'S. Neumann']
year: 2019
techniques: ['amortized lower bound framework']
problems: ['dynamic polynomial evaluation', 'dynamic online matrix-vector multiplication']
---

## New amortized cell-probe lower bounds for dynamic problems

**Authors:**
- Sayan Bhattacharya
- Monika Henzinger
- S. Neumann

**Year:** 2019

**Model:** cell-probe

**Problems Studied:**
- dynamic polynomial evaluation
- dynamic online matrix-vector multiplication

**Techniques Used:**
- amortized lower bound framework

**New Contribution:**
Adapts existing worst-case lower bound techniques to the amortized setting, providing a general framework that yields amortized bounds matching the best known worst-case bounds for certain problems.

**Dependencies:**
    - **Technique:** Worst-case lower bound techniques
    - **Origin paper:** Larsen (FOCS'12), Clifford et al. (FOCS'15)
    - **Named in:** Larsen (FOCS'12), Clifford et al. (FOCS'15)
    - **How used:** The paper adapts these techniques to the amortized setting.
    - **Technique:** Communication complexity based lower bounds
    - **Origin paper:** Weinstein and Yu (FOCS'16)
    - **Named in:** Weinstein and Yu (FOCS'16)
    - **How used:** The paper's framework builds on the techniques from this paper.

**Lower Bound:**
For dynamic polynomial evaluation, $\Omega((\log n / \log \log n)$^2) amortized update or query time. For dynamic online matrix-vector multiplication, $\Omega((\log n / \log \log n)$^2) amortized update time or $\Omega(n * (\log n / \log \log n)$^2) amortized query time.

