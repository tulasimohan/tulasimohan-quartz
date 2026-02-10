---
title: "Tighter Lower Bounds for Nearest Neighbor Search and Related Problems in the Cell Probe Model"
authors: ['Omer Barkol', 'Yuval Rabani']
year: 2002
techniques: ['Reduction to asymmetric communication complexity', 'Richness technique']
problems: ['Nearest Neighbor Search (NNS) in the Hamming cube']
---

## Tighter Lower Bounds for Nearest Neighbor Search and Related Problems in the Cell Probe Model

**Authors:**
- Omer Barkol
- Yuval Rabani

**Year:** 2002

**Model:** cell-probe

**Problems Studied:**
- Nearest Neighbor Search (NNS) in the Hamming cube

**Techniques Used:**
- Reduction to asymmetric communication complexity
- Richness technique

**New Contribution:**
Improves the lower bound for NNS in the Hamming cube from $\Omega(\log d)$ to $\Omega(d/\log n)$ by showing that for a specific choice of the distance parameter λ, the communication matrix of the complement λ-neighbor problem avoids large monochromatic rectangles. This is achieved by analyzing the statistical independence of distances from a random database point to two faraway query points.

**Dependencies:**
    - **Technique:** Cell-probe model
    - **Origin paper:** Yao, 'Should tables be sorted?', 1981
    - **Named in:** Yao, 1981
    - **How used:** The paper proves lower bounds in this model of computation.
    - **Technique:** Reduction from cell-probe to communication complexity
    - **Origin paper:** Miltersen, 'Lower bounds for union-split-find related problems on random access machines', 1994
    - **Named in:** Miltersen, 1994
    - **How used:** To translate the cell-probe problem into a two-party communication problem that can be analyzed.
    - **Technique:** Richness technique
    - **Origin paper:** Miltersen, Nisan, Safra, and Wigderson, 'On data structures and asymmetric communication complexity', 1995
    - **Named in:** Miltersen et al., 1995
    - **How used:** As the core engine to prove the lower bound on the communication complexity of the λ-neighbor problem.

**Lower Bound:**
$\Omega(d/\log n)$ query time for NNS in the Hamming cube, given polynomial space. More generally, a tradeoff of s = 2^$\Omega(d/t)$ or b = n^$\Omega(1)$/t for space s, word size b, and time t.

