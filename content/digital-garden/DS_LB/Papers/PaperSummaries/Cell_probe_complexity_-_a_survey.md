---
title: "Cell probe complexity - a survey"
authors: ['Peter Bro Miltersen']
year: 1999
techniques: ['Extremal Combinatorics (e.g., Sunflower Lemma)', 'Communication Complexity', 'Chronogram Method', "Fredman's 'which-side' technique"]
problems: ['Survey of static and dynamic data structure problems (membership, predecessor, rank, dynamic connectivity, etc.)']
---

## Cell probe complexity - a survey

**Authors:**
- Peter Bro Miltersen

**Year:** 1999

**Model:** cell-probe model

**Problems Studied:**
- Survey of static and dynamic data structure problems (membership, predecessor, rank, dynamic connectivity, etc.)

**Techniques Used:**
- Extremal Combinatorics (e.g., Sunflower Lemma)
- Communication Complexity
- Chronogram Method
- Fredman's 'which-side' technique

**New Contribution:**
A survey that synthesizes and categorizes the known techniques for proving lower bounds in the cell-probe model, providing a unified overview of the field.

**Dependencies:**
    - **Technique:** Cell-probe model (modern formulation)
    - **Origin paper:** Fredman (1978) for dynamic problems, Yao (1981) for static problems
    - **Named in:** This survey and others
    - **How used:** The paper is a survey of results within this model.
    - **Technique:** Chronogram method
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** Surveyed as a major technique for proving dynamic lower bounds (e.g., for dynamic rank).
    - **Technique:** Communication complexity reduction
    - **Origin paper:** Ajtai (1988)
    - **Named in:** Later papers, including Miltersen et al. (1998)
    - **How used:** Surveyed as a major technique for proving static and dynamic lower bounds (e.g., for predecessor).
    - **Technique:** Sunflower Lemma
    - **Origin paper:** Erdös and Rado
    - **Named in:** Erdös and Rado
    - **How used:** Used as an example of an extremal combinatorial argument to prove a lower bound for the 'Were-you-last?' game.

**Lower Bound:**
This is a survey paper and reports many bounds. For the introductory example ('Were-you-last?' game), it shows a lower bound of $\Omega(\log m / \log \log m)$.

