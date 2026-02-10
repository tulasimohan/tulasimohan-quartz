---
title: "Dynamic Integer Sets with Optimal Rank, Select, and Predecessor Search"
authors: ['Mihai Patrascu', 'Mikkel Thorup']
year: 2014
techniques: ['Dynamic Fusion Trees', 'Fusion Nodes', "Matching with Don't Cares"]
problems: ['Dynamic integer sets supporting insert, delete, predecessor, successor, rank, and select.']
---

## Dynamic Integer Sets with Optimal Rank, Select, and Predecessor Search

**Authors:**
- Mihai Patrascu
- Mikkel Thorup

**Year:** 2014

**Model:** word RAM

**Problems Studied:**
- Dynamic integer sets supporting insert, delete, predecessor, successor, rank, and select.

**Techniques Used:**
- Dynamic Fusion Trees
- Fusion Nodes
- Matching with Don't Cares

**New Contribution:**
Resolves an open problem from Ajtai et al. (1983) by creating a fully dynamic, implementable data structure on the word RAM for small sets using 'dynamic fusion nodes'. This is extended to larger sets with a dynamic fusion tree that achieves optimal time complexity for rank, select, and predecessor operations.

**Dependencies:**
    - **Technique:** Fusion Trees
    - **Origin paper:** Fredman and Willard, 'Surpassing the information theoretic bound with fusion trees', STOC 1990
    - **Named in:** Fredman and Willard, STOC 1990
    - **How used:** The core concept of using word-level parallelism and key compression is extended to be fully dynamic.
    - **Technique:** Constant-time small set operations (cell-probe)
    - **Origin paper:** Ajtai, Komlós, and Fredman, 'Hash functions for priority queues', FOCS 1983
    - **Named in:** Ajtai, Komlós, and Fredman, FOCS 1983
    - **How used:** The paper provides the first constructive word RAM solution to the problem posed and solved non-constructively in the cell-probe model by Ajtai et al.
    - **Technique:** Information Transfer Lower Bound
    - **Origin paper:** Fredman and Saks, 'The cell probe complexity of dynamic data structures', STOC 1989
    - **Named in:** Fredman and Saks, STOC 1989 (technique); later named 'chronogram method' by Pătraşcu and Demaine, STOC 2004
    - **How used:** The paper's upper bound is shown to be tight by matching the lower bound established by this work for the dynamic rank/select problem.
    - **Technique:** Rank/Select augmentation in a tree
    - **Origin paper:** Dietz, 'Optimal algorithms for list indexing and subset rank', WADS 1989
    - **Named in:** Dietz, WADS 1989
    - **How used:** The techniques for maintaining rank and select information are integrated into the dynamic fusion tree structure.

**Lower Bound:**
$O(\log n / \log w)$

