---
title: "Randomized Approximate Nearest Neighbor Search with Limited Adaptivity"
authors: ['Mingmou Liu', 'Xiaoyin Pan', 'Yitong Yin']
year: 2016
techniques: ['Reduction to Longest Prefix Match (LPM)', 'Round elimination in communication complexity']
problems: ['Randomized approximate nearest neighbor search in d-dimensional Hamming space with limited adaptivity (k rounds of parallel memory accesses).']
---

## Randomized Approximate Nearest Neighbor Search with Limited Adaptivity

**Authors:**
- Mingmou Liu
- Xiaoyin Pan
- Yitong Yin

**Year:** 2016

**Model:** cell-probe model

**Problems Studied:**
- Randomized approximate nearest neighbor search in d-dimensional Hamming space with limited adaptivity (k rounds of parallel memory accesses).

**Techniques Used:**
- Reduction to Longest Prefix Match (LPM)
- Round elimination in communication complexity

**New Contribution:**
The paper introduces a k-round model of adaptivity for the approximate nearest neighbor problem and provides nearly tight upper and lower bounds. It adapts the round elimination technique to handle non-uniform message sizes that arise in this k-round model.

**Dependencies:**
    - **Technique:** Reduction from ANNS to Longest Prefix Match (LPM) and subsequent round-elimination proof
    - **Origin paper:** Chakrabarti and Regev (2010)
    - **Named in:** Chakrabarti and Regev (2010)
    - **How used:** The paper explicitly states its lower bound proof follows the framework from Chakrabarti and Regev (2010), modifying the parameters and analysis for the k-round setting.
    - **Technique:** Round elimination for communication protocols
    - **Origin paper:** Ajtai (1988) and Miltersen et al. (1995)
    - **Named in:** The paper cites these as the origin of the round elimination technique.
    - **How used:** This is the core proof idea, applied iteratively to the communication protocol derived from the data structure.

**Lower Bound:**
$\Omega((\log d)$^(1/k)) cell-probes for k rounds of memory accesses.

