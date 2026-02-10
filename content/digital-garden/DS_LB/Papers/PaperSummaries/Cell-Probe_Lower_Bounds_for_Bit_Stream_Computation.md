---
title: "Cell-Probe Lower Bounds for Bit Stream Computation"
authors: ['Raphaël Clifford', 'Markus Jalsenius', 'Benjamin Sach']
year: 2016
techniques: ['lop-sided information transfer']
problems: ['Online L2-rearrangement distance in a bit stream']
---

## Cell-Probe Lower Bounds for Bit Stream Computation

**Authors:**
- Raphaël Clifford
- Markus Jalsenius
- Benjamin Sach

**Year:** 2016

**Model:** cell-probe

**Problems Studied:**
- Online L2-rearrangement distance in a bit stream

**Techniques Used:**
- lop-sided information transfer

**New Contribution:**
Introduced the 'lop-sided information transfer' technique, an adaptation of information transfer that works for problems with constant-sized alphabets (like bit streams) by using asymmetric time intervals to prove the lower bound. This provides the first non-trivial lower bounds for such problems when the cell size is large.

**Dependencies:**
    - **Technique:** information transfer
    - **Origin paper:** Pătraşcu and Demaine - Tight bounds for the partial-sums problem (SODA 2004)
    - **Named in:** Pătraşcu and Demaine - Tight bounds for the partial-sums problem (SODA 2004)
    - **How used:** The paper's 'lop-sided' technique is a direct modification of the information transfer framework, changing the relative sizes of the time intervals to handle the specific constraints of bit stream computation.
    - **Technique:** chronogram
    - **Origin paper:** Fredman and Saks - The cell probe complexity of dynamic data structures (STOC 1989)
    - **Named in:** Fredman and Saks - The cell probe complexity of dynamic data structures (STOC 1989)
    - **How used:** Mentioned as the historical predecessor to information-theoretic techniques for dynamic data structure lower bounds.

**Lower Bound:**
$\Omega(\log²n / (w\cdot\log\logn)$)

