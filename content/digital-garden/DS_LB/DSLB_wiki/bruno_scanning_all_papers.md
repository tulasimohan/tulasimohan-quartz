# Data Structure Lower Bound Summary

legend: XX - scanned and mentioned in the paper (either in main text or todo note)

UU - is actually an upper bound

CC - is actually a conditional lower-bound

?? - not sure what to do about it

!!!! - seems new

TODO: still missing detailed AI summary

RRR - lower-bounds by reduction

## XX Higher Lower Bounds for Near-Neighbor and Further Rich Problems

**Authors:**
- Mihai Patrascu
- Mikkel Thorup

**Year:** 2006

**Model:** cell-probe

**Problems Studied:**

- near-neighbor search
- partial match

**Techniques Used:**
- richness method
- direct-sum theorem for richness

**New Contribution:**
Introduces a general method to amplify existing cell-probe lower bounds (proven via the richness method) from the polynomial-space regime to the near-linear space regime. This is achieved by proving a new direct-sum theorem for the richness measure in asymmetric communication complexity, allowing k queries to be simulated in parallel to achieve a stronger bound.

**Dependencies:**.   
    - **Technique:** richness method  
	    - **Origin paper:** Miltersen et al., 'On data structures and asymmetric communication complexity' (1995).    
	    - **Named in:** Miltersen et al., 'On data structures and asymmetric communication complexity' (1995).    
	    - **How used:** The paper's core technique is a black-box amplifier for any lower bound derived using the richness method.   
    - **Technique:** Lower bound for randomized exact near-neighbor search.   
	    - **Origin paper:** Barkol and Rabani (2002).    
	    - **Named in:** Barkol and Rabani (2002).     
	    - **How used:** The paper's framework is applied to boost the specific lower bound from this paper.  
    - **Technique:** Lower bound for deterministic approximate near-neighbor search.   
	    - **Origin paper:** Ding Liu (2004).     
	    - **Named in:** Ding Liu (2004).     
	    - **How used:** The paper's framework is applied to boost the specific lower bound from this paper.   
    - **Technique:** Lower bound for randomized partial match.  
	    - **Origin paper:** Jayram et al. (2003).  
	    - **Named in:** Jayram et al. (2003).  
	    - **How used:** The paper's framework is applied to boost the specific lower bound from this paper.   

**Lower Bound:**
$\Omega(d/\log d)$ for near-linear space data structures, which is $\Omega(\log n / \log \log n)$ for d=$\Theta(\log n)$.


## UU Linear-Space Data Structures for Range Mode Query in Arrays

**Authors:**
- Timothy M. Chan
- Stephane Durocher
- Kasper Green Larsen
- Jason Morrison
- Bryan T. Wilkinson

**Year:** 2014

**Model:** Word RAM; conditional lower bounds from Boolean Matrix Multiplication and Multiphase Problem

**Problems Studied:**
- Static and dynamic range mode query in arrays

**Techniques Used:**
- Reduction from Boolean Matrix Multiplication
- Reduction from the Multiphase Problem
- Frequency-based element partitioning
- Succinct data structures (rank/select)

**New Contribution:**
Improves the query time for linear-space range mode to $O(\sqrt(n)$/\log n) by refining a previous block-based method with succinct data structure techniques. Establishes the first strong conditional lower bounds for the problem.

**Dependencies:**
    - **Technique:** Block-based data structure for range mode
    - **Origin paper:** Krizanc, Morin, and Smid - 'Range mode and range median queries on lists and trees' (2003)
    - **Named in:** Krizanc, Morin, and Smid (2003)
    - **How used:** The paper's primary data structure is a direct simplification and performance improvement of this foundational work.
    - **Technique:** Reduction from Boolean Matrix Multiplication to data structure lower bounds
    - **Origin paper:** Referenced as an observation in Greve et al. - 'Cell probe lower bounds and approximations for range mode' (2010)
    - **Named in:** N/A (Standard reduction technique)
    - **How used:** To prove a conditional trade-off between preprocessing time and query time for the static range mode problem.
    - **Technique:** Multiphase Problem Conjecture
    - **Origin paper:** Pătraşcu - 'Towards polynomial lower bounds for dynamic problems' (2010)
    - **Named in:** Pătraşcu (2010)
    - **How used:** To prove a conditional polynomial lower bound on the update or query time for the dynamic range mode problem.

**Lower Bound:**
Any range mode data structure requires either $\Omega(n^(\Omega/2))$ preprocessing time or $\Omega(n^(\Omega/2 - 1))$ query time, conditioned on the hardness of matrix multiplication (where \Omega is the matrix multiplication exponent).


## UU Using hashing to solve the dictionary problem (in external memory)

**Authors:**
- John Iacono
- Mihai Pătraşcu

**Year:** 2012

**Model:** external memory, cell-probe

**Problems Studied:**
- dictionary problem

**Techniques Used:**
- van Emde Boas layout
- information transfer

**New Contribution:**
The paper presents the first use of hashing to significantly break the comparison-based barrier for the external memory dictionary problem, achieving a logarithmic speedup in updates over buffer trees. The core innovation is a recursive data structure inspired by the van Emde Boas layout, adapted for the external memory model. A matching cell-probe lower bound is also provided, proving the optimality of the new structure.

**Dependencies:**
    - **Technique:** Buffer Tree
    - **Origin paper:** Arge (2003)
    - **Named in:** Arge (2003)
    - **How used:** The global organization of the data structure is based on the buffer tree.
    - **Technique:** van Emde Boas layout
    - **Origin paper:** van Emde Boas (1975)
    - **Named in:** van Emde Boas (1975)
    - **How used:** The core recursive gadget construction is inspired by the key-splitting strategy of the van Emde Boas layout.
    - **Technique:** Information Transfer Lower Bound
    - **Origin paper:** General technique with roots in Fredman-Saks (1989) and others.
    - **Named in:** Pătraşcu and Thorup (2007) and Verbin and Zhang (2010) are cited for specific proof elements.
    - **How used:** To prove a matching lower bound on the update/query trade-off in the cell-probe model, showing the data structure's optimality.

**Lower Bound:**
$t_q$ = $\Omega(\log n / \log(B * $t_u$)) for $t_u \leq 1 - \epsilon$


## XX Cell probe complexity - a survey

**Authors:**
- Peter Bro Miltersen

**Year:** 1999

**Model:** cell-probe model

**Problems Studied:**
- Survey of static and dynamic data structure problems (membership, predecessor, rank, dynamic connectivity, etc.)

**Techniques Used:**
- Extremal Combinatorics (e.g., Sunflower Lemma)
- Communication Complexity
- Chronogram Method
- Fredman's 'which-side' technique

**New Contribution:**
A survey that synthesizes and categorizes the known techniques for proving lower bounds in the cell-probe model, providing a unified overview of the field.

**Dependencies:**
    - **Technique:** Cell-probe model (modern formulation)
    - **Origin paper:** Fredman (1978) for dynamic problems, Yao (1981) for static problems
    - **Named in:** This survey and others
    - **How used:** The paper is a survey of results within this model.
    - **Technique:** Chronogram method
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** Surveyed as a major technique for proving dynamic lower bounds (e.g., for dynamic rank).
    - **Technique:** Communication complexity reduction
    - **Origin paper:** Ajtai (1988)
    - **Named in:** Later papers, including Miltersen et al. (1998)
    - **How used:** Surveyed as a major technique for proving static and dynamic lower bounds (e.g., for predecessor).
    - **Technique:** Sunflower Lemma
    - **Origin paper:** Erdös and Rado
    - **Named in:** Erdös and Rado
    - **How used:** Used as an example of an extremal combinatorial argument to prove a lower bound for the 'Were-you-last?' game.

**Lower Bound:**
This is a survey paper and reports many bounds. For the introductory example ('Were-you-last?' game), it shows a lower bound of $\Omega(\log m / \log \log m)$.


## XX An Adaptive Step Toward the Multiphase Conjecture

**Authors:**
- Young Kun Ko
- Omri Weinstein

**Year:** 2020

**Model:** cell-probe, 4-party Number-on-Forehead communication complexity

**Problems Studied:**
- Dynamic set-disjointness (The Multiphase Problem)

**Techniques Used:**
- Information complexity
- Generalized Cut-and-Paste Lemma

**New Contribution:**
Proves a polynomial lower bound for the Multiphase problem against 'semi-adaptive' data structures, a new and stronger class of structures than previously analyzed. This is achieved by reducing the problem to a novel 4-party communication game and developing a robust version of the Cut-and-Paste lemma to handle input correlations.

**Dependencies:**
    - **Technique:** Multiphase Problem and Conjecture
    - **Origin paper:** Pătraşcu (2010), 'Towards polynomial lower bounds for dynamic problems'
    - **Named in:** Pătraşcu (2010)
    - **How used:** The central problem being analyzed.
    - **Technique:** Cell-Probe Model
    - **Origin paper:** Yao (1979), 'Some complexity questions related to distributive computing'
    - **Named in:** Yao (1979)
    - **How used:** The underlying computational model for the data structure lower bound.
    - **Technique:** Reduction to Number-on-Forehead (NOF) Game
    - **Origin paper:** Pătraşcu (2010)
    - **Named in:** Pătraşcu (2010)
    - **How used:** The paper adapts this reduction method, creating a 4-party variant of Pătraşcu's 3-party game.
    - **Technique:** Cut-and-Paste Lemma
    - **Origin paper:** Bar-Yossef, Jayram, Kumar, and Sivakumar (2002), 'An information statistics approach to data stream and communication complexity'
    - **Named in:** Bar-Yossef et al. (2002)
    - **How used:** A generalized, 'robust' version of this lemma is developed and used to prove the main communication lower bound.

**Lower Bound:**
$\Omega(\sqrt n)$ probes for semi-adaptive data structures solving the Multiphase problem.


## UU Dynamic Ordered Sets with Approximate Queries, Approximate Heaps and Soft Heaps

**Authors:**
- Mikkel Thorup
- Or Zamir
- Uri Zwick

**Year:** 2019

**Model:** word RAM / cell-probe

**Problems Studied:**
- Dynamic ordered sets with approximate SELECT, RANK, NEAREST-NEIGHBOR, approximate heaps, and soft heaps.

**Techniques Used:**
- Reduction from exact problems to approximate problems for lower bounds.
- Equivalence proofs between dynamic approximate structures and static problems.

**New Contribution:**
Shows a complexity separation between approximate SELECT and approximate RANK in the word RAM model. Establishes an equivalence between approximate heaps and the static ordered partitioning problem, and between soft heaps and exact sorting. This clarifies the relationship between different forms of approximate priority queues.

**Dependencies:**
    - **Technique:** Cell-probe lower bound for exact SELECT/RANK
    - **Origin paper:** Pătraşcu and Thorup (2014)
    - **Named in:** None
    - **How used:** The paper reduces the exact SELECT/RANK problem to the approximate version, thereby transferring the lower bound from the exact case.
    - **Technique:** Chronogram method
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Pătraşcu and Demaine (2004)
    - **How used:** This is the underlying technique for the Pătraşcu and Thorup (2014) lower bound that this paper builds upon.
    - **Technique:** Soft Heaps
    - **Origin paper:** Chazelle (2000)
    - **Named in:** None
    - **How used:** The paper analyzes the complexity of soft heaps in the word RAM model and shows their equivalence to exact sorting.
    - **Technique:** Priority Queue / Sorting Equivalence
    - **Origin paper:** Thorup (2007)
    - **Named in:** None
    - **How used:** The paper extends this equivalence to the approximate setting, relating approximate heaps to approximate sorting (partitioning).

**Lower Bound:**
$\Omega(\log n / \log(w\Delta)$) for approximate SELECT, and $\Omega(\log n / \log(w\Delta)$ + pred(n, t_u, n, w)) for approximate RANK.


## XX Higher Cell Probe Lower Bounds for Evaluating Polynomials

**Authors:**
- Kasper Green Larsen

**Year:** 2012

**Model:** cell-probe

**Problems Studied:**
- Static and dynamic polynomial evaluation over a finite field.

**Techniques Used:**
- cell sampling
- chronogram

**New Contribution:**
For the static case, the paper introduces a modification to the cell sampling technique that makes it more powerful than communication complexity arguments for this problem, yielding the highest static cell probe lower bound to date. For the dynamic case, it applies a new combination of cell sampling and the chronogram technique to obtain a strong lower bound for randomized data structures.

**Dependencies:**
    - **Technique:** cell sampling
    - **Origin paper:** Panigrahy, Talwar, and Wieder (2010)
    - **Named in:** Panigrahy, Talwar, and Wieder (2010)
    - **How used:** The paper refines this technique by showing a single sample of cells can be used to resolve many queries, improving the resulting lower bound.
    - **Technique:** chronogram
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** Used in combination with cell sampling to prove the lower bound for the dynamic version of the problem.
    - **Technique:** cell sampling for succinct data structures
    - **Origin paper:** Gál and Miltersen (2007); Golynski (2009)
    - **Named in:** Gál and Miltersen (2007); Golynski (2009)
    - **How used:** Mentioned as prior work where the idea of sampling cells appeared, though in a different context.

**Lower Bound:**
Static: $\Omega(lg|F| / lg(Sw/nlg|F|)$)) query time. Dynamic: $\Omega(lg|F|*lgn / (lg(w*t_u/lg|F|)$*lg(w*t_u))) query time.


## XX Cell-Probe Lower Bounds for Bit Stream Computation

