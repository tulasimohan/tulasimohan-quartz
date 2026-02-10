---
title: "Static data structure lower bounds imply rigidity"
authors: ['Zeev Dvir', 'Alexander Golovnev', 'Omri Weinstein']
year: 2019
techniques: ['Geometric interpretation via inner/outer dimensions', 'Reduction using Locally Decodable Codes (LDCs)']
problems: ['Connection between static data structure lower bounds and matrix rigidity.']
---

## Static data structure lower bounds imply rigidity

**Authors:**
- Zeev Dvir
- Alexander Golovnev
- Omri Weinstein

**Year:** 2019

**Model:** cell-probe (group/linear model), circuit complexity

**Problems Studied:**
- Connection between static data structure lower bounds and matrix rigidity.

**Techniques Used:**
- Geometric interpretation via inner/outer dimensions
- Reduction using Locally Decodable Codes (LDCs)

**New Contribution:**
Establishes a formal equivalence between proving super-logarithmic lower bounds for static linear data structures and constructing explicit rigid matrices. This is achieved by adapting the inner/outer dimension concepts from Paturi and Pudlák (2006) and creating a new reduction from row-rigidity to global-rigidity using LDCs.

**Dependencies:**
    - **Technique:** Matrix Rigidity
    - **Origin paper:** Valiant, 1977
    - **Named in:** Valiant, 1977
    - **How used:** The target problem that data structure lower bounds are shown to imply.
    - **Technique:** Cell-Probe Model
    - **Origin paper:** Yao, 1981
    - **Named in:** Yao, 1981
    - **How used:** The general computational model for the data structure problems being studied.
    - **Technique:** Inner and Outer Dimensions
    - **Origin paper:** Paturi and Pudlák, 2006
    - **Named in:** Paturi and Pudlák, 2006
    - **How used:** A key technical tool, re-interpreted geometrically to connect the two problem domains.

**Lower Bound:**
Conditional: A t \geq \log^c(n) data structure lower bound in the linear model implies a semi-explicit construction of rigid matrices with parameters better than currently known.

