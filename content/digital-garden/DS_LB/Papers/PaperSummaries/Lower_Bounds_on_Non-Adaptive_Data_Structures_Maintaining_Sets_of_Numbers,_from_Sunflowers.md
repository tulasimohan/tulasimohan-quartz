---
title: "Lower Bounds on Non-Adaptive Data Structures Maintaining Sets of Numbers, from Sunflowers"
authors: ['Sivaramakrishnan Natarajan Ramamoorthy', 'Anup Rao', 'Rocco A. Servedio']
year: 2018
techniques: ['Sunflower Lemma', 'Encoding/Information-transfer argument', 'Chronogram technique']
problems: ['dynamic median', 'dynamic minimum', 'dynamic predecessor search']
---

## Lower Bounds on Non-Adaptive Data Structures Maintaining Sets of Numbers, from Sunflowers

**Authors:**
- Sivaramakrishnan Natarajan Ramamoorthy
- Anup Rao
- Rocco A. Servedio

**Year:** 2018

**Model:** cell-probe (non-adaptive)

**Problems Studied:**
- dynamic median
- dynamic minimum
- dynamic predecessor search

**Techniques Used:**
- Sunflower Lemma
- Encoding/Information-transfer argument
- Chronogram technique

**New Contribution:**
The paper provides the first cell-probe lower bounds for non-adaptive data structures that compute the median and minimum. It leverages the Sunflower Lemma to show that the non-adaptive constraint on memory access patterns creates an information bottleneck. If an operation were too fast, the memory cells accessed for a sequence of operations would form a large 'sunflower', whose core could be used to encode an amount of information that exceeds its storage capacity (w * |core| bits).

**Dependencies:**
    - **Technique:** Sunflower Lemma
    - **Origin paper:** Erdős and Rado - Intersection theorems for systems of sets (1960)
    - **Named in:** Erdős and Rado (1960)
    - **How used:** The main combinatorial tool used to force a structural property (the existence of a flower) on the memory access patterns, which then leads to a contradiction via an encoding argument.
    - **Technique:** Chronogram
    - **Origin paper:** Fredman and Saks - The cell probe complexity of dynamic data structures (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** Mentioned as a related, powerful technique for general dynamic data structure lower bounds, and used in some of the paper's own results.

**Lower Bound:**
For non-adaptive predecessor search: t_pred > $\Omega(\log n / (\log \log n + \log w)$) or the insertion time t_ins must be polynomial in n.

