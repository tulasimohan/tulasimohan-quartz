---
title: "Don't rush into a union: take time to find your roots"
authors: ['Mihai Pătraşcu', 'Mikkel Thorup']
year: 2011
techniques: ['communication complexity reduction', 'information transfer']
problems: ['incremental connectivity', 'fully-dynamic connectivity', 'union-find']
---

## Don't rush into a union: take time to find your roots

**Authors:**
- Mihai Pătraşcu
- Mikkel Thorup

**Year:** 2011

**Model:** cell-probe

**Problems Studied:**
- incremental connectivity
- fully-dynamic connectivity
- union-find

**Techniques Used:**
- communication complexity reduction
- information transfer

**New Contribution:**
Demonstrates a 'threshold phenomenon' where an update time slightly below the $O(lgn/lglgn)$ barrier for union-find forces an explosive, near-linear query time. This is shown by proving that if updates are too fast to find tree roots, the data structure cannot organize information effectively, creating a communication bottleneck in the corresponding communication game.

**Dependencies:**
    - **Technique:** reduction to communication complexity
    - **Origin paper:** Fredman and Saks, 'The cell probe complexity of dynamic data structures', STOC 1989
    - **Named in:** Fredman and Saks, 1989
    - **How used:** The paper's core argument is a reduction to a two-player communication game where one player (Alice) knows recent updates and the other (Bob) must answer queries. The hard input distribution is explicitly based on the Fredman-Saks construction. A lower bound on the communication required proves the lower bound on the data structure's cell-probe complexity.

**Lower Bound:**
For incremental connectivity, $t_u$ = o(lgn/lglgn) implies $t_q$ >= n^(1-o(1)). For fully dynamic connectivity, $t_u$ = o(lgn) implies $t_q$ >= n^(1-o(1)).