**Authors:**

- Raphaël Clifford
- Markus Jalsenius
- Benjamin Sach

**Year:** 2016

**Model:** cell-probe

**Problems Studied:**
- Online L2-rearrangement distance in a bit stream

**Techniques Used:**
- lop-sided information transfer

**New Contribution:**
Introduced the 'lop-sided information transfer' technique, an adaptation of information transfer that works for problems with constant-sized alphabets (like bit streams) by using asymmetric time intervals to prove the lower bound. This provides the first non-trivial lower bounds for such problems when the cell size is large.

**Dependencies:**
    - **Technique:** information transfer
    - **Origin paper:** Pătraşcu and Demaine - Tight bounds for the partial-sums problem (SODA 2004)
    - **Named in:** Pătraşcu and Demaine - Tight bounds for the partial-sums problem (SODA 2004)
    - **How used:** The paper's 'lop-sided' technique is a direct modification of the information transfer framework, changing the relative sizes of the time intervals to handle the specific constraints of bit stream computation.
    - **Technique:** chronogram
    - **Origin paper:** Fredman and Saks - The cell probe complexity of dynamic data structures (STOC 1989)
    - **Named in:** Fredman and Saks - The cell probe complexity of dynamic data structures (STOC 1989)
    - **How used:** Mentioned as the historical predecessor to information-theoretic techniques for dynamic data structure lower bounds.

**Lower Bound:**
$\Omega(\log²n / (w\cdot\log\logn)$)


## XX The Cell Probe Complexity of Dynamic Range Counting

**Authors:**

- Kasper Green Larsen

**Year:** 2012

**Model:** cell-probe

**Problems Studied:**

- Dynamic weighted orthogonal range counting

**Techniques Used:**
- Chronogram
- Information Transfer / Encoding Argument

**New Contribution:**
Introduces a new technique to break the $\Omega(\log n)$ barrier for dynamic cell-probe lower bounds. It adapts Pătraşcu's (2007) framework of requiring many probes per epoch but uses a more efficient encoding argument inspired by Panigrahy et al. (2010) to avoid the need for large weights and achieve a near-quadratic improvement on the previous best bound.

**Dependencies:**
    - **Technique:** Cell-Probe Model
    - **Origin paper:** Yao - 1981 - Should tables be sorted?
    - **Named in:** Yao - 1981 - Should tables be sorted?
    - **How used:** The paper's results are proven in this standard model for data structure lower bounds.
    - **Technique:** Chronogram
    - **Origin paper:** Fredman and Saks - 1989 - The cell probe complexity of dynamic data structures
    - **Named in:** Fredman and Saks - 1989 - The cell probe complexity of dynamic data structures
    - **How used:** The proof is structured around epochs of updates, which is the defining feature of the chronogram technique.
    - **Technique:** Many Probes per Epoch via Communication Complexity
    - **Origin paper:** Pătraşcu - 2007 - Lower bounds for 2-dimensional range counting
    - **Named in:** Pătraşcu - 2007 - Lower bounds for 2-dimensional range counting
    - **How used:** Builds on Pătraşcu's idea of proving that $\Omega(\log n)$ cells must be read from *each* epoch, not just one total, but replaces the specific communication game with a more efficient encoding argument.
    - **Technique:** Static Lower Bounds via Metric Expansion/Cell Sampling
    - **Origin paper:** Panigrahy, Talwar, and Wieder - 2010 - Lower bounds on near neighbor search via metric expansion
    - **Named in:** Panigrahy, Talwar, and Wieder - 2010 - Lower bounds on near neighbor search via metric expansion
    - **How used:** The paper exploits an idea from this static lower bound work to show that if a query algorithm probes few cells on average, a small, fixed subset of cells can resolve many queries. This is the key to creating a more efficient encoding scheme than Pătraşcu's.

**Lower Bound:**
$t_q$ = $\Omega((\log n / \log(w*$t_u$)$)^2)


## XX has its own section Lower bounds for dynamic connectivity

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


## ?? On the Complexity of the (Approximate) Nearest Colored Node Problem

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


## XX (Worst-Case) Optimal Adaptive Dynamic Bitvectors

**Authors:**
- Gonzalo Navarro

**Year:** 2025

**Model:** cell-probe

**Problems Studied:**
- Adaptive dynamic bitvectors

**Techniques Used:**
- Chronogram method (adaptive)

**New Contribution:**
Introduces an adaptive dynamic bitvector data structure and proves a matching lower bound that depends on the query/update ratio 'q'. The proof adapts the chronogram technique to this adaptive setting.

**Dependencies:**
    - **Technique:** Chronogram lower bound
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Pătraşcu and Demaine (2004)
    - **How used:** The paper modifies the chronogram proof (following an unpublished survey by Miltersen) to incorporate the query/update ratio 'q', establishing a lower bound for the adaptive case.

**Lower Bound:**
$\Omega(\log(n/q)/\log \log n)$


## XX Optimal succinct rank data structure via approximate nonnegative tensor decomposition

**Authors:**
- Huacheng Yu

**Year:** 2018

**Model:** cell-probe

**Problems Studied:**
- succinct rank data structure

**Techniques Used:**
- approximate nonnegative tensor decomposition

**New Contribution:**
Establishes a connection between creating succinct data structures and the problem of approximate nonnegative tensor decomposition. It provides an explicit construction for the rank problem by approximating a specific tensor with a sum of a few nonnegative rank-1 tensors.

**Dependencies:**
    - **Technique:** cell-probe lower bound for succinct partial sums
        - **Origin paper:** Pătraşcu and Viola, 2010
        - **Named in:** Pătraşcu and Viola, 2010
        - **How used:** The paper's data structure is shown to be optimal by matching the lower bound established in this prior work.

**Lower Bound:**
The paper constructs a data structure that achieves a time-space tradeoff of $r = n / (\log n)^{\Omega(t)} + n^{(1-c)}$ for $O(t)$ query time, matching the known lower bound for a range of r.


## XX New amortized cell-probe lower bounds for dynamic problems

**Authors:**
- Sayan Bhattacharya
- Monika Henzinger
- S. Neumann

**Year:** 2019

**Model:** cell-probe

**Problems Studied:**
- dynamic polynomial evaluation
- dynamic online matrix-vector multiplication

**Techniques Used:**
- amortized lower bound framework

**New Contribution:**
Adapts existing worst-case lower bound techniques to the amortized setting, providing a general framework that yields amortized bounds matching the best known worst-case bounds for certain problems.

