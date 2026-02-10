---
title: "Lower bounds for dynamic connectivity"
authors: ['Mihai Pătraşcu', 'Erik D. Demaine']
year: 2004
techniques: ['Information Transfer', 'Chronogram method']
problems: ['Dynamic connectivity']
---

## Lower bounds for dynamic connectivity

**Authors:**
- Mihai Pătraşcu
- Erik D. Demaine

**Year:** 2004

**Model:** cell-probe

**Problems Studied:**
- Dynamic connectivity

**Techniques Used:**
- Information Transfer
- Chronogram method

**New Contribution:**
Introduced a general framework for proving logarithmic amortized lower bounds in the cell-probe model, especially for problems with low-information (1-bit) queries. This work was the first to break the $\Omega(\log n / \log \log n)$ barrier for dynamic language membership problems, achieving a true $\Omega(\log n)$ bound. The technique works by partitioning the sequence of operations and analyzing the 'information transfer' required between partitions using an encoding argument.

**Dependencies:**
    - **Technique:** Chronogram method
    - **Origin paper:** Fredman and Saks, 'The cell probe complexity of dynamic data structures' (1989)
    - **Named in:** Husfeldt and Rauhe, 'New lower bound techniques for dynamic partial sums and related problems' (2003) helped popularize the term, but this paper (Pătraşcu and Demaine 2004) also uses it, citing Fredman and Saks.
    - **How used:** The framework is built on the chronogram idea, which tracks the last modification time of each memory cell. This paper's 'information transfer' argument analyzes reads to cells written in a previous time interval, which is a direct application and generalization of the chronogram concept.

**Lower Bound:**
$\Omega(\log n)$ amortized per operation for dynamic connectivity. Trade-off: t_q * \log(t_u / t_q) = $\Omega(\log n)$ and t_u * \log(t_q / t_u) = $\Omega(\log n)$.

