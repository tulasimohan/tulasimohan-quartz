---
title: "Tight cell probe bounds for succinct Boolean matrix-vector multiplication"
authors: ['Diptarka Chakraborty', 'Lior Kamma', 'Kasper Green Larsen']
year: 2018
techniques: ['Information transfer (encoding argument)']
problems: ['Succinct Boolean matrix-vector multiplication']
---

## Tight cell probe bounds for succinct Boolean matrix-vector multiplication

**Authors:**
- Diptarka Chakraborty
- Lior Kamma
- Kasper Green Larsen

**Year:** 2018

**Model:** cell-probe

**Problems Studied:**
- Succinct Boolean matrix-vector multiplication

**Techniques Used:**
- Information transfer (encoding argument)

**New Contribution:**
Provides a near-tight lower bound by developing a novel encoding argument that strengthens the standard information transfer technique for succinct data structures from tr = $\Omega(Π)$ to tr = $\Omega(Π \log m)$, where m is the number of possible queries. This is the first technique to achieve a polynomial lower bound of this form for this problem.

**Dependencies:**
    - **Technique:** Cell-probe model
    - **Origin paper:** Yao - 1981 - Should Tables Be Sorted?
    - **Named in:** Yao - 1981
    - **How used:** The fundamental model of computation for the lower bound.
    - **Technique:** Information transfer for succinct data structures
    - **Origin paper:** Gál & Miltersen - 2007 - The cell probe complexity of succinct data structures
    - **Named in:** Gál & Miltersen - 2007
    - **How used:** The paper's technique is a significant strengthening of the general information transfer method (tr=$\Omega(Π)$) established in earlier works like this.
    - **Technique:** Specific encoding argument
    - **Origin paper:** Bringmann & Larsen - 2013 - Succinct Sampling from Discrete Distributions
    - **Named in:** N/A
    - **How used:** The paper explicitly states its encoding argument is 'inspired by' the techniques in this paper.

**Lower Bound:**
tr = $\Omega(n³)$ for space redundancy r between n and n²/4, and t = $\Omega(n²)$ for r < n.

