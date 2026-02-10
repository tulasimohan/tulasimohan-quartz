---
title: "Optimal bounds for the predecessor problem and related problems"
authors: ['Paul Beame', 'Faith E. Fich']
year: 2002
techniques: ['communication complexity reduction', 'adversary argument', "Ajtai's combinatorial lemma"]
problems: ['static and dynamic predecessor']
---

## Optimal bounds for the predecessor problem and related problems

**Authors:**
- Paul Beame
- Faith E. Fich

**Year:** 2002

**Model:** cell-probe

**Problems Studied:**
- static and dynamic predecessor

**Techniques Used:**
- communication complexity reduction
- adversary argument
- Ajtai's combinatorial lemma

**New Contribution:**
The paper develops matching upper and lower bounds for the predecessor problem. The main novelty in the lower bound is the use of a more sophisticated hard distribution of inputs in the communication game framework. This refinement tightens previous bounds. The paper also presents a new data structure, inspired by the lower bound argument, that achieves this optimal time complexity.

**Dependencies:**
    - **Technique:** cell-probe model
    - **Origin paper:** Yao - 1981 - Should tables be sorted?
    - **Named in:** Yao - 1981 - Should tables be sorted?
    - **How used:** The lower bounds are proven in the cell-probe model, which is a general model for data structure lower bounds.
    - **Technique:** communication complexity game
    - **Origin paper:** Yao - 1979 - Some complexity questions related to distributive computing
    - **Named in:** Miltersen - 1994 - Lower bounds for Union-Split-Find related problems on random access machines
    - **How used:** The cell-probe algorithm is viewed as a two-party communication game between a Querier and a Responder, a technique applied to data structures by Miltersen.
    - **Technique:** combinatorial lemma for lower bounds
    - **Origin paper:** Ajtai - 1988 - A lower bound for finding predecessors in Yao's cell probe model
    - **Named in:** Ajtai - 1988 - A lower bound for finding predecessors in Yao's cell probe model
    - **How used:** A modification of a combinatorial lemma from Ajtai's 1988 paper forms the basis of the lower bound argument.
    - **Technique:** language-theoretic framework for lower bounds
    - **Origin paper:** Miltersen - 1994 - Lower bounds for Union-Split-Find related problems on random access machines
    - **Named in:** Miltersen - 1994 - Lower bounds for Union-Split-Find related problems on random access machines
    - **How used:** The lower bound is proved in a general language-theoretic framework involving 'indecisive languages' introduced by Miltersen.

**Lower Bound:**
$\Omega(min(\log \log N / \log \log \log N, \log n / \log \log n)$)

