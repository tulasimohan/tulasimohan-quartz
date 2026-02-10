---
title: "Fully Dynamic Connectivity in $O(\\log n(\\log\\log n)^2)$ Amortized Expected Time"
authors: ['Shang-En Huang', 'Dawei Huang', 'Tsvi Kopelowitz', 'Seth Pettie', 'Mikkel Thorup']
year: 2023
techniques: ['This is an upper bound paper, not a lower bound paper.', 'Hierarchical graph decomposition', 'Randomized sampling', 'Approximate counters']
problems: ['Fully Dynamic Connectivity']
---

## Fully Dynamic Connectivity in $O(\\log n(\\log\\log n)^2)$ Amortized Expected Time

**Authors:**
- Shang-En Huang
- Dawei Huang
- Tsvi Kopelowitz
- Seth Pettie
- Mikkel Thorup

**Year:** 2023

**Model:** Word RAM (algorithm); Cell-probe (lower bound context)

**Problems Studied:**
- Fully Dynamic Connectivity

**Techniques Used:**
- This is an upper bound paper, not a lower bound paper.
- Hierarchical graph decomposition
- Randomized sampling
- Approximate counters

**New Contribution:**
Presents a randomized data structure for dynamic connectivity with a near-optimal amortized expected update time of $O(\\log n(\\log\\log n)^2)$, closing the gap with known cell-probe lower bounds.

**Dependencies:**
    - **Technique:** logarithmic lower bound for dynamic connectivity
    - **Origin paper:** Pătraşcu and Demaine - 2006 - logarithmic Lower Bounds in the Cell-Probe Model
    - **Named in:** Pătraşcu and Demaine - 2006 - logarithmic Lower Bounds in the Cell-Probe Model
    - **How used:** Cited as the benchmark lower bound that the paper's upper bound aims to match.
    - **Technique:** Further lower bounds for dynamic problems
    - **Origin paper:** Pătraşcu and Thorup - 2011 - Don't rush into a union take time to find your roots
    - **Named in:** Pătraşcu and Thorup - 2011 - Don't rush into a union take time to find your roots
    - **How used:** Cited as providing context and motivation for the problem's difficulty.

**Lower Bound:**
N/A (This paper proves an upper bound)

