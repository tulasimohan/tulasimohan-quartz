---
title: "Near-optimal fully-dynamic graph connectivity"
authors: ['M. Thorup']
year: 2000
techniques: ['N/A (algorithmic upper bound, not a lower-bound proof)']
problems: ['Fully-dynamic graph connectivity']
---

## Near-optimal fully-dynamic graph connectivity

**Authors:**
- M. Thorup

**Year:** 2000

**Model:** Pointer machine (algorithm); Cell-probe (for optimality context)

**Problems Studied:**
- Fully-dynamic graph connectivity

**Techniques Used:**
- N/A (algorithmic upper bound, not a lower-bound proof)

**New Contribution:**
A near-optimal algorithm for fully-dynamic graph connectivity, with update time $O(\log n (\log \log n)$^3) and query time $O(\log n / \log \log \log n)$. The contribution is a new data structure, not a new lower-bound technique.

**Dependencies:**
    - **Technique:** Cell-probe lower bound for dynamic connectivity
    - **Origin paper:** Fredman and Henzinger (1995), and independently Miltersen et al. (1995)
    - **Named in:** N/A
    - **How used:** The paper's algorithm provides an upper bound that nearly matches this existing lower bound, thereby establishing the algorithm's near-optimality.

**Lower Bound:**
N/A (proves an upper bound)

