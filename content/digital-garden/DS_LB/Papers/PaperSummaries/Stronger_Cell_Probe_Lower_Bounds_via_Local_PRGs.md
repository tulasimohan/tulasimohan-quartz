---
title: "Stronger Cell Probe Lower Bounds via Local PRGs"
authors: ['Oliver Korten', 'Toniann Pitassi', 'Russell Impagliazzo']
year: 2025
techniques: ['Derandomizing semirandom CSP refutations', 'Connection to cryptanalysis of NC0 PRGs', 'Kikuchi Matrix method']
problems: ['Static data structure lower bounds', 'NC0 range avoidance', 'Polynomial evaluation']
---

## Stronger Cell Probe Lower Bounds via Local PRGs

**Authors:**
- Oliver Korten
- Toniann Pitassi
- Russell Impagliazzo

**Year:** 2025

**Model:** cell-probe

**Problems Studied:**
- Static data structure lower bounds
- NC0 range avoidance
- Polynomial evaluation

**Techniques Used:**
- Derandomizing semirandom CSP refutations
- Connection to cryptanalysis of NC0 PRGs
- Kikuchi Matrix method

**New Contribution:**
Provides a quadratic improvement to static cell probe lower bounds by adapting techniques from semirandom CSP refutation. Establishes a tight correspondence between data structure lower bounds, NC0 range avoidance, and the cryptanalysis of local PRGs.

**Dependencies:**
    - **Technique:** Cell Sampling
    - **Origin paper:** Siegel - 1989 - On universal classes of fast high performance hash functions...
    - **Named in:** Later works (e.g., PTW10, Lar12)
    - **How used:** The paper's results surpass the long-standing barrier set by bounds based on cell sampling.
    - **Technique:** Semirandom CSP Refutation Model
    - **Origin paper:** Feige - 2007 - Refuting smoothed 3cnf formulas
    - **Named in:** Feige - 2007 - Refuting smoothed 3cnf formulas
    - **How used:** The core proof strategy is to adapt modern algorithms for refuting semirandom CSPs to the data structure context.
    - **Technique:** Kikuchi Matrix Method
    - **Origin paper:** Wein, Alaoui, and Moore - 2019 - The kikuchi hierarchy and tensor pca
    - **Named in:** Wein, Alaoui, and Moore - 2019
    - **How used:** A specific construction from CSP refutation literature used to build the lower bound argument.
    - **Technique:** Natural Proofs Barrier
    - **Origin paper:** Razborov and Rudich - 1997 - Natural proofs
    - **Named in:** Razborov and Rudich - 1997
    - **How used:** The paper contextualizes its results and potential for future improvements in relation to the natural proofs barrier for data structure lower bounds.

**Lower Bound:**
S >= (N^2 * (\log M)^(1-epsilon))^(1/t - $O(w)$)

