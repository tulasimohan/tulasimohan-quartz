---
title: "The cell probe complexity of succinct data structures"
authors: ['Anna Gál', 'Peter Bro Miltersen']
year: 2007
techniques: ['Information Transfer (via Error-Correcting Codes)', 'Sunflower Lemma', 'Reduction from Communication Complexity']
problems: ['Polynomial Evaluation', 'Prefix Sum', 'Substring Search']
---

## The cell probe complexity of succinct data structures

**Authors:**
- Anna Gál
- Peter Bro Miltersen

**Year:** 2007

**Model:** cell-probe (bit probe)

**Problems Studied:**
- Polynomial Evaluation
- Prefix Sum
- Substring Search

**Techniques Used:**
- Information Transfer (via Error-Correcting Codes)
- Sunflower Lemma
- Reduction from Communication Complexity

**New Contribution:**
The paper proves strong lower bounds for succinct data structures (low redundancy r), which was a relatively new focus. It introduces a novel proof technique for cell-probe lower bounds based on the Sunflower Lemma and a new 'balance' parameter. It also adapts existing communication complexity arguments to the systematic cell-probe model.

**Dependencies:**
    - **Technique:** Information Transfer / Coding Theory Argument
    - **Origin paper:** Classic technique, but applied here in a novel way to the succinct regime. The underlying coding theory (e.g., Reed-Solomon codes) is much older.
    - **Named in:** N/A (General technique name)
    - **How used:** Shows that an efficient data structure for polynomial evaluation would violate the list-decoding properties of Reed-Solomon codes.
    - **Technique:** Sunflower Lemma
    - **Origin paper:** Erdős and Rado, 'Intersection theorems for systems of sets' (1960)
    - **Named in:** Erdős and Rado, 'Intersection theorems for systems of sets' (1960)
    - **How used:** Used to find a specific combinatorial structure in the data structure's access patterns, forcing a lower bound for problems with the 'balance' property.
    - **Technique:** Reduction from Communication Complexity
    - **Origin paper:** Nisan, Rudich, and Saks, 'Products and Help Bits in Decision Trees' (1999)
    - **Named in:** N/A (General technique name)
    - **How used:** The lower bound for systematic Prefix Sum is shown to be implicit in this prior work on decision tree complexity.

**Lower Bound:**
(r + 1)t > $\Omega(n/\log n)$ for Polynomial Evaluation, and t = $\Theta(n/(r+1)$) for systematic Prefix Sum.

