---
title: "Yes, There is an Oblivious RAM Lower Bound!"
authors: ['Kasper Green Larsen', 'Jesper Buus Nielsen']
year: 2018
techniques: ['Information Transfer']
problems: ['Online Oblivious RAM (ORAM) bandwidth overhead']
---

## Yes, There is an Oblivious RAM Lower Bound!

**Authors:**
- Kasper Green Larsen
- Jesper Buus Nielsen

**Year:** 2018

**Model:** Oblivious Cell Probe Model

**Problems Studied:**
- Online Oblivious RAM (ORAM) bandwidth overhead

**Techniques Used:**
- Information Transfer

**New Contribution:**
Adapts the information transfer method by using the ORAM's computational indistinguishability property. An entropy argument on a randomized input sequence forces a high cost, which must carry over to all other sequences to maintain security, thereby strengthening the original Goldreich-Ostrovsky lower bound by removing the 'balls-in-bins' and statistical security assumptions.

**Dependencies:**
    - **Technique:** Information Transfer
    - **Origin paper:** Pătraşcu and Demaine, 2006
    - **Named in:** Pătraşcu and Demaine, 2006
    - **How used:** The core proof framework, which assigns memory accesses to nodes in an operation tree. The paper's contribution is a novel way to force a large number of accesses to be assigned to each node.
    - **Technique:** ORAM definition and original lower bound
    - **Origin paper:** Goldreich and Ostrovsky, 1996
    - **Named in:** Goldreich and Ostrovsky, 1996
    - **How used:** Provided the foundational problem and the original, more restricted, lower bound that this work strengthens.
    - **Technique:** Online ORAM definition
    - **Origin paper:** Boyle and Naor, 2016
    - **Named in:** Boyle and Naor, 2016
    - **How used:** Defined the specific 'online' model of ORAM that this paper proves a lower bound for, highlighting the shortcomings of previous bounds.
    - **Technique:** Cell-Probe Model
    - **Origin paper:** Yao, 1981
    - **Named in:** Yao, 1981
    - **How used:** The underlying computational model which is extended to an 'oblivious' version to capture client-side memory and security guarantees.

**Lower Bound:**
$\Omega(\log n)$ bandwidth overhead (more precisely $\Omega(\log(nr/m)$))

