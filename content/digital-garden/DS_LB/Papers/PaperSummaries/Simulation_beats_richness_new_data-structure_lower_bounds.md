---
title: "Simulation beats richness: new data-structure lower bounds"
authors: ['Arkadev Chattopadhyay', 'Michal Koucký', 'Bruno Loff', 'Sagnik Mukhopadhyay']
year: 2018
techniques: ['Simulation Theorem (Lifting Theorem)', 'Parity Decision-Tree (PDT) complexity']
problems: ['Vector-Matrix-Vector product (VMV)', 'Orthogonal Vector Counting (OVC)', 'Orthogonal Gap-Majority (OGMaj)']
---

## Simulation beats richness: new data-structure lower bounds

**Authors:**
- Arkadev Chattopadhyay
- Michal Koucký
- Bruno Loff
- Sagnik Mukhopadhyay

**Year:** 2018

**Model:** Asymmetric communication complexity, Cell-probe model

**Problems Studied:**
- Vector-Matrix-Vector product (VMV)
- Orthogonal Vector Counting (OVC)
- Orthogonal Gap-Majority (OGMaj)

**Techniques Used:**
- Simulation Theorem (Lifting Theorem)
- Parity Decision-Tree (PDT) complexity

**New Contribution:**
The paper develops a novel simulation theorem for the asymmetric communication setting, using a matrix-vector product gadget. This is the first lifting theorem to work with an asymmetric composition. It introduces the notion of 'linear min-entropy' to analyze the communication protocols. This new technique is used to prove the first strong randomized lower bounds for the VMV and OVC problems and to demonstrate a separation from the older 'Richness Method'.

**Dependencies:**
    - **Technique:** Asymmetric Communication Complexity
    - **Origin paper:** Miltersen (STOC '94) and Miltersen, Nisan, Safra, and Wigderson (STOC '95, JCSS '98)
    - **Named in:** Miltersen (STOC '94)
    - **How used:** The paper proves lower bounds in this model, which directly translate to cell-probe lower bounds for data structures.
    - **Technique:** Richness Method
    - **Origin paper:** Miltersen, Nisan, Safra, and Wigderson (STOC '95, JCSS '98)
    - **Named in:** Miltersen, Nisan, Safra, and Wigderson (STOC '95, JCSS '98)
    - **How used:** The paper shows its new simulation technique is stronger by constructing a problem for which the Richness Method cannot yield a strong lower bound.
    - **Technique:** Lifting Theorems
    - **Origin paper:** General trend, with specific inspiration cited from Göös, Pitassi, and Watson (FOCS '17)
    - **Named in:** Various papers, referred to as 'simulation theorems' or 'lifting theorems'
    - **How used:** The core technique is a new, asymmetric simulation (lifting) theorem that relates communication complexity to parity decision-tree complexity.

**Lower Bound:**
For randomized schemes for VMV_n,n and OVC^3_n,n using s cells of width w, the probe count t must be t >= \Omega(n/\log(sw)). For OGMaj_n,n, t >= \Omega(n/\log(w)).