**Dependencies:**
    - **Technique:** Worst-case lower bound techniques
    - **Origin paper:** Larsen (FOCS'12), Clifford et al. (FOCS'15)
    - **Named in:** Larsen (FOCS'12), Clifford et al. (FOCS'15)
    - **How used:** The paper adapts these techniques to the amortized setting.
    - **Technique:** Communication complexity based lower bounds
    - **Origin paper:** Weinstein and Yu (FOCS'16)
    - **Named in:** Weinstein and Yu (FOCS'16)
    - **How used:** The paper's framework builds on the techniques from this paper.

**Lower Bound:**
For dynamic polynomial evaluation, $\Omega((\log n / \log \log n)$^2) amortized update or query time. For dynamic online matrix-vector multiplication, $\Omega((\log n / \log \log n)$^2) amortized update time or $\Omega(n * (\log n / \log \log n)$^2) amortized query time.


## XX A directed isoperimetric inequality with application to bregman near neighbor lower bounds

**Authors:**
- A. Abdullah
- Suresh Venkatasubramanian

**Year:** 2014

**Model:** Cell-probe (non-adaptive)

**Problems Studied:**
- Approximate Nearest Neighbor (ANN) search for Bregman divergences

**Techniques Used:**
- Information Transfer
- Directed Isoperimetric Inequality
- Reduction

**New Contribution:**
Introduces a directed isoperimetric inequality and a reduction from the Hamming cube to a Bregman cube, allowing the adaptation of existing L1 lower bounds to the asymmetric Bregman divergence setting.

**Dependencies:**
    - **Technique:** Information complexity lower bounds for ANN
        - **Origin paper:** Panigrahy et al. - 2010 - Lower Bounds on Near Neighbor Search via Metric Expansion
        - **Named in:** Panigrahy et al. - 2010
        - **How used:** The paper's result is a reduction that leverages existing lower bound frameworks, like those for L1, and applies them to Bregman divergences.
        - **Technique:** Cell-probe lower bounds via isoperimetric inequalities
        - **Origin paper:** Pătraşcu and Viola - 2010 - Cell-Probe Lower Bounds for Succinct Partial Sums
        - **Named in:** Pătraşcu and Viola - 2010
        - **How used:** A novel *directed* version of the isoperimetric/noise inequality is developed to handle the asymmetry of the problem, extending the general technique.

**Lower Bound:**
$\Omega(n^(1 + μ/(cr)$)) space for non-adaptive r-probe data structures for c-approximate Bregman ANN.


## XX Randomized Approximate Nearest Neighbor Search with Limited Adaptivity

**Authors:**

- Mingmou Liu
- Xiaoyin Pan
- Yitong Yin

**Year:** 2016

**Model:** cell-probe model

**Problems Studied:**
- Randomized approximate nearest neighbor search in d-dimensional Hamming space with limited adaptivity (k rounds of parallel memory accesses).

**Techniques Used:**
- Reduction to Longest Prefix Match (LPM)
- Round elimination in communication complexity

**New Contribution:**
The paper introduces a k-round model of adaptivity for the approximate nearest neighbor problem and provides nearly tight upper and lower bounds. It adapts the round elimination technique to handle non-uniform message sizes that arise in this k-round model.

**Dependencies:**
    - **Technique:** Reduction from ANNS to Longest Prefix Match (LPM) and subsequent round-elimination proof
        - **Origin paper:** Chakrabarti and Regev (2010)
        - **Named in:** Chakrabarti and Regev (2010)
        - **How used:** The paper explicitly states its lower bound proof follows the framework from Chakrabarti and Regev (2010), modifying the parameters and analysis for the k-round setting.
        - **Technique:** Round elimination for communication protocols
        - **Origin paper:** Ajtai (1988) and Miltersen et al. (1995)
        - **Named in:** The paper cites these as the origin of the round elimination technique.
        - **How used:** This is the core proof idea, applied iteratively to the communication protocol derived from the data structure.

**Lower Bound:**
$\Omega((\log d)$^(1/k)) cell-probes for k rounds of memory accesses.


## xx Lower Bounds on Near Neighbor Search via Metric Expansion

**Authors:**

- Rina Panigrahy
- Kunal Talwar
- Udi Wieder

**Year:** 2010

**Model:** cell-probe

**Problems Studied:**
- Approximate Nearest Neighbor Search (ANNS)

**Techniques Used:**
- Metric Expansion
- Robust Expansion
- Cell SamplingFpan
- Path Sampling

**New Contribution:**
Introduces a unifying framework that reduces proving cell-probe lower bounds for NNS to computing graph expansion parameters. It introduces 'robust expansion' to handle randomized algorithms and unifies previous geometric and communication complexity arguments.

**Dependencies:**
    - **Technique:** Communication Complexity Lower Bounds
        - **Origin paper:** Miltersen, Nisan, Safra, and Wigderson - 1998 - On data structures and asymmetric communication complexity
        - **Named in:** Miltersen, Nisan, Safra, and Wigderson - 1998
        - **How used:** The paper's framework unifies the communication complexity approach, which was a standard method for proving cell-probe lower bounds.
        - **Technique:** Randomized Lower Bounds via Lopsided Set Disjointness
        - **Origin paper:** Andoni, Indyk, and Pătraşcu - 2006 - On the optimality of the dimensionality reduction method
        - **Named in:** Andoni, Indyk, and Pătraşcu - 2006
        - **How used:** The paper's metric expansion framework is shown to imply the results from this paper, which previously used communication complexity arguments for randomized NNS bounds.
        - **Technique:** Geometric Lower Bound Argument
        - **Origin paper:** Panigrahy, Talwar, and Wieder - 2008 - A geometric approach to lower bounds for approximate near-neighbor search and partial match
        - **Named in:** Panigrahy, Talwar, and Wieder - 2008
        - **How used:** The current work is a direct generalization and strengthening of the authors' own previous geometric technique.

**Lower Bound:**
Bounds are tied to expansion properties. For instance, for a deterministic t-probe data structure, (St/n)ᵗ > Φᵥ, where S is space and Φᵥ is the vertex expansion of the associated graph.


## XX Non-Adaptive Data Structure Bounds for Dynamic Predecessor

**Authors:**
- Joseph Boninger
- Joshua Brody
- Owen Kephart

**Year:** 2018

**Model:** cell-probe

**Problems Studied:**
- Dynamic Predecessor Search

**Techniques Used:**
- Iterative pigeonhole principle with an encoding argument
- Standard encoding argument

**New Contribution:**
Provides the first lower bounds for dynamic predecessor search in the non-adaptive update model (a model weaker than memoryless but stronger than fully adaptive). The main technical contribution is a novel iterative argument that combines the pigeonhole principle with an encoding argument to show an exponential gap between adaptive and non-adaptive structures for this problem.

**Dependencies:**
    - **Technique:** Study of non-adaptive data structures
    - **Origin paper:** Brody and Larsen - 2015 - Adapt or Die Polynomial Lower Bounds for Non-Adaptive Dynamic Data Structures
    - **Named in:** Brody and Larsen - 2015
    - **How used:** This paper continues the line of inquiry started by Brody and Larsen, extending the lower bounds to the case of non-adaptive updates, whereas the original paper focused on non-adaptive queries or more restricted memoryless updates.
    - **Technique:** Cell-probe model
    - **Origin paper:** Yao - 1981 - Should tables be sorted?
    - **Named in:** Yao - 1981
    - **How used:** The paper's lower bounds are proven in the standard cell-probe model of computation.
    - **Technique:** Encoding argument
    - **Origin paper:** Classic information theory
    - **Named in:** N/A
    - **How used:** A standard encoding argument is used to prove the lower bound for the simpler memoryless case. A more complex, novel encoding argument is the core of the main technical lemma for the non-adaptive case.

**Lower Bound:**
For non-adaptive structures, max($t_q$, $t_u$) = $\Omega((n \log m)$ / (w \log w)) for n < w/2 and $\Omega(\log m / \log w)$ for n \geq w/2. For memoryless structures, max($t_q$, $t_u$) \geq m/w.


## UU Fully Dynamic Connectivity in $O(\\log n(\\log\\log n)^2)$ Amortized Expected Time

**Authors:**
- Shang-En Huang
- Dawei Huang
- Tsvi Kopelowitz
- Seth Pettie
- Mikkel Thorup

**Year:** 2023

**Model:** Word RAM (algorithm); Cell-probe (lower bound context)

**Problems Studied:**
- Fully Dynamic Connectivity

**Techniques Used:**
- This is an upper bound paper, not a lower bound paper.
- Hierarchical graph decomposition
- Randomized sampling
- Approximate counters

**New Contribution:**
Presents a randomized data structure for dynamic connectivity with a near-optimal amortized expected update time of $O(\\log n(\\log\\log n)^2)$, closing the gap with known cell-probe lower bounds.

**Dependencies:**
    - **Technique:** logarithmic lower bound for dynamic connectivity
    - **Origin paper:** Pătraşcu and Demaine - 2006 - logarithmic Lower Bounds in the Cell-Probe Model
    - **Named in:** Pătraşcu and Demaine - 2006 - logarithmic Lower Bounds in the Cell-Probe Model
    - **How used:** Cited as the benchmark lower bound that the paper's upper bound aims to match.
    - **Technique:** Further lower bounds for dynamic problems
    - **Origin paper:** Pătraşcu and Thorup - 2011 - Don't rush into a union take time to find your roots
    - **Named in:** Pătraşcu and Thorup - 2011 - Don't rush into a union take time to find your roots
    - **How used:** Cited as providing context and motivation for the problem's difficulty.

**Lower Bound:**
N/A (This paper proves an upper bound)


## XX Simulation beats richness: new data-structure lower bounds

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


## XX Unifying the Landscape of Cell-Probe Lower Bounds

**Authors:**
- Mihai Pătraşcu

**Year:** 2011

**Model:** cell-probe, communication complexity

**Problems Studied:**
- A unification of lower bounds for high-dimensional, constant-dimensional geometric, and dynamic data structure problems.

**Techniques Used:**
- Reduction from lopsided set disjointness

**New Contribution:**
Showed that a large fraction of known cell-probe lower bounds can be derived by reduction from a single communication complexity problem (lopsided set disjointness). This unified existing results, simplified proofs, and yielded new lower bounds for problems like reachability oracles and 4D range reporting.

**Dependencies:**
    - **Technique:** Lopsided Set Disjointness (LSD)
    - **Origin paper:** Miltersen, Nisan, Safra, and Wigderson (1995)
    - **Named in:** Miltersen, Nisan, Safra, and Wigderson (1995)
    - **How used:** The paper develops a new optimal randomized lower bound for LSD and uses it as the single hard problem from which all other data structure bounds are derived via reduction.
    - **Technique:** Epoch-based argument for dynamic problems
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** The paper shows that lower bounds for dynamic problems, which traditionally used the epoch argument, can be derived from the LSD framework.
    - **Technique:** Query-as-communication-game
    - **Origin paper:** Miltersen (1994)
    - **Named in:** Miltersen (1994)
    - **How used:** The reduction from a data structure to a communication problem is a foundational concept that this paper builds upon, refining it to use the specific problem of lopsided set disjointness.
    - **Technique:** Direct sum communication game
    - **Origin paper:** Pătraşcu and Thorup (2006)
    - **Named in:** Pătraşcu and Thorup (2006)
    - **How used:** The paper's framework is shown to subsume results previously obtained via direct sum arguments for problems in low dimensions.

**Lower Bound:**
$\Omega(\log n / \log \log n)$ for 4D range reporting; 2^$\Omega(d/t)$ space for partial match with query time t; $\Omega(\log n / \log(Sw/n)$) for reachability oracles with space S.


## XX Cell-Probe Lower Bounds for Succinct Partial Sums

**Authors:**
- Mihai Pătraşcu
- Emanuele Viola

**Year:** 2010

**Model:** cell-probe

**Problems Studied:**
- partial sums
- rank
- select

**Techniques Used:**

- information transfer
- encoding argument

**New Contribution:**
Establishes a tight lower bound for the partial sums problem by introducing an iterative 'cell publishing' argument. At each step, frequently accessed memory cells are considered 'published' (free to access), and if the query complexity doesn't drop significantly, it leads to a contradiction by showing the input could be overly compressed. This effectively matches the upper bound of Pătraşcu [FOCS'08].

**Dependencies:**
    - **Technique:** General information-theoretic encoding argument
        - **Origin paper:** Gál and Miltersen - The cell probe complexity of succinct data structures (ICALP 2003)
        - **Named in:** Self-described as an 'encoding argument' or 'information-theoretic contradiction', a common paradigm.
        - **How used:** The paper refines the general information-theoretic approach with a novel iterative argument. Instead of a one-shot encoding, it gradually reduces the problem by 'publishing' cells, making the argument more robust against adaptive queries.
        - **Technique:** Upper bound for succinct partial sums
        - **Origin paper:** Pătraşcu - Succincter (FOCS 2008)
        - **Named in:** Pătraşcu - Succincter (FOCS 2008)
        - **How used:** This paper's lower bound is specifically tailored to prove the optimality of the data structure and upper bound presented in Pătraşcu's 2008 paper.

**Lower Bound:**
n + n/w^$O(t)$ bits of space for t probes


## XX Lower bounds for predecessor searching in the cell probe model

**Authors:**
- Pranab Sen
- S. Venkatesh

**Year:** 2008

**Model:** Cell-probe model

**Problems Studied:**
- Static Predecessor Searching
- Rank Parity
- Greater-Than

**Techniques Used:**
- Round Elimination Lemma
- Information Theory
- Communication Complexity Reduction

**New Contribution:**
The paper develops a stronger, information-theoretic version of the round elimination lemma. This improved lemma is used to extend the optimal lower bounds for predecessor search to randomized and 'address-only' quantum query schemes, matching the deterministic bounds of Beame and Fich.

**Dependencies:**
    - **Technique:** Cell-probe model
    - **Origin paper:** Yao (1981)
    - **Named in:** Yao (1981)
    - **How used:** The paper studies the predecessor problem within this model.
    - **Technique:** Round Elimination Lemma
    - **Origin paper:** Miltersen, Nisan, Safra, and Wigderson (1998)
    - **Named in:** Miltersen, Nisan, Safra, and Wigderson (1998)
    - **How used:** The paper strengthens this lemma using information-theoretic arguments to prove a tighter lower bound.
    - **Technique:** Average Encoding Theorem
    - **Origin paper:** Klauck, Nayak, Ta-Shma, and Zuckerman (2001)
    - **Named in:** Klauck, Nayak, Ta-Shma, and Zuckerman (2001)
    - **How used:** This information-theoretic tool is a key component in the proof of their stronger round elimination lemma.

**Lower Bound:**
t = $\Omega(\log \log m / \log \log \log m)$ and t = $\Omega(\log n / \log \log n)$


## XX A generalization of a lower bound technique due to Fredman and Saks

**Authors:**
- Amir M. Ben-Amram
- Zvi Galil

**Year:** 2001

**Model:** cell-probe

**Problems Studied:**
- union-find
- prefix sums

**Techniques Used:**
- chronogram method
- Output Variability
- Problem Variability

**New Contribution:**
Generalizes the Fredman-Saks proof technique by separating it into two independent quantities: 'Output Variability' (characterizing the computation model) and 'Problem Variability' (characterizing the problem). This creates a reusable framework for proving lower bounds across different problems and models.

**Dependencies:**
    - **Technique:** chronogram method
    - **Origin paper:** Fredman and Saks, 'On the cell probe complexity of dynamic data structures' (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** The entire paper is a formal generalization and decomposition of this technique.

**Lower Bound:**
For Union-Find: $\Omega(\log n / \log \log n)$ per operation. For Prefix Sums: $\Omega(m \log n / \log b)$ for m operations with word size b.


## XX Simple Average-Case Lower Bounds for Approximate Near-Neighbor from Isoperimetric Inequalities

**Authors:**
- Yitong Yin

**Year:** 2016

**Model:** cell-probe model

**Problems Studied:**
- Average-case cell-probe complexity of the approximate near-neighbor (ANN) problem for deterministic or Las Vegas randomized algorithms.

**Techniques Used:**
- Richness Lemma (Rectangle Method)
- Cell-Sampling
- Isoperimetric Inequalities

**New Contribution:**
Proves a strong average-case lower bound for ANN by developing a more powerful version of the richness lemma using cell-sampling techniques. This establishes a tighter connection between cell-probe complexity and isoperimetric inequalities, extending prior worst-case results to the average-case for Las Vegas algorithms.

**Dependencies:**

    - **Technique:** Richness Lemma (Rectangle Method)
        - **Origin paper:** Miltersen, Nisan, Safra, and Wigderson (1998)
        - **Named in:** Miltersen, Nisan, Safra, and Wigderson (1998)
        - **How used:** The paper develops a stronger version of the richness lemma to handle average-case analysis.
        - **Technique:** Cell-Sampling
        - **Origin paper:** Panigrahy, Talwar, and Wieder (2010)
        - **Named in:** Panigrahy, Talwar, and Wieder (2010)
        - **How used:** The cell-sampling idea, later refined by Larsen (2012), is the core mechanism used to prove the paper's stronger richness lemma.
        - **Technique:** Connection to Isoperimetric Inequalities
        - **Origin paper:** Panigrahy, Talwar, and Wieder (2010)
        - **Named in:** Panigrahy, Talwar, and Wieder (2010) (as 'metric expansion')
        - **How used:** The paper builds on and refines this general approach to relate the data structure's complexity to the expansion properties of the underlying metric space.

**Lower Bound:**
$\Omega(d/\log s)$


## XX Equivalence of Systematic Linear Data Structures and Matrix Rigidity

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


## XX Lower Bounds on Non-Adaptive Data Structures Maintaining Sets of Numbers, from Sunflowers

**Authors:**
- Sivaramakrishnan Natarajan Ramamoorthy
- Anup Rao
- Rocco A. Servedio

**Year:** 2018

**Model:** cell-probe (non-adaptive)

**Problems Studied:**
- dynamic median
- dynamic minimum
- dynamic predecessor search

**Techniques Used:**
- Sunflower Lemma
- Encoding/Information-transfer argument
- Chronogram technique

**New Contribution:**
The paper provides the first cell-probe lower bounds for non-adaptive data structures that compute the median and minimum. It leverages the Sunflower Lemma to show that the non-adaptive constraint on memory access patterns creates an information bottleneck. If an operation were too fast, the memory cells accessed for a sequence of operations would form a large 'sunflower', whose core could be used to encode an amount of information that exceeds its storage capacity (w * |core| bits).

**Dependencies:**
    - **Technique:** Sunflower Lemma
    - **Origin paper:** Erdős and Rado - Intersection theorems for systems of sets (1960)
    - **Named in:** Erdős and Rado (1960)
    - **How used:** The main combinatorial tool used to force a structural property (the existence of a flower) on the memory access patterns, which then leads to a contradiction via an encoding argument.
    - **Technique:** Chronogram
    - **Origin paper:** Fredman and Saks - The cell probe complexity of dynamic data structures (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** Mentioned as a related, powerful technique for general dynamic data structure lower bounds, and used in some of the paper's own results.

**Lower Bound:**
For non-adaptive predecessor search: t_pred > $\Omega(\log n / (\log \log n + \log w)$) or the insertion time t_ins must be polynomial in n.


## XX Lower Bounds for Oblivious Near-Neighbor Search

**Authors:**
- Kasper Green Larsen
- Tal Malkin
- Omri Weinstein
- Kevin Yeo

**Year:** 2019

**Model:** oblivious cell-probe

**Problems Studied:**
- dynamic approximate-near-neighbor search (ANN)

**Techniques Used:**
- chronogram
- cell sampling

**New Contribution:**
The paper adapts the chronogram and cell-sampling techniques to the oblivious cell-probe model. It introduces a geometric partitioning trick to make the chronogram method work with the local sensitivity of ANN queries and uses a novel information-theoretic argument (a 'reverse Pinsker inequality') to handle information leakage from memory access patterns, making cell-sampling viable in a dynamic oblivious setting.

**Dependencies:**
    - **Technique:** chronogram
    - **Origin paper:** Fredman and Saks, 'The cell probe complexity of dynamic data structures' (1989)
    - **Named in:** Fredman and Saks, 'The cell probe complexity of dynamic data structures' (1989)
    - **How used:** The paper uses a 'geometric variation' of the chronogram method to partition updates into epochs, creating a hard distribution for the lower bound.
    - **Technique:** cell sampling
    - **Origin paper:** Panigrahy, Talwar, and Wieder, 'Lower bounds on near neighbor search via metric expansion' (2010)
    - **Named in:** Panigrahy, Talwar, and Wieder, 'Lower bounds on near neighbor search via metric expansion' (2010)
    - **How used:** The paper combines cell sampling with the chronogram method. It uses a new information-theoretic argument to simplify the original technique and adapt it to the dynamic, oblivious setting where memory cells can be overwritten.
    - **Technique:** oblivious cell-probe model
    - **Origin paper:** Larsen and Nielsen, 'Yes, there is an oblivious RAM lower bound!' (2018)
    - **Named in:** Larsen and Nielsen, 'Yes, there is an oblivious RAM lower bound!' (2018)
    - **How used:** The entire lower bound is proven within this model, which extends Yao's (1981) cell-probe model with a formal definition of statistical obliviousness for memory access patterns.

**Lower Bound:**
$\Omega(d*\log(n)$/(\log(\log(n))^2))


## XX Tighter Lower Bounds for Nearest Neighbor Search and Related Problems in the Cell Probe Model

**Authors:**
- Omer Barkol
- Yuval Rabani

**Year:** 2002

**Model:** cell-probe

**Problems Studied:**
- Nearest Neighbor Search (NNS) in the Hamming cube

**Techniques Used:**
- Reduction to asymmetric communication complexity
- Richness technique

**New Contribution:**
Improves the lower bound for NNS in the Hamming cube from $\Omega(\log d)$ to $\Omega(d/\log n)$ by showing that for a specific choice of the distance parameter λ, the communication matrix of the complement λ-neighbor problem avoids large monochromatic rectangles. This is achieved by analyzing the statistical independence of distances from a random database point to two faraway query points.

**Dependencies:**
    - **Technique:** Cell-probe model
    - **Origin paper:** Yao, 'Should tables be sorted?', 1981
    - **Named in:** Yao, 1981
    - **How used:** The paper proves lower bounds in this model of computation.
    - **Technique:** Reduction from cell-probe to communication complexity
    - **Origin paper:** Miltersen, 'Lower bounds for union-split-find related problems on random access machines', 1994
    - **Named in:** Miltersen, 1994
    - **How used:** To translate the cell-probe problem into a two-party communication problem that can be analyzed.
    - **Technique:** Richness technique
    - **Origin paper:** Miltersen, Nisan, Safra, and Wigderson, 'On data structures and asymmetric communication complexity', 1995
    - **Named in:** Miltersen et al., 1995
    - **How used:** As the core engine to prove the lower bound on the communication complexity of the λ-neighbor problem.

**Lower Bound:**
$\Omega(d/\log n)$ query time for NNS in the Hamming cube, given polynomial space. More generally, a tradeoff of s = 2^$\Omega(d/t)$ or b = n^$\Omega(1)$/t for space s, word size b, and time t.


## XX Stronger Cell Probe Lower Bounds via Local PRGs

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


## UU Dynamic Integer Sets with Optimal Rank, Select, and Predecessor Search

**Authors:**
- Mihai Patrascu
- Mikkel Thorup

**Year:** 2014

**Model:** word RAM

**Problems Studied:**
- Dynamic integer sets supporting insert, delete, predecessor, successor, rank, and select.

**Techniques Used:**
- Dynamic Fusion Trees
- Fusion Nodes
- Matching with Don't Cares

**New Contribution:**
Resolves an open problem from Ajtai et al. (1983) by creating a fully dynamic, implementable data structure on the word RAM for small sets using 'dynamic fusion nodes'. This is extended to larger sets with a dynamic fusion tree that achieves optimal time complexity for rank, select, and predecessor operations.

**Dependencies:**
    - **Technique:** Fusion Trees
    - **Origin paper:** Fredman and Willard, 'Surpassing the information theoretic bound with fusion trees', STOC 1990
    - **Named in:** Fredman and Willard, STOC 1990
    - **How used:** The core concept of using word-level parallelism and key compression is extended to be fully dynamic.
    - **Technique:** Constant-time small set operations (cell-probe)
    - **Origin paper:** Ajtai, Komlós, and Fredman, 'Hash functions for priority queues', FOCS 1983
    - **Named in:** Ajtai, Komlós, and Fredman, FOCS 1983
    - **How used:** The paper provides the first constructive word RAM solution to the problem posed and solved non-constructively in the cell-probe model by Ajtai et al.
    - **Technique:** Information Transfer Lower Bound
    - **Origin paper:** Fredman and Saks, 'The cell probe complexity of dynamic data structures', STOC 1989
    - **Named in:** Fredman and Saks, STOC 1989 (technique); later named 'chronogram method' by Pătraşcu and Demaine, STOC 2004
    - **How used:** The paper's upper bound is shown to be tight by matching the lower bound established by this work for the dynamic rank/select problem.
    - **Technique:** Rank/Select augmentation in a tree
    - **Origin paper:** Dietz, 'Optimal algorithms for list indexing and subset rank', WADS 1989
    - **Named in:** Dietz, WADS 1989
    - **How used:** The techniques for maintaining rank and select information are integrated into the dynamic fusion tree structure.

**Lower Bound:**
$O(\log n / \log w)$


## XX Don't rush into a union: take time to find your roots

**Authors:**
- Mihai Pătraşcu
- Mikkel Thorup

**Year:** 2011

**Model:** cell-probe

**Problems Studied:**
- incremental connectivity
- fully-dynamic connectivity
- union-find

**Techniques Used:**
- communication complexity reduction
- information transfer

**New Contribution:**
Demonstrates a 'threshold phenomenon' where an update time slightly below the $O(lgn/lglgn)$ barrier for union-find forces an explosive, near-linear query time. This is shown by proving that if updates are too fast to find tree roots, the data structure cannot organize information effectively, creating a communication bottleneck in the corresponding communication game.

**Dependencies:**
    - **Technique:** reduction to communication complexity
    - **Origin paper:** Fredman and Saks, 'The cell probe complexity of dynamic data structures', STOC 1989
    - **Named in:** Fredman and Saks, 1989
    - **How used:** The paper's core argument is a reduction to a two-player communication game where one player (Alice) knows recent updates and the other (Bob) must answer queries. The hard input distribution is explicitly based on the Fredman-Saks construction. A lower bound on the communication required proves the lower bound on the data structure's cell-probe complexity.

**Lower Bound:**
For incremental connectivity, $t_u$ = o(lgn/lglgn) implies $t_q$ >= n^(1-o(1)). For fully dynamic connectivity, $t_u$ = o(lgn) implies $t_q$ >= n^(1-o(1)).


## UU Near-optimal fully-dynamic graph connectivity

**Authors:**
- M. Thorup

**Year:** 2000

**Model:** Pointer machine (algorithm); Cell-probe (for optimality context)

**Problems Studied:**
- Fully-dynamic graph connectivity

**Techniques Used:**
- N/A (algorithmic upper bound, not a lower-bound proof)

**New Contribution:**
A near-optimal algorithm for fully-dynamic graph connectivity, with update time $O(\log n (\log \log n)$^3) and query time $O(\log n / \log \log \log n)$. The contribution is a new data structure, not a new lower-bound technique.

**Dependencies:**
    - **Technique:** Cell-probe lower bound for dynamic connectivity
    - **Origin paper:** Fredman and Henzinger (1995), and independently Miltersen et al. (1995)
    - **Named in:** N/A
    - **How used:** The paper's algorithm provides an upper bound that nearly matches this existing lower bound, thereby establishing the algorithm's near-optimality.

**Lower Bound:**
N/A (proves an upper bound)


## XX Optimal bounds for the predecessor problem and related problems

**Authors:**
- Paul Beame
- Faith E. Fich

**Year:** 2002

**Model:** cell-probe

**Problems Studied:**
- static and dynamic predecessor

**Techniques Used:**
- communication complexity reduction
- adversary argument
- Ajtai's combinatorial lemma

**New Contribution:**
The paper develops matching upper and lower bounds for the predecessor problem. The main novelty in the lower bound is the use of a more sophisticated hard distribution of inputs in the communication game framework. This refinement tightens previous bounds. The paper also presents a new data structure, inspired by the lower bound argument, that achieves this optimal time complexity.

**Dependencies:**
    - **Technique:** cell-probe model
        - **Origin paper:** Yao - 1981 - Should tables be sorted?
        - **Named in:** Yao - 1981 - Should tables be sorted?
        - **How used:** The lower bounds are proven in the cell-probe model, which is a general model for data structure lower bounds.
        - **Technique:** communication complexity game
        - **Origin paper:** Yao - 1979 - Some complexity questions related to distributive computing
        - **Named in:** Miltersen - 1994 - Lower bounds for Union-Split-Find related problems on random access machines
        - **How used:** The cell-probe algorithm is viewed as a two-party communication game between a Querier and a Responder, a technique applied to data structures by Miltersen.
        - **Technique:** combinatorial lemma for lower bounds
        - **Origin paper:** Ajtai - 1988 - A lower bound for finding predecessors in Yao's cell probe model
        - **Named in:** Ajtai - 1988 - A lower bound for finding predecessors in Yao's cell probe model
        - **How used:** A modification of a combinatorial lemma from Ajtai's 1988 paper forms the basis of the lower bound argument.
        - **Technique:** language-theoretic framework for lower bounds
        - **Origin paper:** Miltersen - 1994 - Lower bounds for Union-Split-Find related problems on random access machines
        - **Named in:** Miltersen - 1994 - Lower bounds for Union-Split-Find related problems on random access machines
        - **How used:** The lower bound is proved in a general language-theoretic framework involving 'indecisive languages' introduced by Miltersen.

**Lower Bound:**
$\Omega(min(\log \log N / \log \log \log N, \log n / \log \log n)$)


## XX The cell probe complexity of succinct data structures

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


## XX On dynamic bit-probe complexity

**Authors:**
- Mihai Pătraşcu
- Corina E. Tarniţă

**Year:** 2007

**Model:** bit-probe

**Problems Studied:**
- dynamic language membership
- partial sums
- dynamic connectivity
- greater-than problem
- predecessor search
- dynamic word problems

**Techniques Used:**
- chronogram

**New Contribution:**
Refines the chronogram technique by using a randomized epoch construction and analyzing cell reads instead of writes. This allows for proving super-logarithmic lower bounds, breaking a barrier of the classic method. Also provides tight upper bounds for several problems.

**Dependencies:**
    - **Technique:** chronogram
        - **Origin paper:** Fredman and Saks (1989)
        - **Named in:** Pătraşcu and Demaine (2004)
        - **How used:** The paper's main result is a direct and subtle improvement of the chronogram method, enabling stronger lower bounds.

**Lower Bound:**
$\Omega((\log n / \log \log n)$^2) for dynamic connectivity; $\Omega(\log_b n)$ for partial sums.


## XX Adapt or die: Polynomial lower bounds for non-adaptive dynamic data structures

**Authors:**
- Joshua Brody
- Kasper Green Larsen

**Year:** 2015

**Model:** cell-probe

**Problems Studied:**
- Primarily the Indexing Problem and Set Disjointness Problem for non-adaptive data structures. Also applications to graph reachability, subgraph connectivity, and range mode.

**Techniques Used:**
- Encoding argument
- Communication complexity reduction

**New Contribution:**
The paper demonstrates that restricting dynamic data structures to be non-adaptive allows for the proof of polynomial cell-probe lower bounds, breaking the polylogarithmic barrier that holds for adaptive structures. It formalizes different notions of non-adaptivity and connects non-adaptive data structures to the wire complexity of depth-2 circuits.

**Dependencies:**
    - **Technique:** Cell-Probe Model
    - **Origin paper:** Yao (1981)
    - **Named in:** Yao (1981)
    - **How used:** The paper's results are proven within the cell-probe model, restricted to non-adaptive algorithms.
    - **Technique:** Communication Complexity Reduction
    - **Origin paper:** Miltersen et al. (1998)
    - **Named in:** Miltersen et al. (1998)
    - **How used:** A reduction from the Set Disjointness (DISJ) communication problem is used to prove the lower bound for the Set Disjointness data structure problem with memoryless updates.
    - **Technique:** Encoding Argument
    - **Origin paper:** Shannon (1948)
    - **Named in:** Shannon (1948)
    - **How used:** An encoding argument, based on Shannon's source coding theorem, is used to prove the lower bound for the Indexing problem with a non-adaptive query algorithm.
    - **Technique:** Multiphase Problem Framework
    - **Origin paper:** Pătraşcu (2010)
    - **Named in:** Pătraşcu (2010)
    - **How used:** The problems studied are identified as special cases of the multiphase problem, providing context for their difficulty and the importance of achieving polynomial lower bounds.

**Lower Bound:**
For non-adaptive query algorithms on the Indexing problem: t_q = $\Omega(n/w)$ or t_u = $\Omega(k/w)$. For memoryless update algorithms on the Set Disjointness problem: t_q = $\Omega(n/w)$.


## XX Amortized Dynamic Cell-Probe Lower Bounds from Four-Party Communication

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


## XX New Unconditional Hardness Results for Dynamic and Online Problems

**Authors:**
- Raphael Clifford
- Allan Grønlund
- Kasper Green Larsen

**Year:** 2015

**Model:** cell-probe

**Problems Studied:**
- Pătraşcu's Multiphase Problem
- Online Matrix-Vector Multiplication
- Dynamic Matrix-Vector Multiplication

**Techniques Used:**
- Threshold lower bound
- Reduction from Blocked Lopsided Set Disjointness
- Chronogram technique with Cell Sampling

**New Contribution:**
Introduces a new type of 'threshold' lower bound, proving that for some problems, a very fast query time necessitates an update time slow enough to compute a full lookup table. It applies this and other refined techniques to achieve improved unconditional lower bounds for the Multiphase Problem and matrix-vector multiplication, circumventing previous barriers in applying cell-sampling-based methods.

**Dependencies:**
    - **Technique:** Chronogram
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** Used to partition a sequence of updates into epochs of geometrically decreasing size to analyze the number of cells probed.
    - **Technique:** Cell Sampling
    - **Origin paper:** Panigrahy et al. (2010)
    - **Named in:** Panigrahy et al. (2010)
    - **How used:** Combined with the chronogram technique to argue that queries must probe cells from multiple epochs, following the framework from Larsen (2012).
    - **Technique:** Blocked Lopsided Set Disjointness (Blocked-LSD)
    - **Origin paper:** Pătraşcu (2008)
    - **Named in:** Pătraşcu (2008)
    - **How used:** A reduction from this two-party communication game is used to prove the threshold lower bound for the Multiphase Problem.
    - **Technique:** Multiphase Problem Definition
    - **Origin paper:** Pătraşcu (2010)
    - **Named in:** Pătraşcu (2010)
    - **How used:** The paper studies this problem, which was introduced as a candidate for proving polynomial lower bounds for dynamic problems.

**Lower Bound:**
For the Multiphase problem, t_u = k^(1-o(1))/w for t_q = o(\log k / \log n). For dynamic matrix-vector multiplication, t_q = $\Omega(min( (n \log|F| \log(n/w)$) / \log^2(t_u*w/\log|F|), n^2 \log|F|/w )).


## XX Upper and lower bounds on the power of advice

**Authors:**
- A. Chattopadhyay
- J. Edmonds
- Faith Ellen
- T. Pitassi

**Year:** 2016

**Model:** Communication Complexity

**Problems Studied:**
- The power of advice in a two-player communication model for dynamic data structure lower bounds.

**Techniques Used:**
- Analysis of an asymmetric two-party communication model with one-way advice.

**New Contribution:**
Refutes a conjecture by Pătraşcu by showing that advice can cause an exponential or quadratic reduction in communication complexity for certain problems. It also establishes a logarithmic relationship between randomized and deterministic complexity in this model and provides a new proof for a time-update trade-off lower bound for non-adaptive dynamic data structures.

**Dependencies:**
    - **Technique:** Communication model with one-way advice
    - **Origin paper:** Introduced by Mihai Pătraşcu in his work on the multiphase problem and dynamic data structure lower bounds.
    - **Named in:** Mihai Pătraşcu's work on the multiphase problem.
    - **How used:** The paper directly analyzes this model to refute a conjecture Pătraşcu had made about it.

**Lower Bound:**
A strong lower bound on the trade-off between query time and amortized update time for non-adaptive dynamic data structures (specifics not available in summaries).


## XX Crossing the logarithmic barrier for dynamic Boolean data structure lower bounds

**Authors:**
- Kasper Green Larsen
- Omri Weinstein
- Huacheng Yu

**Year:** 2018

**Model:** Cell-probe

**Problems Studied:**
- Dynamic boolean data structure problems, especially 2D range parity (range counting over F2).

**Techniques Used:**
- Weak simulation via one-way communication protocols
- Cell sampling
- Peak-to-Average Lemma using Chebyshev polynomials

**New Contribution:**
Introduces a 'weak simulation' method to prove the first super-logarithmic lower bounds for dynamic *boolean* data structure problems. This overcomes the large-output requirement of prior techniques by using a novel 'Peak-to-Average' lemma based on low-degree polynomials.

**Dependencies:**
    - **Technique:** Chronogram method
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** e.g., Pătraşcu and Demaine (2004)
    - **How used:** The paper's approach is a refinement of the chronogram-based framework used in prior works like Larsen (2012), adapting it to the boolean setting.
    - **Technique:** Cell Sampling
    - **Origin paper:** Panigrahy, Talwar, and Wieder (2010)
    - **Named in:** Panigrahy, Talwar, and Wieder (2010)
    - **How used:** The paper provides a new algorithmic angle on the cell sampling method, allowing it to be applied effectively to problems where queries reveal only one bit of information.

**Lower Bound:**
$\Omega(\log^1.5 n)$ on query time for dynamic 2D range parity.


## XX Yes, There is an Oblivious RAM Lower Bound!

**Authors:**
- Kasper Green Larsen
- Jesper Buus Nielsen

**Year:** 2018

**Model:** Oblivious Cell Probe Model

**Problems Studied:**
- Online Oblivious RAM (ORAM) bandwidth overhead

**Techniques Used:**
- Information Transfer

**New Contribution:**
Adapts the information transfer method by using the ORAM's computational indistinguishability property. An entropy argument on a randomized input sequence forces a high cost, which must carry over to all other sequences to maintain security, thereby strengthening the original Goldreich-Ostrovsky lower bound by removing the 'balls-in-bins' and statistical security assumptions.

**Dependencies:**
    - **Technique:** Information Transfer
    - **Origin paper:** Pătraşcu and Demaine, 2006
    - **Named in:** Pătraşcu and Demaine, 2006
    - **How used:** The core proof framework, which assigns memory accesses to nodes in an operation tree. The paper's contribution is a novel way to force a large number of accesses to be assigned to each node.
    - **Technique:** ORAM definition and original lower bound
    - **Origin paper:** Goldreich and Ostrovsky, 1996
    - **Named in:** Goldreich and Ostrovsky, 1996
    - **How used:** Provided the foundational problem and the original, more restricted, lower bound that this work strengthens.
    - **Technique:** Online ORAM definition
    - **Origin paper:** Boyle and Naor, 2016
    - **Named in:** Boyle and Naor, 2016
    - **How used:** Defined the specific 'online' model of ORAM that this paper proves a lower bound for, highlighting the shortcomings of previous bounds.
    - **Technique:** Cell-Probe Model
    - **Origin paper:** Yao, 1981
    - **Named in:** Yao, 1981
    - **How used:** The underlying computational model which is extended to an 'oblivious' version to capture client-side memory and security guarantees.

**Lower Bound:**
$\Omega(\log n)$ bandwidth overhead (more precisely $\Omega(\log(nr/m)$))


## XX A lower bound for finding predecessors in Yao's cell probe model

**Authors:**
- M. Ajtai

**Year:** 1988

**Model:** cell-probe

**Problems Studied:**
- Predecessor search

**Techniques Used:**
- Recursive reduction on the number of probes
- Probabilistic method

**New Contribution:**
Proved the first super-constant lower bound for the predecessor problem, showing that Willard's $O(\log \log q)$ algorithm is optimal. The core contribution is the novel recursive reduction proof technique.

**Dependencies:**
    - **Technique:** Cell-probe model
    - **Origin paper:** A. Yao, 'Should tables be sorted', 1981
    - **Named in:** A. Yao, 'Should tables be sorted', 1981
    - **How used:** The paper uses the cell-probe model as the formal framework for analyzing the data structure's complexity.
    - **Technique:** Predecessor search upper bound
    - **Origin paper:** D. E. Willard, 'logarithmic worst case range queries are possible in space $O(n)$', 1983
    - **Named in:** D. E. Willard, 'logarithmic worst case range queries are possible in space $O(n)$', 1983
    - **How used:** The paper proves a lower bound that matches the upper bound established by Willard's algorithm, proving its optimality.

**Lower Bound:**
$\Omega(\log \log q)$


## XX Tight bounds for the partial-sums problem

**Authors:**
- M. Pătraşcu
- E. D. Demaine

**Year:** 2004

**Model:** cell-probe

**Problems Studied:**
- online partial-sums

**Techniques Used:**
- Information Transfer
- Chronogram
- Kolmogorov Complexity

**New Contribution:**
The paper develops a general framework for proving cell-probe lower bounds by applying Kolmogorov complexity. It analyzes the 'information transfer' across a partition of the operation timeline, which is structured as a tree. This refines the chronogram method by using incompressibility to quantify the minimum communication (cell probes) required between different time intervals on average.

**Dependencies:**
    - **Technique:** Chronogram
    - **Origin paper:** Fredman and Saks, 'The cell probe complexity of dynamic data structures' (STOC 1989)
    - **Named in:** Fredman and Saks, 'The cell probe complexity of dynamic data structures' (STOC 1989)
    - **How used:** The paper's lower bound framework is a significant refinement and generalization of the chronogram idea, analyzing communication between intervals in a more structured way (a tree over time) and using Kolmogorov complexity to formalize the argument.

**Lower Bound:**
$\Omega(1 + \log n / \log(b/δ)$)


## XX The bit probe complexity measure revisited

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


## XX Super-logarithmic Lower Bounds for Dynamic Graph Problems

**Authors:**
- Kasper Green Larsen
- Huacheng Yu

**Year:** 2025

**Model:** cell-probe

**Problems Studied:**
- Dynamic Reachability in directed acyclic graphs (DAGs) under edge insertions.

**Techniques Used:**
- Chronogram-based reduction to a communication game

**New Contribution:**
Provides the first super-logarithmic unconditional lower bound for a natural dynamic graph problem. The main technical contribution is an adaptation of a prior communication game framework to handle problems with non-uniform ('biased') query answers, which was a barrier for problems like reachability.

**Dependencies:**
    - **Technique:** Reduction from dynamic problem to a communication game for decision problems
    - **Origin paper:** Larsen, Weinstein, and Yu (2020)
    - **Named in:** Larsen, Weinstein, and Yu (2020)
    - **How used:** The paper directly expands on this framework, adapting it for non-uniform answer distributions.
    - **Technique:** Chronogram
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Fredman and Saks (1989)
    - **How used:** The chronogram is the underlying technique used to boost a static lower bound by a logarithmic factor, which is the foundation of the entire approach.
    - **Technique:** Cell Sampling
    - **Origin paper:** Panigrahy et al. (2010)
    - **Named in:** Panigrahy et al. (2010)
    - **How used:** The proof of the static lower bound within the framework relies on cell sampling arguments.

**Lower Bound:**
t_q = $\Omega( (\log^(3/2)$ n) / (\log^2(t_u * w)) )


## XX Randomization does not help searching predecessors

**Authors:**
- Mihai Pătraşcu
- Mikkel Thorup

**Year:** 2007

**Model:** cell-probe

**Problems Studied:**
- static predecessor search
- 2-dimensional range queries
- approximate nearest neighbor search

**Techniques Used:**
- Randomized Cell-Probe Elimination

**New Contribution:**
Extends the deterministic 'cell-probe elimination' technique from Pătraşcu and Thorup (2006) to randomized algorithms. It shows that for the predecessor problem, the lower bounds match the deterministic case, making randomization provably unhelpful. The main novelty is handling the interplay of silent errors and query rejects in the randomized setting.

**Dependencies:**
    - **Technique:** First superconstant lower bound for predecessor search
        - **Origin paper:** Ajtai (1988)
        - **Named in:** N/A
        - **How used:** The ultimate origin of the proof strategy.
        - **Technique:** Round Elimination Lemma
        - **Origin paper:** Miltersen, Nisan, Safra, Wigderson (1995/1998)
        - **Named in:** Miltersen, Nisan, Safra, Wigderson (1995/1998)
        - **How used:** Formalized Ajtai's proof into a reusable communication complexity tool, which inspired the technique in this paper.
        - **Technique:** Cell-Probe Elimination (Deterministic)
        - **Origin paper:** Pătraşcu and Thorup (2006)
        - **Named in:** Pătraşcu and Thorup (2006)
        - **How used:** The direct predecessor technique. It was the first to prove a bound higher than communication complexity for this problem. This paper adapts it for randomization.

**Lower Bound:**
$\Omega(\log \log U)$ for predecessor search with near-linear space, matching the van Emde Boas upper bound. A tight trade-off for all space parameters is shown.


## XX Mihai Pătraşcu: obituary and open problems

**Authors:**
- Mikkel Thorup

**Year:** 2013

**Model:** cell-probe

**Problems Studied:**
- dynamic prefix sums
- dynamic trees
- set intersection
- succinct data structures
- 2D range counting

**Techniques Used:**
- This paper is a survey, not a primary research paper. It discusses Pătraşcu's body of work, which includes novel combinatorial arguments, information transfer arguments, and the 'multiphase problem' framework.

**New Contribution:**
This paper serves as a tribute to Mihai Pătraşcu, summarizing his profound contributions to data structure lower bounds and outlining the major open problems in the field. It does not introduce a new technical result but rather contextualizes Pătraşcu's work, such as his breakthrough logarithmic lower bounds and his unification of different proof techniques.

**Dependencies:**
    - **Technique:** Chronogram method for dynamic lower bounds
    - **Origin paper:** Fredman and Saks, 'The cell probe complexity of dynamic data structures' (1989)
    - **Named in:** Pătraşcu and Demaine, 'logarithmic lower bounds in the cell-probe model' (2004) or later papers.
    - **How used:** The paper discusses how Pătraşcu's 2004 work with Demaine was the first to break the $\Omega(\log n / \log \log n)$ barrier established by the chronogram technique, by using a new, direct combinatorial argument to achieve a tight $\Omega(\log n)$ bound.

**Lower Bound:**
The paper does not establish a new lower bound. It prominently discusses the $\Omega(\log n)$ bound for dynamic prefix sums achieved by Pătraşcu and Demaine in 2004, which was a major breakthrough.


## XX Static data structure lower bounds imply rigidity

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


## XX Tight cell probe bounds for succinct Boolean matrix-vector multiplication

**Authors:**
- Diptarka Chakraborty
- Lior Kamma
- Kasper Green Larsen

**Year:** 2018

**Model:** cell-probe

**Problems Studied:**
- Succinct Boolean matrix-vector multiplication

**Techniques Used:**
- Information transfer (encoding argument)

**New Contribution:**
Provides a near-tight lower bound by developing a novel encoding argument that strengthens the standard information transfer technique for succinct data structures from tr = $\Omega(Π)$ to tr = $\Omega(Π \log m)$, where m is the number of possible queries. This is the first technique to achieve a polynomial lower bound of this form for this problem.

**Dependencies:**
    - **Technique:** Cell-probe model
    - **Origin paper:** Yao - 1981 - Should Tables Be Sorted?
    - **Named in:** Yao - 1981
    - **How used:** The fundamental model of computation for the lower bound.
    - **Technique:** Information transfer for succinct data structures
    - **Origin paper:** Gál & Miltersen - 2007 - The cell probe complexity of succinct data structures
    - **Named in:** Gál & Miltersen - 2007
    - **How used:** The paper's technique is a significant strengthening of the general information transfer method (tr=$\Omega(Π)$) established in earlier works like this.
    - **Technique:** Specific encoding argument
    - **Origin paper:** Bringmann & Larsen - 2013 - Succinct Sampling from Discrete Distributions
    - **Named in:** N/A
    - **How used:** The paper explicitly states its encoding argument is 'inspired by' the techniques in this paper.

**Lower Bound:**
tr = $\Omega(n³)$ for space redundancy r between n and n²/4, and t = $\Omega(n²)$ for r < n.


## XX Local decodability of the Burrows-Wheeler transform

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



# Here summaries turn to shit, Tulasi is trying to fix it




## XX Limits of Preprocessing for Single-Server PIR

**Authors:** Giuseppe Persiano, Kevin Yeo
**Year:** 2022
**Model:** Cell-Probe (Static, Cryptographic)
**Problems Studied:** Single-Server Private Information Retrieval (PIR) with Preprocessing.


#### Techniques Used

* **Cell Sampling / Incompressibility (Cryptographic Adaptation)**
* **Information Theory / Entropy Argument**


#### New Contribution

Proves a significantly stronger lower bound for **Single-Server PIR with Preprocessing** than prior work, achieving a computational lower bound of $tr = \Omega(n \log n)$.

* **Methodology:** The core technical advance is a **novel fusion of the Cell Sampling/Incompressibility technique with cryptographic privacy guarantees**. This is used to construct a powerful polynomial-time adversary that can violate privacy unless the time-space trade-off is sufficiently high, leading to a contradiction via an impossible encoding argument.


#### Dependencies

* **Technique:** Cell Sampling / Incompressibility
  * **Origin paper:** Panigrahy et al. (2010) (Context)
  * **Named in:** Panigrahy et al.
  * **How used:** The established technique is adapted to use the cryptographic property of privacy (in addition to correctness) to strengthen the adversarial argument.


#### Lower Bound

* **Computational PIR with Preprocessing:** $t \cdot r = \Omega(n \log n)$ when redundancy $r = \Omega(\log n)$.
* **Information-Theoretic PIR with Preprocessing:** $t + r = \Omega(n)$.


## XX Optimal Non-Adaptive Cell Probe Dictionaries and Hashing

**Authors:** Kasper Green Larsen, Rasmus Pagh, Giuseppe Persiano, Toniann Pitassi, Kevin Yeo, Or Zamir
**Year:** 2024
**Model:** Cell-Probe (Static, Non-Adaptive)
**Problems Studied:** Static Dictionary Problem, Static Membership Problem.


#### Techniques Used

* **Hall's Marriage Theorem (Upper Bound Context)**
* **Reduction to Communication Complexity (Lower Bound)**
* **Cell Sampling (Incompressibility) (Implied)**


#### New Contribution

Provides **provably optimal upper and lower bounds** for the **non-adaptive** data structure model solving the **Dictionary/Membership problem**.

* **Optimality:** The lower bound mathematically proves that their presented data structure (which generalizes a solution by Buhrman et al.) is optimal, establishing an inherent complexity gap between non-adaptive (multi-probe) and 1-round adaptive (constant-time) algorithms.


#### Dependencies

* **Technique:** Non-Adaptive Model
  * **Origin paper:** Brody and Larsen (2015)
  * **Named in:** Brody and Larsen
  * **How used:** The entire analysis is centered on the constraints of this restricted model, validating the need for adaptivity to achieve the fastest query times.


#### Lower Bound

* **Static Non-Adaptive Dictionary:** $t=\Omega(\log(u/n)/\log(s/n))$ probes (tight).

### XX Tight Cell-Probe Lower Bounds for Dynamic Succinct Dictionaries

**Authors:** Tianxiao Li, Jingxun Liang, Huacheng Yu, Renfei Zhou
**Year:** 2023
**Model:** Cell-Probe (Dynamic, Succinct)
**Problems Studied:** Dynamic Succinct Dictionaries (key-only and key-value variants).


#### Techniques Used

* **Information Transfer Tree Argument (Space-Time Adaptation)**
* **Communication Game (Outer Game / Information-Theoretic Contradiction)**


#### New Contribution

Proves a **matching cell-probe lower bound** for the time-space trade-off achieved by the state-of-the-art succinct dictionary (Bender et al.), showing it is **optimal**.

* **Methodology:** Introduces a **novel argument to the Information Transfer Tree framework** that explicitly links time complexity ($t$) to **space constraints (redundancy $R$)**.
* **Result:** Achieves the **first cell-probe lower bound on the trade-off between space and update time** for general data structures, demonstrating that update time is bounded even when query time is unconstrained.


#### Dependencies

* **Technique:** Information Transfer Tree Argument
  * **Origin paper:** Pătraşcu and Demaine (2004)
  * **Named in:** Pătraşcu and Demaine
  * **How used:** The framework is adapted to analyze amortized probe costs across a tree of meta-operations, enabling the quantification of the $t-R$ trade-off.
* **Technique:** Succinct Dictionary Upper Bounds
  * **Origin paper:** Bender et al.
  * **Named in:** Bender et al.
  * **How used:** The lower bound is explicitly tailored to match the performance of this existing algorithm, proving its optimality.


#### Lower Bound

* **Dynamic Succinct Dictionary:** Expected operational time $\Omega(k)$ for redundancy $R=O(n\log^{(k)}n)$.
* **Dynamic Key-Value Dictionary (Update-Only):** Expected update time $\Omega(k)$ regardless of query time.

### !!!! New Sampling Lower Bounds via the Separator

**Authors:** Emanuele Viola
**Year:** 2023
**Model:** Cell-Probe / Decision Forest
**Problems Studied:** Sampling complexity of Rank and Predecessor distributions.


#### Techniques Used

* **Cell-Probe Sampling Separator (The Separator) (New Framework)**
* **Comet Combinatorial Structure**
* **Reduction from Sampling to Data Structure Lower Bounds**


#### New Contribution

Introduces the **Cell-Probe Sampling Separator**, a new technique used to obtain new separations within complexity classes (like $\text{AC}^0$) and a hierarchy theorem for sampling complexity.
* **Unification:** The Separator tool is used to give a new proof for the Pătraşcu-Viola data-structure lower bound for Rank, effectively **unifying sampling and data-structure lower bounds**.

#### Dependencies

* **Technique:** Data Structure Lower Bound for Rank
  * **Origin paper:** Pătraşcu and Viola
  * **Named in:** Pătraşcu and Viola
  * **How used:** The new Separator technique provides a simplified, alternative proof for this known lower bound.

#### Lower Bound

* Used to confirm the established lower bound for Rank.

## XX A Cell Probe Lower Bound for the Predecessor Search Problem in PRAM

Authors: Peyman Afshani, Nodari Sitchinava

Year: 2025

Model: CRCW PRAM (Concurrent-Read, Concurrent-Write Parallel RAM) / Cell-Probe

Problems Studied: Static Predecessor Search on $l$-bit integers in a parallel computation model.

 

### Techniques Used

- **Probe Elimination (Parallel Adaptation)**

- **Information Theory (Conditional Entropy Argument)**

 

### New Contribution

Presents the **first non-trivial lower bound** for the static **Predecessor Search** problem in any **PRAM model with concurrent read capabilities**.

- **Methodology:** The proof adapts the deterministic **Probe Elimination technique** (from Pătraşcu and Thorup) to the parallel CRCW PRAM setting to account for multiple entangled memory accesses in the same time step.

- **Result:** Demonstrates a fundamental limit on the achievable speedup using $K$ processors, showing that query time still requires $\Omega(\log_K \log n)$ worst-case time under near-linear space.

 

### Dependencies

- **Technique:** Probe Elimination / Time-Space Trade-offs for Predecessor Search

  - **Origin paper:** Pătraşcu and Thorup (2006)

  - **Named in:** Pătraşcu and Thorup

  - **How used:** Provides the core sequential lower bound framework that this paper extends to the parallel domain.

- **Technique:** PRAM Upper Bounds

  - **Origin paper:** Implied by prior PRAM work

  - **Named in:** N/A

  - **How used:** The result is contrasted with existing PRAM upper bounds (like $O(\log_K n)$ for CREW PRAM) to show the necessity of the time cost.

### XX Certificates in Data Structures

**Authors:** Yaoyu Wang, Yitong Yin
**Year:** 2014
**Model:** Cell-Probe (Static, Deterministic/Nondeterministic)
**Problems Studied:** Approximate Near Neighbor (ANN), Partial Match, Reachability, Range Counting.


#### Techniques Used

* **Richness Method (for Certificates)**
* **Direct-Sum Richness Lemma (for Certificates)**


#### New Contribution

Introduces the notion of **certificates** (nondeterministic cell probes).

* **Technique Amplification:** The core innovation is proving that the classic **Richness Lemma** and the **Direct-Sum Richness Lemma** hold for this stronger, nondeterministic model, and yield **better parameters**.
* **Result:** Used to achieve the highest known cell-probe lower bounds for several problems, including a groundbreaking $\Omega(d)$ bound for ANN in the strictly linear space regime.


#### Dependencies

* **Technique:** Richness Method / Direct-Sum Richness Lemma
  * **Origin paper:** Miltersen et al., Pătraşcu and Thorup
  * **Named in:** Miltersen et al., Pătraşcu and Thorup
  * **How used:** The paper develops a stronger version of these foundational tools for the nondeterministic certificate model.


#### Lower Bound

* $\Omega(d)$ for ANN when space is strictly linear.


## ??? Towards Tight Lower Bounds for Range Reporting on the RAM

**Authors:** Allan Grønlund, Kasper Green Larsen
**Year:** 2016
**Model:** Word-RAM / Cell-Probe
**Problems Studied:** Orthogonal Range Reporting; Lower bounds for the intermediate **Ball-Inheritance Problem (BIP)**.


#### Techniques Used

* **Reduction from Range Reporting to Ball-Inheritance Problem (Context)**
* **Cell-Probe Lower Bounds**
* **Information Theory (Encoding/Contradiction Argument)**


#### New Contribution

Provides **tight cell-probe lower bounds for the Ball-Inheritance Problem (BIP)**, a generic subproblem that encapsulated all prior algorithmic approaches for **Orthogonal Range Reporting**.

* **Impact:** By proving BIP itself is tight across a large parameter range, this result effectively **rules out** any further progress for Range Reporting algorithms that rely on the BIP reduction, necessitating new high-level algorithmic ideas.


#### Dependencies

* **Technique:** Ball-Inheritance Problem
  * **Origin paper:** Pătraşcu and Thorup (Implicitly in Range Reporting)
  * **Named in:** N/A
  * **How used:** The problem is explicitly targeted as the complexity bottleneck that limited past Range Reporting algorithms.


#### Lower Bound

* **Ball-Inheritance Problem:** Achieves a tight lower bound on the space-time trade-off for a large range of parameters.

###  XX Tight Cell-Probe Bounds for Online Hamming Distance Computation

**Authors:** Raphaël Clifford, Markus Jalsenius, Benjamin Sach
**Year:** 2013
**Model:** Cell-Probe (Online/Streaming)
**Problems Studied:** Online Hamming Distance Computation.


#### Techniques Used

* **Information Transfer Method**
* **Fixed String Construction (Non-Constructive/Probabilistic)**
* **Binary Tree Decomposition (Amortization Argument)**


#### New Contribution

[cite_start]Presents the first time complexity lower bound for **exact Online Hamming Distance computation**, establishing a **tight $\Theta(\frac{\delta}{w}\log n)$** bound[cite: 1, 10].

* [cite_start]**Methodology:** The proof constructs a **hard fixed string** using a probabilistic method (based on vector sums and coding theory) to ensure high conditional entropy in the output stream, making the **Information Transfer** method effective[cite: 10].
* [cite_start]**Optimality:** The provided lower bound is matched by existing algorithms, proving optimality in the cell-probe model[cite: 10].


#### Dependencies

* **Technique:** Information Transfer Method
  * [cite_start]**Origin paper:** Pătraşcu and Demaine (2004) [cite: 10]
  * [cite_start]**Named in:** Pătraşcu and Demaine [cite: 10]
  * [cite_start]**How used:** Provides the core proof framework for analyzing amortized time complexity over a sequence of operations[cite: 10].


#### Lower Bound

* [cite_start]**Online Hamming Distance:** $\Omega(\frac{\delta}{w}\log n)$ amortized time per output (where $\delta$ is symbol size, $w$ is word size)[cite: 10].


## TODO Meldable heaps and boolean union-find

**Authors:**
- Haim Kaplan, Nira Shafrir, Robert E. Tarjan

**Year:** 

**Model:** Cell Probe

**Problems Studied:**
- Meldable Heaps (modified operations: decrease-key, delete without heap parameter), Boolean Union-Find (union, find as binary predicate).

**Techniques Used:**

- Reduction from Boolean Union-Find to Meldable Heaps, Lower bounds for classical Union-Find.

**New Contribution:**
The paper shows that for modified meldable heaps, one of the operations (find-min, decrease-key, or meld) must take non-constant time, contrasting with the original data type. It introduces Boolean Union-Find as a weaker version of Union-Find and proves that lower bounds for classical Union-Find also hold for Boolean Union-Find.


## TODO A Fully Dynamic Algorithm for Recognizing and Representing Proper Interval Graphs

**Authors:**
- Pavol Hell, Ron Shamir, Roded Sharan

**Year:** 

**Model:** Cell Probe

**Problems Studied:**
- Fully Dynamic Proper Interval Graph Recognition and Representation, Dynamic Connectivity in Proper Interval Graphs.

**Techniques Used:**
- Reduction from Helpful Parity Prefix Sum (HPPS).

**New Contribution:**
The paper presents a near-optimal fully dynamic algorithm for recognizing and representing proper interval graphs. It also proves a lower bound for this problem, showing its algorithm is nearly optimal.


## TODO Lower bounds for dynamic transitive closure, planar point location, and parentheses matching

**Authors:**
- Thore Husfeldt, Theis Rauhe, Søren Skyum

**Year:** 

**Model:** Cell Probe (with logarithmic cell size)

**Problems Studied:**
- Dynamic Transitive Closure, Dynamic Planar Point Location, Dynamic Parentheses Matching (Dyck languages), Dynamic Word Problem for Free Group, Dynamic Prefix Majority, Dynamic Prefix Equality, Signed Prefix Sum.

**Techniques Used:**
- Reduction from Signed Prefix Sum to Dynamic Planar Point Location, Dynamic Transitive Closure, and Dynamic Parentheses Matching.

**New Contribution:**
The paper introduces a new technique for proving lower bounds for dynamic algorithms in the cell probe model. This technique is used to derive lower bounds for a variety of seemingly unrelated dynamic problems.


## TODO Range Selection and Median: Tight Cell Probe Lower Bounds and Adaptive Data Structures

**Authors:**

- Allan Grønlund Jørgensen, Kasper Green Larsen

**Year:** 

**Model:** Word-RAM, Cell Probe

**Problems Studied:**
- Range Selection, Range Median, Prefix Selection, Bounded Rank Prefix Selection, Fixed Rank Range Selection.

**Techniques Used:**
- Cell Probe Lower Bounds, Communication Game, Hard Instances (bit-reversal permutation).

**New Contribution:**
The paper proves tight cell probe lower bounds for range selection, prefix selection, and range median, showing that all three variants are equally hard. It also presents a linear space adaptive data structure for range selection.

### RRR 📝 Cell probe lower bounds and approximations for range mode

**Authors:** M. Greve, A. G. Jørgensen, K. D. Larsen, J. Truelsen
**Year:** 2010
**Model:** Cell-Probe (Static)
**Problems Studied:** Range Mode, Range $k$-Frequency, Approximate Range Mode.


#### Techniques Used

* **Reduction from 2D Rectangle Stabbing**
* **Reduction from 4-Sided 3D Orthogonal Range Emptiness**


#### New Contribution

Presents the **first known lower bounds** for the **Range Mode** data structure problem and the **Range $k$-Frequency** problem.

* **Hardness:** The lower bounds are established through a chain of **reductions** from known hard geometric problems (2D Rectangle Stabbing and 4-Sided 3D Orthogonal Range Emptiness), transferring the established complexity barrier of orthogonal range queries to the Range Mode problem.


#### Dependencies

* **Technique:** Reduction from Geometric Problems
  * **Origin paper:** Pătraşcu et al. (Context for geometric hardness)
  * **Named in:** N/A
  * **How used:** The technique relies on the presumed hardness of canonical geometric problems to establish the complexity of Range Mode.


#### Lower Bound

* 


## Fully Dynamic Cycle-Equivalence in Graphs

**Authors:**
- Monika Rauch Henzinger

**Year:** 

**Model:** Cell Probe

**Problems Studied:**

- Fully Dynamic Cycle-Equivalence in Graphs, Dynamic Connectivity.

**Techniques Used:**
- Reduction from Parity Prefix Sum (PPS) to Fully Dynamic Cycle-Equivalence.

**New Contribution:**
The paper presents the first fully dynamic algorithm for maintaining the cycle-equivalence relation in general graphs. It also shows a lower bound for this problem in the cell probe model.


## TODO Lower Bounds for Fully Dynamic Connectivity Problems in Graphs

**Authors:**

**Year:** 

**Model:** Cell-Probe

**Problems Studied:**
- Fully Dynamic k-Edge Connectivity, Fully Dynamic k-Vertex Connectivity, Fully Dynamic Planarity Testing.

**Techniques Used:**
- Reduction from Helpful Parity Prefix Sum (HPPS).

**New Contribution:**
The paper proves lower bounds on the complexity of maintaining fully dynamic k-edge or k-vertex connectivity in plane graphs and in (k-1)-vertex connected graphs. It also shows an amortized lower bound for fully dynamic planarity testing in embedded graphs. These are the first lower bounds for fully dynamic connectivity problems.


## XX The cell probe complexity of dynamic data structures

**Authors:** M. Fredman, M. Saks
**Year:** 1989
**Model:** Cell-Probe (Dynamic)
**Problems Studied:** Dynamic List Representation, Subset Rank, Partial Sums, Set Union.


#### Techniques Used

* **Chronogram Method (Time Stamps)**
* **Adversary Argument**
* **Amortization Argument**


#### New Contribution

A **seminal paper** that formally introduced the **Cell-Probe Model** as a general, unrestrictive complexity model for proving lower bounds on dynamic data structures.

* **The Technique:** Introduced the highly influential **Chronogram Method** (or time-stamp argument), which tracks the last modification time of memory cells to prove amortized and worst-case lower bounds.
* **Result:** Established the long-standing initial lower bounds of $\Omega(\log n / \log\log n)$ for core dynamic problems like List Representation and Subset Rank. It also affirmed Tarjan's $\Omega(m\alpha(m, n))$ conjecture for Set Union in the cell-probe model.


#### Dependencies

* **Technique:** Cell-Probe Model (Conceptual Precursor)
  * **Origin paper:** Yao (1981)
  * **Named in:** Yao (1981)
  * **How used:** Cited as the origin of the static model, which this paper extended to dynamic problems.


#### Lower Bound

* **List Representation / Subset Rank:** $\Omega(\log n / \log\log n)$ amortized time per operation.
* **Set Union (Union-Find, $b=\log n$):** $\Omega(m\alpha(m, n))$ total time for $m$ finds and $n-1$ unions.


## ?? A Little Advice Can Be Very Helpful

**Authors:**

**Year:** 

**Model:** Communication Complexity (AB model)

**Problems Studied:**
- Set Disjointness, Inner Product, Boolean Functions.

**Techniques Used:**
- Communication Complexity, Direct Product Theorems, Min-Max Principle.

**New Contribution:**
The paper proves several surprising results about Pătraşcu's AB communication model. It shows that Boolean functions requiring linear randomized communication complexity in the two-party model can have exponentially smaller deterministic complexity in the AB model. It also refutes Pătraşcu's conjecture that the asymmetric version of hard problems remains hard in his model.

### XX An Optimal Randomized Cell Probe Lower Bound for Approximate Nearest Neighbor Searching

**Authors:** Amit Chakrabarti, Oded Regev
**Year:** 2010
**Model:** Cell-Probe (Static, Randomized, Two-Sided Error)
**Problems Studied:** Approximate Nearest Neighbor (ANN) Search on the Hamming Cube.


#### Techniques Used

* [cite_start]**Round Elimination Lemma (Information-Theoretic Adaptation)** [cite: 5, 8]
* [cite_start]**Reduction from Cell-Probe to Asymmetric Communication Complexity** [cite: 5, 8]
* [cite_start]**Adversary Argument / Communication Game** [cite: 8]


#### New Contribution

[cite_start]Provides the **first optimal randomized cell-probe lower bound** for Approximate Nearest Neighbor (ANN) search on the Hamming cube, closing a major open problem by matching known upper bounds[cite: 5, 8].

* [cite_start]**Methodology:** The proof employs a powerful adaptation of the **Round Elimination Lemma** using information theory to effectively analyze randomized, multi-round communication protocols[cite: 5, 8]. [cite_start]This established a robust separation between the approximate and exact versions of the problem[cite: 8].


#### Dependencies

* **Technique:** Round Elimination Lemma
  * **Origin paper:** Miltersen et al. (1998) [cite_start][cite: 5, 8]
  * [cite_start]**Named in:** Miltersen et al. [cite: 5, 8]
  * [cite_start]**How used:** The technique is adapted using information theory to handle randomized protocols for the specific communication problem derived from the ANN query[cite: 5].
* **Technique:** Lower Bounds for Exact Nearest Neighbor Search (Context)
  * **Origin paper:** Borodin et al. (1999) [cite_start][cite: 8]
  * [cite_start]**Named in:** Borodin et al. [cite: 8]
  * [cite_start]**How used:** Provides the deterministic and exact context that this work generalizes to the randomized, approximate setting[cite: 8].


#### Lower Bound

* [cite_start]**ANN on Hamming Cube (Randomized):** $\Omega(\log\log d / \log\log\log d)$ worst-case query time for polynomial space data structures (where $d$ is the dimension)[cite: 8].

### XX A Geometric Approach to Lower Bounds for Approximate Near-Neighbor Search and Partial Match

**Authors:** Rina Panigrahy, Kunal Talwar, Udi Wieder
**Year:** 2008
**Model:** Cell-Probe (Static, Randomized)
**Problems Studied:** Approximate Near-Neighbor (ANN) Search on the Boolean Hypercube, Partial Match Problem.


#### Techniques Used

* **Geometric Argument (Isoperimetric Inequalities)**
* **Cell Sampling / Incompressibility (Novel Application)**
* **Reduction to Asymmetric Communication Complexity (Context)**


#### New Contribution

Introduces a powerful **geometric approach** to prove static data structure lower bounds, relying on properties of the underlying metric space.

* **Technique:** Formalizes an argument using **Isoperimetric Inequalities** (Metric Expansion) combined with a novel application of the **Cell Sampling** paradigm.
* **Result:** Provides the **first super-logarithmic unconditional lower bound** ($\Omega(\log n / \log\log n)$) for ANN searching against general data structures (for near-linear space), significantly improving prior communication complexity bounds.


#### Dependencies

* **Technique:** Cell Sampling / Incompressibility
  * **Origin paper:** (Implicitly used earlier)
  * **Named in:** This paper explicitly names and develops the technique in a geometric context.
* **Technique:** Randomized Lower Bounds for ANN
  * **Origin paper:** Chakrabarti and Regev
  * **Named in:** Chakrabarti and Regev
  * **How used:** The paper establishes a stronger bound than those achieved by prior communication complexity approaches.


#### Lower Bound

* **ANN (Near-Linear Space):** $\Omega(\log n / \log\log n)$ query time for constant approximation.
* **Partial Match:** Space $S \ge n^{1 + \Omega(1/t)}$ for $t$ probes.

### XX A Lower Bound for Succinct Rank Queries

**Authors:** Mihai Pătraşcu
**Year:** 2009
**Model:** Cell-Probe (Static, Succinct)
**Problems Studied:** Succinct Rank Queries.


#### Techniques Used

* **Information Theory / Encoding Argument (Succinct Regime)**
* **Time-Redundancy Trade-off Analysis**


#### New Contribution

Proves a lower bound for **succinct rank queries** that shows the resulting redundancy/query trade-off is **essentially optimal**.

* **Result:** This work provided a **qualitative improvement** to previous bounds by showing an exponential dependence between query time and redundancy. This type of lower bound is crucial for verifying the optimality of space-efficient data structures.


#### Dependencies

* **Technique:** Information Theory
  * **Origin paper:** Gál and Miltersen (2007) (Context)
  * **Named in:** Gál and Miltersen
  * **How used:** The proof is based on an information-theoretic contradiction argument common to proving lower bounds for succinct data structures.


#### Lower Bound

* Shows an exponential dependence between query time and redundancy (details match bounds in Pătraşcu and Viola 2010).


## Further Unifying the Landscape of Cell Probe Lower Bounds

**Authors:**

**Year:** 

**Model:** 

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



### XX Lower bounds for 2-dimensional range counting

**Authors:** Mihai Pătraşcu
**Year:** 2007
**Model:** Cell-Probe (Static and Dynamic); Group Model
**Problems Studied:** 2-dimensional Orthogonal Range Counting.


#### Techniques Used

* **Many Probes per Epoch (Chronogram refinement)**
* **Reduction to Communication Games**


#### New Contribution

Achieves **almost optimal bounds** for 2D orthogonal range counting in the Group Model and Cell-Probe Model, substantially improving previous bounds.

* **Dynamic Breakthrough:** The $\Omega((\log n \log\log n)^2)$ bound broke the long-standing dynamic barrier in the Group Model. This relied on forcing the algorithm to probe **many cells within a single time epoch**.
* **Static Breakthrough:** Achieved $\Omega(\log n / \log\log n)$ in the general cell-probe model for near-linear space, matching known upper bounds.


#### Dependencies

* **Technique:** Chronogram Method
  * **Origin paper:** Fredman and Saks (1989)
  * **Named in:** Fredman and Saks
  * **How used:** The framework relies on the epoch structure of the Chronogram method.


#### Lower Bound

* **Dynamic (Group Model):** $\Omega((\log n \log\log n)^2)$ time per operation.
* **Static (Cell-Probe, Near-Linear Space):** $\Omega(\log n / \log\log n)$ time per query.



### ?? Time-space trade-offs for predecessor search

**Authors:** Mihai Pătraşcu, Mikkel Thorup
**Year:** 2006
**Model:** Cell-Probe (Static, Deterministic)
**Problems Studied:** Static Predecessor Search.


#### Techniques Used

* **Cell-Probe Elimination (New Compression Argument)**
* **Asymmetric Communication Complexity (Separation Tool)**


#### New Contribution

Develops a **new general technique** for static lower bounds that: 1) **breaks the Communication Complexity Barrier** and 2) provides the first lower bound separating **near-linear** from **polynomial space**.

* **Core Technique:** This method, called **Cell-Probe Elimination**, showed that the standard reduction to communication complexity was inherently too weak to capture the full time-space trade-off.
* **Result:** For near-linear space in a polynomial universe, the query time is $\Theta(\log l)$, proving the classic **van Emde Boas tree is optimal** in this case.


#### Dependencies

* **Technique:** Reduction to Asymmetric Communication Games
  * **Origin paper:** Miltersen et al. (1995)
  * **Named in:** Miltersen et al.
  * **How used:** Acknowledged as the standard, insufficient precursor that the new technique surpasses.


#### Lower Bound

* **Predecessor Search (Near-Linear Space, Polynomial Universe):** $\Theta(\log l)$ query time.


## TODO Cell-probe lower bounds for the partial match problem

**Authors:**
- T. S. Jayram, Ravi Kumar, Yuval Rabani, Subhash Khot

**Year:** 

**Model:** Cell Probe

**Problems Studied:**
- Partial match problem.

**Techniques Used:**
- Two-party asymmetric randomized communication complexity.

**New Contribution:**
The paper shows randomized lower bounds in the cell-probe model for the partial match problem, significantly improving previous lower bounds.


## XX On data structures and asymmetric communication complexity

**Authors:**
- Peter Bro Miltersen, Noam Nisan, Shmuel Safra, Avi Wigderson

**Year:** 

**Model:** Cell Probe, Communication Complexity

**Problems Studied:**
- Static data structure problems, trade-offs between bits sent by two players in communication complexity.

**Techniques Used:**
- Asymmetric communication complexity, round elimination lemma.

**New Contribution:**
Introduces two generally applicable methods for proving lower bounds in communication complexity, with applications to new lower bounds for data structures in the cell probe model. Presents a "round elimination" lemma.

## XX A lower bound on the complexity of approximate nearest-neighbor searching on the hamming cube

Authors: Amit Chakrabarti, Bernard Chazelle, Benjamin Gum, Alexey Lvov

Year: 1999

Model: Cell-Probe (Static, Deterministic)

Problems Studied: Approximate Nearest-Neighbor (ANN) Searching on the Hamming Cube.

 

### Techniques Used

- **Reduction to Asymmetric Communication Complexity**

- **Round Elimination Lemma** (Implied by adversarial strategy)

 

### New Contribution

Establishes an $\Omega(\log\log d / \log\log\log d)$ lower bound on the worst-case query time for the deterministic Approximate Nearest-Neighbor (ANN) problem in the cell probe model.

- **Hardness Proof Strategy:** The proof relies on a sophisticated adversarial strategy in a communication game context that forces the number of communication rounds (which corresponds to cell probes) to be large. This established a major logarithmic complexity barrier for this problem.

 

### Dependencies

- **Technique:** Reduction to Asymmetric Communication Complexity

  - **Origin paper:** Miltersen et al.

  - **Named in:** Miltersen et al.

  - **How used:** The complexity model for the adversarial argument is rooted in the asymmetric communication framework.

- **Technique:** Round Elimination

  - **Origin paper:** Miltersen et al.

  - **Named in:** Miltersen et al.

  - **How used:** The adversarial strategy is essentially a constructive application of the round elimination principle to force many query rounds.

### ?? 3. 📝 Marked ancestor problems

**Authors:** S. Alstrup, T. Husfeldt, T. Rauhe
**Year:** 1998
**Model:** Cell-Probe
**Problems Studied:** Marked Ancestor Problem, Planar Range Searching, Priority Search Trees.


#### Techniques Used

* [cite_start]**Reduction from Marked Ancestor Problem (Hardness Primitive)** [cite: 1]
* [cite_start]**Adversary Argument / Communication Complexity (Implicitly)** [cite: 1]


#### New Contribution

[cite_start]Provides **tight upper and lower bounds** for the **Marked Ancestor Problem** (maintaining marks on tree nodes and querying the nearest marked ancestor)[cite: 1].

* [cite_start]**Unification by Reduction:** Establishes this problem as a versatile **hard primitive**, proving that tight bounds for it can be transferred via simple reductions to many seemingly unrelated static and dynamic problems, including planar range searching, priority search trees, and static tree Union-Find[cite: 1].


#### Dependencies

* **Technique:** Cell-Probe Lower Bounds (General Dynamic Methods)
  * **Origin paper:** Fredman and Saks
  * **Named in:** Fredman and Saks
  * [cite_start]**How used:** The complexity of the Marked Ancestor problem is rooted in the general techniques used for dynamic structures, resulting in a logarithmic bound[cite: 1].


#### Lower Bound

* [cite_start]**Marked Ancestor Problem (Worst-Case):** $\Theta(\log n)$ per operation[cite: 1].
* [cite_start]**Derived Problems (e.g., Planar Range Searching):** $\Omega(\log n)$ lower bounds[cite: 1].


## !!! Cell-probe lower bounds from online communication complexity

**Authors:**
- Josh Alman, Joshua R. Wang, Huacheng Yu

**Year:** 

**Model:** Cell Probe, Online Communication Complexity

**Problems Studied:**
- Online set intersection, Group Range problem, Dynamic Connectivity problem for forests.

**Techniques Used:**
- Online communication complexity.

**New Contribution:**
Introduces an online model for communication complexity and uses it to prove tight cell-probe lower bounds for dynamic data structure problems.



### !!! Semi-Direct Sum Theorem and Nearest Neighbor under l_infty

**Authors:** Mark Braverman, Young Kun Ko
**Year:** 2018
**Model:** Decision Tree / Cell-Probe (under certain parameter assumptions)
**Problems Studied:** $c$-Approximate Nearest Neighbor (ANN) search under the $l_{\infty}$ norm.


#### Techniques Used

* [cite_start]**Semi-Direct Sum Theorem (New Framework)** [cite: 1]
* [cite_start]**Information Complexity (Lower Bound Tool)** [cite: 1]
* [cite_start]**Reduction to Asymmetric Communication Complexity** [cite: 1]


#### New Contribution

[cite_start]Introduces the **Semi-Direct Sum Theorem** as a new formal framework for proving randomized asymmetric communication lower bounds, particularly for functions structured as a disjunction (OR) over independent instances[cite: 1].

* [cite_start]**Simplification:** Shows that to prove a strong lower bound for the combined problem, it suffices to prove a lower bound for a single component[cite: 1].
* [cite_start]**Application:** Proves an information lower bound on the $l_{\infty}$ ANN problem, confirming that the randomized complexity matches the best known deterministic result, thus proving **randomization does not help** in this setting[cite: 1].


#### Dependencies

* **Technique:** Asymmetric Communication Lower Bounds (Richness Lemma)
  * **Origin paper:** Miltersen et al.
  * **Named in:** Miltersen et al.
  * [cite_start]**How used:** The Semi-Direct Sum Theorem avoids the limitations of the traditional combinatorial richness lemma when dealing with randomized complexity[cite: 1].


#### Lower Bound

* [cite_start]**ANN in $l_{\infty}$ (Randomized):** Proves the optimality of the existing space/approximation trade-off for decision trees and constant-probe cell-probe data structures, demonstrating that randomization provides no asymptotic speedup[cite: 1].

### XX Lower bounds for high dimensional nearest neighbor search and related problems

**Authors:** Allan Borodin, Rafail Ostrovsky, Yuval Rabani
**Year:** 1999
**Model:** Cell-Probe (Static) / Asymmetric Communication Model
**Problems Studied:** Exact Nearest Neighbor Search (NNS) and Exact Partial Match in high dimensions.


#### Techniques Used

* [cite_start]**Reduction from Cell-Probe to Asymmetric Communication Complexity** [cite: 1]
* [cite_start]**Richness Method (Implicitly)** [cite: 1]


#### New Contribution

[cite_start]Provides the **first non-trivial asymptotic lower bounds** for the **exact** versions of Nearest Neighbor Search (NNS) and Partial Match in high dimensions in a general model[cite: 1].

* [cite_start]**Hardness:** This provides evidence for the "curse of dimensionality" in exact search, contrasting with the approximate version[cite: 1]. [cite_start]The bounds are proved by formalizing a complexity trade-off using **asymmetric communication complexity**[cite: 1].


#### Dependencies

* **Technique:** Asymmetric Communication Model
  * **Origin paper:** Miltersen (1994)
  * **Named in:** Miltersen et al.
  * [cite_start]**How used:** The complexity model for deriving cell-probe trade-offs is rooted in this model[cite: 1].


#### Lower Bound

* [cite_start]Non-trivial asymptotic lower bounds derived via the asymmetric communication complexity framework[cite: 1].

### ?? Hardness of Nearest Neighbor under L-infinity

**Authors:** Alexandr Andoni, Dorian Croitoru, Mihai Patrascu
**Year:** 2008
**Model:** Decision Tree, Cell-Probe (Constant-Probe)
**Problems Studied:** Nearest Neighbor Search (NNS) under the $L_{\infty}$ norm.


#### Techniques Used

* [cite_start]**Reduction to Asymmetric Communication Complexity** [cite: 1]
* [cite_start]**Information Theory / Entropy Arguments** [cite: 1]


#### New Contribution

[cite_start]Proves a lower bound for the **asymmetric communication complexity of NNS under $L_{\infty}$**, indicating that the best known randomized space/approximation trade-off for this metric is **optimal**[cite: 1].

* [cite_start]**Optimality Confirmation:** This result confirms that the unorthodox bound achieved by Indyk for this problem is likely optimal for decision trees and constant-probe data structures, providing evidence for the metric's difficulty[cite: 1].


#### Dependencies

* **Technique:** Randomized Upper Bound for $L_{\infty}$ NNS
  * **Origin paper:** Indyk (1998)
  * **Named in:** Indyk (1998)
  * [cite_start]**How used:** The lower bound is cited as matching this unconventional upper bound, proving optimality[cite: 1].
* **Technique:** Reduction to Asymmetric Communication Complexity
  * **Origin paper:** Miltersen et al.
  * **Named in:** Miltersen et al.
  * [cite_start]**How used:** The complexity is analyzed by translating it into an asymmetric communication problem[cite: 1].


#### Lower Bound

* [cite_start]**$L_{\infty}$ NNS:** The existing space/approximation trade-off is proven optimal for decision trees and constant-probe data structures[cite: 1].


## TODO A cell probe lower bound for dynamic nearest-neighbour searching

**Authors:**
- Stephen Alstrup, Theis Husfeldt, Thore Rauhe

**Year:** 

**Model:** Cell Probe

**Problems Studied:**
- Dynamic nearest-neighbour searching.

**Techniques Used:**
- Not explicitly stated in the title/abstract, but likely involves communication complexity or information theory given the context of other papers by these authors.

**New Contribution:**
Provides a cell probe lower bound for dynamic nearest-neighbour searching.


## XX Dynamic Parameterized Problems and Algorithms

**Authors:**
- Josh Alman
- Matthias Mnich
- Virginia Vassilevska Williams

**Year:** 2020

**Model:** Dynamic data structures for NP-hard problems; cell probe and word-RAM models; update/query time as function of both instance size and parameter (fixed-parameter tractability context).

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



## 

**Authors:**

**Year:** 

**Model:** 

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



## 

**Authors:**

**Year:** 

**Model:** 

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



## 

**Authors:**

**Year:** 

**Model:** 

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



## 

**Authors:**

**Year:** 

**Model:** 

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



## 

**Authors:**

**Year:** 

**Model:** 

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



## 

**Authors:**

**Year:** 

**Model:** 

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



## 

**Authors:**

**Year:** 

**Model:** 

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



## 

**Authors:**

**Year:** 

**Model:** 

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



## 

**Authors:**

**Year:** 

**Model:** 

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



## 

**Authors:**

**Year:** 

**Model:** 

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



## 

**Authors:**

**Year:** 

**Model:** 

**Problems Studied:**

**Techniques Used:**

**New Contribution:**



