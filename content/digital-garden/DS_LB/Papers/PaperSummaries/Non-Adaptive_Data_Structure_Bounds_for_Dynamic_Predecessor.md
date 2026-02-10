---
title: "Non-Adaptive Data Structure Bounds for Dynamic Predecessor"
authors: ['Joseph Boninger', 'Joshua Brody', 'Owen Kephart']
year: 2018
techniques: ['Iterative pigeonhole principle with an encoding argument', 'Standard encoding argument']
problems: ['Dynamic Predecessor Search']
---

## Non-Adaptive Data Structure Bounds for Dynamic Predecessor

**Authors:**
- Joseph Boninger
- Joshua Brody
- Owen Kephart

**Year:** 2018

**Model:** cell-probe

**Problems Studied:**
- Dynamic Predecessor Search

**Techniques Used:**
- Iterative pigeonhole principle with an encoding argument
- Standard encoding argument

**New Contribution:**
Provides the first lower bounds for dynamic predecessor search in the non-adaptive update model (a model weaker than memoryless but stronger than fully adaptive). The main technical contribution is a novel iterative argument that combines the pigeonhole principle with an encoding argument to show an exponential gap between adaptive and non-adaptive structures for this problem.

**Dependencies:**
    - **Technique:** Study of non-adaptive data structures
    - **Origin paper:** Brody and Larsen - 2015 - Adapt or Die Polynomial Lower Bounds for Non-Adaptive Dynamic Data Structures
    - **Named in:** Brody and Larsen - 2015
    - **How used:** This paper continues the line of inquiry started by Brody and Larsen, extending the lower bounds to the case of non-adaptive updates, whereas the original paper focused on non-adaptive queries or more restricted memoryless updates.
    - **Technique:** Cell-probe model
    - **Origin paper:** Yao - 1981 - Should tables be sorted?
    - **Named in:** Yao - 1981
    - **How used:** The paper's lower bounds are proven in the standard cell-probe model of computation.
    - **Technique:** Encoding argument
    - **Origin paper:** Classic information theory
    - **Named in:** N/A
    - **How used:** A standard encoding argument is used to prove the lower bound for the simpler memoryless case. A more complex, novel encoding argument is the core of the main technical lemma for the non-adaptive case.

**Lower Bound:**
For non-adaptive structures, max($t_q$, $t_u$) = $\Omega((n \log m)$ / (w \log w)) for n < w/2 and $\Omega(\log m / \log w)$ for n \geq w/2. For memoryless structures, max($t_q$, $t_u$) \geq m/w.

