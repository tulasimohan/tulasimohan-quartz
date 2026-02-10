---
title: "Equivalence of Systematic Linear Data Structures and Matrix Rigidity"
authors: ['Sivaramakrishnan Natarajan Ramamoorthy', 'Cyrus Rashtchian']
year: 2020
techniques: ['Direct equivalence proof', 'Cell sampling']
problems: ['Inner product, vector-matrix-vector product']
---

## Equivalence of Systematic Linear Data Structures and Matrix Rigidity

**Authors:**
- Sivaramakrishnan Natarajan Ramamoorthy
- Cyrus Rashtchian

**Year:** 2020

**Model:** Systematic linear model, cell-probe model, communication complexity

**Problems Studied:**
- Inner product, vector-matrix-vector product

**Techniques Used:**
- Direct equivalence proof
- Cell sampling

**New Contribution:**
The paper establishes a direct, two-way equivalence between the hardness of query problems in the systematic linear data structure model and the rigidity of the query matrix. This provides a new path to constructing explicit rigid matrices. It also provides an improved cell-probe lower bound for the vector-matrix-vector problem in the high-error regime.

**Dependencies:**
    - **Technique:** Rigid sets
    - **Origin paper:** Alon, Panigrahy, and Yekhanin (2009)
    - **Named in:** Alon, Panigrahy, and Yekhanin (2009)
    - **How used:** The paper's core equivalence result is built upon the notion of rigid sets, showing that a query set is rigid if and only if the corresponding inner product problem is hard in the systematic linear model.
    - **Technique:** Connection between data structures and rigidity
    - **Origin paper:** Dvir, Golovnev, and Weinstein (2019)
    - **Named in:** Dvir, Golovnev, and Weinstein (2019)
    - **How used:** This paper strengthens the connection, making it an explicit two-way equivalence, whereas the prior work was a one-way implication that yielded non-explicit rigid matrices.
    - **Technique:** Cell sampling
    - **Origin paper:** Pătraşcu and Thorup (2011), Larsen (2012)
    - **Named in:** Pătraşcu and Thorup (2011), Larsen (2012)
    - **How used:** A variant of the cell sampling technique is used to prove a new cell-probe lower bound for the vector-matrix-vector problem.

**Lower Bound:**
For the vector-matrix-vector problem, T(Y,r) >= n^(3/2) / (128 * max(sqrt(n), r)). For the cell-probe model, t = $\Omega(\sqrtn)$ in the linear space regime for the uMv problem.

