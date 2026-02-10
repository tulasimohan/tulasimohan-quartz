---
title: "Lower Bounds for Oblivious Near-Neighbor Search"
authors: ['Kasper Green Larsen', 'Tal Malkin', 'Omri Weinstein', 'Kevin Yeo']
year: 2019
techniques: ['chronogram', 'cell sampling']
problems: ['dynamic approximate-near-neighbor search (ANN)']
---

## Lower Bounds for Oblivious Near-Neighbor Search

**Authors:**
- Kasper Green Larsen
- Tal Malkin
- Omri Weinstein
- Kevin Yeo

**Year:** 2019

**Model:** oblivious cell-probe

**Problems Studied:**
- dynamic approximate-near-neighbor search (ANN)

**Techniques Used:**
- chronogram
- cell sampling

**New Contribution:**
The paper adapts the chronogram and cell-sampling techniques to the oblivious cell-probe model. It introduces a geometric partitioning trick to make the chronogram method work with the local sensitivity of ANN queries and uses a novel information-theoretic argument (a 'reverse Pinsker inequality') to handle information leakage from memory access patterns, making cell-sampling viable in a dynamic oblivious setting.

**Dependencies:**
    - **Technique:** chronogram
    - **Origin paper:** Fredman and Saks, 'The cell probe complexity of dynamic data structures' (1989)
    - **Named in:** Fredman and Saks, 'The cell probe complexity of dynamic data structures' (1989)
    - **How used:** The paper uses a 'geometric variation' of the chronogram method to partition updates into epochs, creating a hard distribution for the lower bound.
    - **Technique:** cell sampling
    - **Origin paper:** Panigrahy, Talwar, and Wieder, 'Lower bounds on near neighbor search via metric expansion' (2010)
    - **Named in:** Panigrahy, Talwar, and Wieder, 'Lower bounds on near neighbor search via metric expansion' (2010)
    - **How used:** The paper combines cell sampling with the chronogram method. It uses a new information-theoretic argument to simplify the original technique and adapt it to the dynamic, oblivious setting where memory cells can be overwritten.
    - **Technique:** oblivious cell-probe model
    - **Origin paper:** Larsen and Nielsen, 'Yes, there is an oblivious RAM lower bound!' (2018)
    - **Named in:** Larsen and Nielsen, 'Yes, there is an oblivious RAM lower bound!' (2018)
    - **How used:** The entire lower bound is proven within this model, which extends Yao's (1981) cell-probe model with a formal definition of statistical obliviousness for memory access patterns.

**Lower Bound:**
$\Omega(d*\log(n)$/(\log(\log(n))^2))

