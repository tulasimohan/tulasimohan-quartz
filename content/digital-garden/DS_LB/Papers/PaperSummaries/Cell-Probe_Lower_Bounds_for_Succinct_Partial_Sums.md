---
title: "Cell-Probe Lower Bounds for Succinct Partial Sums"
authors: ['Mihai Pătraşcu', 'Emanuele Viola']
year: 2010
techniques: ['information transfer', 'encoding argument']
problems: ['partial sums', 'rank', 'select']
---

## Cell-Probe Lower Bounds for Succinct Partial Sums

**Authors:**
- Mihai Pătraşcu
- Emanuele Viola

**Year:** 2010

**Model:** cell-probe

**Problems Studied:**
- partial sums
- rank
- select

**Techniques Used:**
- information transfer
- encoding argument

**New Contribution:**
Establishes a tight lower bound for the partial sums problem by introducing an iterative 'cell publishing' argument. At each step, frequently accessed memory cells are considered 'published' (free to access), and if the query complexity doesn't drop significantly, it leads to a contradiction by showing the input could be overly compressed. This effectively matches the upper bound of Pătraşcu [FOCS'08].

**Dependencies:**
    - **Technique:** General information-theoretic encoding argument
    - **Origin paper:** Gál and Miltersen - The cell probe complexity of succinct data structures (ICALP 2003)
    - **Named in:** Self-described as an 'encoding argument' or 'information-theoretic contradiction', a common paradigm.
    - **How used:** The paper refines the general information-theoretic approach with a novel iterative argument. Instead of a one-shot encoding, it gradually reduces the problem by 'publishing' cells, making the argument more robust against adaptive queries.
    - **Technique:** Upper bound for succinct partial sums
    - **Origin paper:** Pătraşcu - Succincter (FOCS 2008)
    - **Named in:** Pătraşcu - Succincter (FOCS 2008)
    - **How used:** This paper's lower bound is specifically tailored to prove the optimality of the data structure and upper bound presented in Pătraşcu's 2008 paper.

**Lower Bound:**
n + n/w^$O(t)$ bits of space for t probes

