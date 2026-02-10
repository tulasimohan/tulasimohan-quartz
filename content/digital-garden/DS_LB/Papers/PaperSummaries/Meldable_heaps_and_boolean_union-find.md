---
title: Meldable heaps and boolean union-find
authors:
  - Haim Kaplan, Nira Shafrir, Robert E. Tarjan
year:
techniques:
  - Reduction from Boolean Union-Find to Meldable Heaps
  - Lower bounds for classical Union-Find
problems:
  - "Meldable Heaps (modified operations: decrease-key, delete without heap parameter), Boolean Union-Find (union, find as binary predicate)."
---

## Meldable heaps and boolean union-find

**Authors:**
- Haim Kaplan, Nira Shafrir, Robert E. Tarjan

**Year:** 

**Model:** Cell Probe

**Problems Studied:**
- Meldable Heaps (modified operations: decrease-key, delete without heap parameter), Boolean Union-Find (union, find as binary predicate).

**Techniques Used:**
- Reduction from Boolean Union-Find to Meldable Heaps, Lower bounds for classical Union-Find.

**New Contribution:**
The paper shows that for modified meldable heaps, one of the operations (find-min, decrease-key, or meld) must take non-constant time, contrasting with the original data type. It introduces Boolean Union-Find as a weaker version of Union-Find and proves that lower bounds for classical Union-Find also hold for Boolean Union-Find.

