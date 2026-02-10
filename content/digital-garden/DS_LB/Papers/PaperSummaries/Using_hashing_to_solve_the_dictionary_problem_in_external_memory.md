
---
title: "Using hashing to solve the dictionary problem (in external memory)"
authors:
  - John Iacono
  - Mihai Pătraşcu
year: 2012
problems:
  - dictionary problem
techniques:
  - van Emde Boas layout
  - information transfer
---

'''
---
title: "Using hashing to solve the dictionary problem (in external memory)"
authors:
  - John Iacono
  - Mihai Pătraşcu
year: 2012
problems:
  - dictionary problem
techniques:
  - van Emde Boas layout
  - information transfer
---
## Using hashing to solve the dictionary problem (in external memory)

**Authors:**
- John Iacono
- Mihai Pătraşcu

**Year:** 2012

**Model:** external memory, cell-probe

**Problems Studied:**
- dictionary problem

**Techniques Used:**
- van Emde Boas layout
- information transfer

**New Contribution:**
The paper presents the first use of hashing to significantly break the comparison-based barrier for the external memory dictionary problem, achieving a logarithmic speedup in updates over buffer trees. The core innovation is a recursive data structure inspired by the van Emde Boas layout, adapted for the external memory model. A matching cell-probe lower bound is also provided, proving the optimality of the new structure.

**Dependencies:**
    - **Technique:** Buffer Tree
    - **Origin paper:** Arge (2003)
    - **Named in:** Arge (2003)
    - **How used:** The global organization of the data structure is based on the buffer tree.
    - **Technique:** van Emde Boas layout
    - **Origin paper:** van Emde Boas (1975)
    - **Named in:** van Emde Boas (1975)
    - **How used:** The core recursive gadget construction is inspired by the key-splitting strategy of the van Emde Boas layout.
    - **Technique:** Information Transfer Lower Bound
    - **Origin paper:** General technique with roots in Fredman-Saks (1989) and others.
    - **Named in:** Pătraşcu and Thorup (2007) and Verbin and Zhang (2010) are cited for specific proof elements.
    - **How used:** To prove a matching lower bound on the update/query trade-off in the cell-probe model, showing the data structure's optimality.

**Lower Bound:**
$t_q$ = $\Omega(\log n / \log(B * $t_u$)) for $t_u \leq 1 - \epsilon$
'''