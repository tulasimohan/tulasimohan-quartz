---
title: "Linear-Space Data Structures for Range Mode Query in Arrays"
authors: ['Timothy M. Chan', 'Stephane Durocher', 'Kasper Green Larsen', 'Jason Morrison', 'Bryan T. Wilkinson']
year: 2014
techniques: ['Reduction from Boolean Matrix Multiplication', 'Reduction from the Multiphase Problem', 'Frequency-based element partitioning', 'Succinct data structures (rank/select)']
problems: ['Static and dynamic range mode query in arrays']
---

## Linear-Space Data Structures for Range Mode Query in Arrays

**Authors:**
- Timothy M. Chan
- Stephane Durocher
- Kasper Green Larsen
- Jason Morrison
- Bryan T. Wilkinson

**Year:** 2014

**Model:** Word RAM; conditional lower bounds from Boolean Matrix Multiplication and Multiphase Problem

**Problems Studied:**
- Static and dynamic range mode query in arrays

**Techniques Used:**
- Reduction from Boolean Matrix Multiplication
- Reduction from the Multiphase Problem
- Frequency-based element partitioning
- Succinct data structures (rank/select)

**New Contribution:**
Improves the query time for linear-space range mode to $O(\sqrt(n)$/\log n) by refining a previous block-based method with succinct data structure techniques. Establishes the first strong conditional lower bounds for the problem.

**Dependencies:**
    - **Technique:** Block-based data structure for range mode
    - **Origin paper:** Krizanc, Morin, and Smid - 'Range mode and range median queries on lists and trees' (2003)
    - **Named in:** Krizanc, Morin, and Smid (2003)
    - **How used:** The paper's primary data structure is a direct simplification and performance improvement of this foundational work.
    - **Technique:** Reduction from Boolean Matrix Multiplication to data structure lower bounds
    - **Origin paper:** Referenced as an observation in Greve et al. - 'Cell probe lower bounds and approximations for range mode' (2010)
    - **Named in:** N/A (Standard reduction technique)
    - **How used:** To prove a conditional trade-off between preprocessing time and query time for the static range mode problem.
    - **Technique:** Multiphase Problem Conjecture
    - **Origin paper:** Pătraşcu - 'Towards polynomial lower bounds for dynamic problems' (2010)
    - **Named in:** Pătraşcu (2010)
    - **How used:** To prove a conditional polynomial lower bound on the update or query time for the dynamic range mode problem.

**Lower Bound:**
Any range mode data structure requires either $\Omega(n^(\Omega/2))$ preprocessing time or $\Omega(n^(\Omega/2 - 1))$ query time, conditioned on the hardness of matrix multiplication (where \Omega is the matrix multiplication exponent).

