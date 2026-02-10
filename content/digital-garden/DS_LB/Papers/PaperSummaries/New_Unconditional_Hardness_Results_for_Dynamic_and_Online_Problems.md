---
title: "New Unconditional Hardness Results for Dynamic and Online Problems"
authors: ['Raphael Clifford', 'Allan Grønlund', 'Kasper Green Larsen']
year: 2015
techniques: ['Threshold lower bound', 'Reduction from Blocked Lopsided Set Disjointness', 'Chronogram technique with Cell Sampling']
problems: ["Pătraşcu's Multiphase Problem", 'Online Matrix-Vector Multiplication', 'Dynamic Matrix-Vector Multiplication']
---

## New Unconditional Hardness Results for Dynamic and Online Problems

**Authors:**
- Raphael Clifford
- Allan Grønlund
- Kasper Green Larsen

**Year:** 2015

**Model:** cell-probe

**Problems Studied:**
- Pătraşcu's Multiphase Problem
- Online Matrix-Vector Multiplication
- Dynamic Matrix-Vector Multiplication

**Techniques Used:**
- Threshold lower bound
- Reduction from Blocked Lopsided Set Disjointness
- Chronogram technique with Cell Sampling

**New Contribution:**
Introduces a new type of 'threshold' lower bound, proving that for some problems, a very fast query time necessitates an update time slow enough to compute a full lookup table. It applies this and other refined techniques to achieve improved unconditional lower bounds for the Multiphase Problem and matrix-vector multiplication, circumventing previous barriers in applying cell-sampling-based methods.

**Dependencies:**
    - **Technique:** Chronogram
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** Used to partition a sequence of updates into epochs of geometrically decreasing size to analyze the number of cells probed.
    - **Technique:** Cell Sampling
    - **Origin paper:** Panigrahy et al. (2010)
    - **Named in:** Panigrahy et al. (2010)
    - **How used:** Combined with the chronogram technique to argue that queries must probe cells from multiple epochs, following the framework from Larsen (2012).
    - **Technique:** Blocked Lopsided Set Disjointness (Blocked-LSD)
    - **Origin paper:** Pătraşcu (2008)
    - **Named in:** Pătraşcu (2008)
    - **How used:** A reduction from this two-party communication game is used to prove the threshold lower bound for the Multiphase Problem.
    - **Technique:** Multiphase Problem Definition
    - **Origin paper:** Pătraşcu (2010)
    - **Named in:** Pătraşcu (2010)
    - **How used:** The paper studies this problem, which was introduced as a candidate for proving polynomial lower bounds for dynamic problems.

**Lower Bound:**
For the Multiphase problem, t_u = k^(1-o(1))/w for t_q = o(\log k / \log n). For dynamic matrix-vector multiplication, t_q = $\Omega(min( (n \log|F| \log(n/w)$) / \log^2(t_u*w/\log|F|), n^2 \log|F|/w )).

