---
title: "An Adaptive Step Toward the Multiphase Conjecture"
authors: ['Young Kun Ko', 'Omri Weinstein']
year: 2020
techniques: ['Information complexity', 'Generalized Cut-and-Paste Lemma']
problems: ['Dynamic set-disjointness (The Multiphase Problem)']
---

## An Adaptive Step Toward the Multiphase Conjecture

**Authors:**
- Young Kun Ko
- Omri Weinstein

**Year:** 2020

**Model:** cell-probe, 4-party Number-on-Forehead communication complexity

**Problems Studied:**
- Dynamic set-disjointness (The Multiphase Problem)

**Techniques Used:**
- Information complexity
- Generalized Cut-and-Paste Lemma

**New Contribution:**
Proves a polynomial lower bound for the Multiphase problem against 'semi-adaptive' data structures, a new and stronger class of structures than previously analyzed. This is achieved by reducing the problem to a novel 4-party communication game and developing a robust version of the Cut-and-Paste lemma to handle input correlations.

**Dependencies:**
    - **Technique:** Multiphase Problem and Conjecture
    - **Origin paper:** Pătraşcu (2010), 'Towards polynomial lower bounds for dynamic problems'
    - **Named in:** Pătraşcu (2010)
    - **How used:** The central problem being analyzed.
    - **Technique:** Cell-Probe Model
    - **Origin paper:** Yao (1979), 'Some complexity questions related to distributive computing'
    - **Named in:** Yao (1979)
    - **How used:** The underlying computational model for the data structure lower bound.
    - **Technique:** Reduction to Number-on-Forehead (NOF) Game
    - **Origin paper:** Pătraşcu (2010)
    - **Named in:** Pătraşcu (2010)
    - **How used:** The paper adapts this reduction method, creating a 4-party variant of Pătraşcu's 3-party game.
    - **Technique:** Cut-and-Paste Lemma
    - **Origin paper:** Bar-Yossef, Jayram, Kumar, and Sivakumar (2002), 'An information statistics approach to data stream and communication complexity'
    - **Named in:** Bar-Yossef et al. (2002)
    - **How used:** A generalized, 'robust' version of this lemma is developed and used to prove the main communication lower bound.

**Lower Bound:**
$\Omega(\sqrt n)$ probes for semi-adaptive data structures solving the Multiphase problem.

