---
title: "Lower bounds for predecessor searching in the cell probe model"
authors: ['Pranab Sen', 'S. Venkatesh']
year: 2008
techniques: ['Round Elimination Lemma', 'Information Theory', 'Communication Complexity Reduction']
problems: ['Static Predecessor Searching', 'Rank Parity', 'Greater-Than']
---

## Lower bounds for predecessor searching in the cell probe model

**Authors:**
- Pranab Sen
- S. Venkatesh

**Year:** 2008

**Model:** Cell-probe model

**Problems Studied:**
- Static Predecessor Searching
- Rank Parity
- Greater-Than

**Techniques Used:**
- Round Elimination Lemma
- Information Theory
- Communication Complexity Reduction

**New Contribution:**
The paper develops a stronger, information-theoretic version of the round elimination lemma. This improved lemma is used to extend the optimal lower bounds for predecessor search to randomized and 'address-only' quantum query schemes, matching the deterministic bounds of Beame and Fich.

**Dependencies:**
    - **Technique:** Cell-probe model
    - **Origin paper:** Yao (1981)
    - **Named in:** Yao (1981)
    - **How used:** The paper studies the predecessor problem within this model.
    - **Technique:** Round Elimination Lemma
    - **Origin paper:** Miltersen, Nisan, Safra, and Wigderson (1998)
    - **Named in:** Miltersen, Nisan, Safra, and Wigderson (1998)
    - **How used:** The paper strengthens this lemma using information-theoretic arguments to prove a tighter lower bound.
    - **Technique:** Average Encoding Theorem
    - **Origin paper:** Klauck, Nayak, Ta-Shma, and Zuckerman (2001)
    - **Named in:** Klauck, Nayak, Ta-Shma, and Zuckerman (2001)
    - **How used:** This information-theoretic tool is a key component in the proof of their stronger round elimination lemma.

**Lower Bound:**
t = $\Omega(\log \log m / \log \log \log m)$ and t = $\Omega(\log n / \log \log n)$

