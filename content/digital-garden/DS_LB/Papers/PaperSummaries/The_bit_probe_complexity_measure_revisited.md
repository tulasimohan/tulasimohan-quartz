---
title: "The bit probe complexity measure revisited"
authors: ['Peter Bro Miltersen']
year: 1993
techniques: ['Reduction from communication complexity', 'Rank lower bound on communication matrix']
problems: ["General static data structure problems, with a focus on the 'full problem' and the equality function."]
---

## The bit probe complexity measure revisited

**Authors:**
- Peter Bro Miltersen

**Year:** 1993

**Model:** bit-probe

**Problems Studied:**
- General static data structure problems, with a focus on the 'full problem' and the equality function.

**Techniques Used:**
- Reduction from communication complexity
- Rank lower bound on communication matrix

**New Contribution:**
Formalizes a generic reduction from two-way communication complexity lower bounds to bit-probe lower bounds, showing C^b(f) \geq C2(f) / (floor(\log b) + 1).

**Dependencies:**
    - **Technique:** Bit-probe model
    - **Origin paper:** Elias and Flower (1975)
    - **Named in:** Elias and Flower (1975)
    - **How used:** The paper is a study of the properties of this specific model.
    - **Technique:** Cell-probe model
    - **Origin paper:** Yao (1981)
    - **Named in:** Yao (1981)
    - **How used:** The paper notes that the bit-probe model is a specific instance of the more general cell-probe model.
    - **Technique:** Communication complexity lower bounds
    - **Origin paper:** Yao (1979)
    - **Named in:** Yao (1979)
    - **How used:** The paper's main technique is a reduction from communication complexity to prove bit-probe lower bounds.
    - **Technique:** Rank method for communication lower bounds
    - **Origin paper:** Mehlhorn and Schmidt (1982)
    - **Named in:** Mehlhorn and Schmidt (1982)
    - **How used:** Used to establish a concrete lower bound on the communication complexity of the function, which is then translated to a bit-probe bound.

**Lower Bound:**
C^b(f) \geq C2(f) / (floor(\log b) + 1)

