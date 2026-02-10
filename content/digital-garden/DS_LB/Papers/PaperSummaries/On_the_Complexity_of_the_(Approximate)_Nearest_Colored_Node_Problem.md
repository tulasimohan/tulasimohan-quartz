---
title: "On the Complexity of the (Approximate) Nearest Colored Node Problem"
authors: ['Maximilian Probst']
year: 2018
techniques: ['Reduction from Colored Predecessor']
problems: ['Static (Approximate) Nearest Colored Node Problem']
---

## On the Complexity of the (Approximate) Nearest Colored Node Problem

**Authors:**
- Maximilian Probst

**Year:** 2018

**Model:** cell-probe

**Problems Studied:**
- Static (Approximate) Nearest Colored Node Problem

**Techniques Used:**
- Reduction from Colored Predecessor

**New Contribution:**
Extends the lower bound for the exact nearest colored node problem to the approximate version, showing that the hardness holds even for a polylogarithmic approximation factor by adapting the reduction from the Colored Predecessor problem.

**Dependencies:**
    - **Technique:** Reduction from Colored Predecessor to Nearest Colored Node
    - **Origin paper:** Gawrychowski et al. (2016)
    - **Named in:** Gawrychowski et al. (2016)
    - **How used:** The paper adapts the reduction for the exact problem to the approximate case, forming the basis of its lower bound proof.
    - **Technique:** Hardness of Colored Predecessor
    - **Origin paper:** Pătraşcu and Thorup (2006, 2007)
    - **Named in:** Pătraşcu and Thorup (2006, 2007)
    - **How used:** This provides the underlying hard problem from which the reduction starts.

**Lower Bound:**
$\Omega(\log \sigma / (\log(S/n)$ + \log \log n)) for $O(poly\log(n)$)-approximation

