---
title: "Local decodability of the Burrows-Wheeler transform"
authors: ['Sandip Sinha', 'Omri Weinstein']
year: 2019
techniques: ['Succinct augmented B-trees', 'Locally-decodable Move-to-Front (MTF) code', 'Cell-elimination (non-uniform adaptation)', 'Entropy polarization lemma']
problems: ['Succinct local decoding of BWT-compressed text and compressed pattern matching.']
---

## Local decodability of the Burrows-Wheeler transform

**Authors:**
- Sandip Sinha
- Omri Weinstein

**Year:** 2019

**Model:** word-RAM, cell-probe

**Problems Studied:**
- Succinct local decoding of BWT-compressed text and compressed pattern matching.

**Techniques Used:**
- Succinct augmented B-trees
- Locally-decodable Move-to-Front (MTF) code
- Cell-elimination (non-uniform adaptation)
- Entropy polarization lemma

**New Contribution:**
Designed a locally-decodable Move-to-Front (MTF) code, which allows for a near-quadratic improvement in the space-time tradeoff for decoding BWT-compressed text. Introduced an 'entropy polarization' lemma to adapt the cell-elimination technique for proving lower bounds for BWT permutations.

**Dependencies:**
    - **Technique:** Burrows-Wheeler Transform (BWT)
    - **Origin paper:** Burrows and Wheeler - 1994 - A block-sorting lossless data compression algorithm
    - **Named in:** Burrows and Wheeler - 1994
    - **How used:** The paper's primary focus is on data structures for BWT-compressed text.
    - **Technique:** Succinct data structure compression
    - **Origin paper:** Pătraşcu - 2008 - Succincter
    - **Named in:** Pătraşcu - 2008
    - **How used:** The technique for compressing augmented B-trees is a core component of the upper bound.
    - **Technique:** Cell-elimination
    - **Origin paper:** Golynski - 2009 - Cell probe lower bounds for succinct data structures
    - **Named in:** Golynski - 2009
    - **How used:** The paper adapts this technique to a non-uniform setting to prove a cell-probe lower bound.

**Lower Bound:**
Upper bound: Õ(n/t) space redundancy for $O(t)$ decoding time. Lower bound: $\Omega(n/t^2)$ for symmetric data structures.

