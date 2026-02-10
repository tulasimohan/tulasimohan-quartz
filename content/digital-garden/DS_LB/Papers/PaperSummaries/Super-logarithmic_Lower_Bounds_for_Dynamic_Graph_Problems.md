---
title: Super-logarithmic Lower Bounds for Dynamic Graph Problems
authors:
  - Kasper Green Larsen
  - Huacheng Yu
year: 2025
techniques:
  - Chronogram + weak oneway simulation
problems:
  - Dynamic Reachability in directed acyclic graphs (DAGs) under edge insertions.
---

## Super-logarithmic Lower Bounds for Dynamic Graph Problems

**Authors:**
- Kasper Green Larsen
- Huacheng Yu

**Year:** 2025

**Model:** cell-probe

**Problems Studied:**
- Dynamic Reachability in directed acyclic graphs (DAGs) under edge insertions.

**Techniques Used:**
- Chronogram-based reduction to a communication game

**New Contribution:**
Provides the first super-logarithmic unconditional lower bound for a natural dynamic graph problem. The main technical contribution is an adaptation of a prior communication game framework to handle problems with non-uniform ('biased') query answers, which was a barrier for problems like reachability.

**Dependencies:**
    - **Technique:** Reduction from dynamic problem to a communication game for decision problems
    - **Origin paper:** Larsen, Weinstein, and Yu (2020)
    - **Named in:** Larsen, Weinstein, and Yu (2020)
    - **How used:** The paper directly expands on this framework, adapting it for non-uniform answer distributions.
    - **Technique:** Chronogram
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** The chronogram is the underlying technique used to boost a static lower bound by a logarithmic factor, which is the foundation of the entire approach.
    - **Technique:** Cell Sampling
    - **Origin paper:** Panigrahy et al. (2010)
    - **Named in:** Panigrahy et al. (2010)
    - **How used:** The proof of the static lower bound within the framework relies on cell sampling arguments.

**Lower Bound:**
t_q = $\Omega( (\log^(3/2)$ n) / (\log^2(t_u * w)) )

