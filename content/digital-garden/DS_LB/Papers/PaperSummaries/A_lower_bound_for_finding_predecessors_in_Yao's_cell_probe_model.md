---
title: "A lower bound for finding predecessors in Yao's cell probe model"
authors: ['M. Ajtai']
year: 1988
techniques: ['Recursive reduction on the number of probes', 'Probabilistic method']
problems: ['Predecessor search']
---

## A lower bound for finding predecessors in Yao's cell probe model

**Authors:**
- M. Ajtai

**Year:** 1988

**Model:** cell-probe

**Problems Studied:**
- Predecessor search

**Techniques Used:**
- Recursive reduction on the number of probes
- Probabilistic method

**New Contribution:**
Proved the first super-constant lower bound for the predecessor problem, showing that Willard's $O(\log \log q)$ algorithm is optimal. The core contribution is the novel recursive reduction proof technique.

**Dependencies:**
    - **Technique:** Cell-probe model
    - **Origin paper:** A. Yao, 'Should tables be sorted', 1981
    - **Named in:** A. Yao, 'Should tables be sorted', 1981
    - **How used:** The paper uses the cell-probe model as the formal framework for analyzing the data structure's complexity.
    - **Technique:** Predecessor search upper bound
    - **Origin paper:** D. E. Willard, 'logarithmic worst case range queries are possible in space $O(n)$', 1983
    - **Named in:** D. E. Willard, 'logarithmic worst case range queries are possible in space $O(n)$', 1983
    - **How used:** The paper proves a lower bound that matches the upper bound established by Willard's algorithm, proving its optimality.

**Lower Bound:**
$\Omega(\log \log q)$

