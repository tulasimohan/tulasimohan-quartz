---
title: "Randomization does not help searching predecessors"
authors: ['Mihai Pătraşcu', 'Mikkel Thorup']
year: 2007
techniques: ['Randomized Cell-Probe Elimination']
problems: ['static predecessor search', '2-dimensional range queries', 'approximate nearest neighbor search']
---

## Randomization does not help searching predecessors

**Authors:**
- Mihai Pătraşcu
- Mikkel Thorup

**Year:** 2007

**Model:** cell-probe

**Problems Studied:**
- static predecessor search
- 2-dimensional range queries
- approximate nearest neighbor search

**Techniques Used:**
- Randomized Cell-Probe Elimination

**New Contribution:**
Extends the deterministic 'cell-probe elimination' technique from Pătraşcu and Thorup (2006) to randomized algorithms. It shows that for the predecessor problem, the lower bounds match the deterministic case, making randomization provably unhelpful. The main novelty is handling the interplay of silent errors and query rejects in the randomized setting.

**Dependencies:**
    - **Technique:** First superconstant lower bound for predecessor search
    - **Origin paper:** Ajtai (1988)
    - **Named in:** N/A
    - **How used:** The ultimate origin of the proof strategy.
    - **Technique:** Round Elimination Lemma
    - **Origin paper:** Miltersen, Nisan, Safra, Wigderson (1995/1998)
    - **Named in:** Miltersen, Nisan, Safra, Wigderson (1995/1998)
    - **How used:** Formalized Ajtai's proof into a reusable communication complexity tool, which inspired the technique in this paper.
    - **Technique:** Cell-Probe Elimination (Deterministic)
    - **Origin paper:** Pătraşcu and Thorup (2006)
    - **Named in:** Pătraşcu and Thorup (2006)
    - **How used:** The direct predecessor technique. It was the first to prove a bound higher than communication complexity for this problem. This paper adapts it for randomization.

**Lower Bound:**
$\Omega(\log \log U)$ for predecessor search with near-linear space, matching the van Emde Boas upper bound. A tight trade-off for all space parameters is shown.

