---
title: "Amortized Dynamic Cell-Probe Lower Bounds from Four-Party Communication"
authors: ['Omri Weinstein', 'Huacheng Yu']
year: 2016
techniques: ['Reduction to communication complexity', 'Four-party asymmetric non-deterministic communication (4ANC) model']
problems: ['Dynamic 2D weighted orthogonal range counting (2D-ORC)']
---

## Amortized Dynamic Cell-Probe Lower Bounds from Four-Party Communication

**Authors:**
- Omri Weinstein
- Huacheng Yu

**Year:** 2016

**Model:** cell-probe

**Problems Studied:**
- Dynamic 2D weighted orthogonal range counting (2D-ORC)

**Techniques Used:**
- Reduction to communication complexity
- Four-party asymmetric non-deterministic communication (4ANC) model

**New Contribution:**
Introduces the 4ANC communication model, featuring one trusted and one untrusted prover, to enable fast, error-preserving simulations of randomized data structures. This overcomes the limitations of prior two-party communication models and allows for proving strong amortized lower bounds for structures with exponentially small error probability, establishing a 'sharp threshold' phenomenon.

**Dependencies:**
    - **Technique:** Cell-probe model
    - **Origin paper:** Yao - 1981 - Should tables be sorted?
    - **Named in:** Yao - 1981 - Should tables be sorted?
    - **How used:** The paper proves lower bounds in this model.
    - **Technique:** Chronogram method
    - **Origin paper:** Fredman and Saks - 1989 - The cell probe complexity of dynamic data structures
    - **Named in:** Fredman and Saks - 1989 - The cell probe complexity of dynamic data structures
    - **How used:** The paper's techniques are an evolution of methods that combined chronograms with other ideas.
    - **Technique:** Cell-sampling
    - **Origin paper:** Pătraşcu and Thorup - 2010 - Cell-Probe Lower Bounds for Succinct Partial Sums
    - **Named in:** Pătraşcu and Thorup - 2010 - Cell-Probe Lower Bounds for Succinct Partial Sums
    - **How used:** The work builds on Larsen's (2012) technique, which integrated cell-sampling into the chronogram framework.
    - **Technique:** Reduction to non-deterministic communication complexity
    - **Origin paper:** Pătraşcu and Thorup - 2011 - Don't rush into a union take time to find your roots
    - **Named in:** Pătraşcu and Thorup - 2011 - Don't rush into a union take time to find your roots
    - **How used:** The paper's 4ANC model is a more powerful and specialized version of the two-party non-deterministic model introduced in this prior work.

**Lower Bound:**
$\Omega(n * (\log n / \log \log n)$^2) total cell probes for n operations with exponentially small success probability.

