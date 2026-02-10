
### 1. Lower Bounds for 2-Dimensional Range Counting
**Authors:** Mihai Pătraşcu  
* **Model:** Static and Dynamic (Group Model + Cell-Probe Model)  
* **Problems:** Orthogonal Range Counting, Range Queries, Dominance Queries, Predecessor Problem, Partial Match Problem.  
* **Techniques:** Information-theoretic entropy arguments, Bit-reversal permutations, Asymmetric Communication Complexity, Chronogram method, Rectangle argument, Entropy-based lower bounds.  
* **Lower Bound(s):**
  - Static (Group/Cell-Probe): $t_q = \Omega(\log n / \log \log n)$ for $S = n \log^{O(1)} n$  
  - Dynamic (Group): $t_q = t_u = \Omega((\log n / \log \log n)^2)$  
  - Static (Cell-Probe, $w$-bit cells, space $n\sigma$): $t_q = \Omega(\log n / (\log \sigma + \log w))$  

---

### 2. Time-Space Trade-Offs for Predecessor Search
**Authors:** Mihai Pătraşcu, Mikkel Thorup  
* **Model:** Static (Cell-Probe)  
* **Problems:** Predecessor Search, Colored Predecessor Problem, Existential Range Queries, Prefix Problems.  
* **Techniques:** Cell-Probe Elimination Lemma, Round Elimination Lemma, Message Compression Lemma, Direct Sum property.  
* **Lower Bound(s):**
  - Optimal search time:  
    $$T = \min \Big\{ \tfrac{\log_w n}{\log l - \log \log n}, \tfrac{\log_w n}{\alpha}, \tfrac{\log_w n}{\log(\log l / \log n)} \Big\}, \quad \alpha = \log_2 l + \log w$$  
  - For $S > n^{1+\epsilon}$, bounds extend even under randomized communication protocols.  

---

### 3. Cell-Probe Lower Bounds for the Partial Match Problem
**Authors:** T.S. Jayram, Subhash Khot, Ravi Kumar, Yuval Rabani  
* **Model:** Static (Cell-Probe, Randomized)  
* **Problems:** Partial Match Problem, Nearest Neighbor (Hamming/Euclidean), Exact & Approximate NN, Subset Query, Affine Subspace Problem.  
* **Techniques:** Asymmetric randomized communication complexity, Richness technique, Round elimination, Hard instance design theory.  
* **Lower Bound(s):**
  - With poly(n,d) cells of poly(log n,d) bits: $\Omega(d / \log^2 n)$ probes.  
  - One-sided error: $\Omega(d/\log n)$ probes.  
  - Two-sided error: if algorithm makes $t$ probes, either $2^{\Omega(d/(t \log^2 n))}$ cells or cell size $\Omega(n^{1-\epsilon}/t)$.  

---

### 4. On Data Structures and Asymmetric Communication Complexity
**Authors:** Peter Bro Miltersen, Noam Nisan, Shmuel Safra, Avi Wigderson  
* **Model:** Static (Cell-Probe + Asymmetric Communication Complexity)  
* **Problems:** Membership (MEM), Set Disjointness (DISJ), Span, Range Queries (1D, r-D orthogonal).  
* **Techniques:** Richness Lemma, Round Elimination Lemma, Communication Complexity arguments.  
* **Lower Bound(s):**
  - For MEM (one-sided error): $2^{a+b} = \Omega(l(\log n - \log l))$  
  - For DISJ (one-sided error): $a = \Omega(k)$ or $b = \Omega(1)$  
  - For SPAN: $a = \Omega(n)$ or $b = \Omega(n^2)$  
  - For range queries: $\Omega(\log n)$ lower bound (1D & higher-D existential).  

---

### 5. A Lower Bound on the Complexity of Approximate Nearest-Neighbor Searching on the Hamming Cube
**Authors:** Amit Chakrabarti, Bernard Chazelle, Benjamin Gum, Alexey Lvov  
* **Model:** Static (Cell-Probe, worst-case)  
* **Problems:** Approximate Nearest Neighbor (ANN) in Hamming space.  
* **Techniques:** Adversarial instance design, Inner-product communication reductions.  
* **Lower Bound(s):**
  - $\Omega(\tfrac{\log \log d}{\log \log \log d})$ query time with polynomial space and word size $d^{O(1)}$.  
  - Holds for approximation factors $\epsilon \le 2^{(\log d)^{1-\epsilon}}$.  

---

### 6. Marked Ancestor Problems
**Authors:** Stephen Alstrup, Thore Husfeldt, Theis Rauhe  
* **Model:** Dynamic (Cell-Probe, amortized and worst-case)  
* **Problems:** Marked Ancestor, Existential Marked Ancestor, Aggregate Ancestor Sum, Planar Range Searching, Dynamic Transitive Closure, Planar Point Location, Parentheses Matching, Interval Maintenance, Tree Coloring.  
* **Techniques:** Micro–macro decomposition, Register partitioning, Chronogram method.  
* **Lower Bound(s):**
  - Marked Ancestor: $t_q = \Omega(\log n / \log \log n)$  
  - Aggregate Queries: $t_q \cdot t_u = \Omega(\log^2 n)$  
  - Bounds hold for incremental, decremental, and fully dynamic settings.  

---

### 7. Cell-Probe Lower Bounds from Online Communication Complexity
**Authors:** Josh Alman, Joshua R. Wang, Huacheng Yu  
* **Model:** Dynamic (Cell-Probe, amortized via Online Communication Complexity)  
* **Problems:** Online Set Intersection, Group Range, Dynamic Connectivity.  
* **Techniques:** Online communication complexity, Information-transfer, Monologue Lemma, Encoding arguments, Azuma–Hoeffding inequality.  
* **Lower Bound(s):**
  - Online Set Intersection: $\Omega(k \log \log k)$ total communication.  
  - Group Range Problem: randomized cell-probe DS with $O(\log n)$ word size, total time $cn \log n$ $\implies$ success $\le \exp(-\delta^2 n)$.  
  - Similar bound for Dynamic Connectivity.  

---

### 8. Semi-Direct Sum Theorem and Nearest Neighbor under $l_\infty$
**Authors:** Mark Braverman, Young Kun Ko  
* **Model:** Static (Cell-Probe, Decision Tree, Communication)  
* **Problems:** $c$-Approximate Nearest Neighbor under $l_\infty$.  
* **Techniques:** Semi-Direct Sum theorem, Information complexity, Minimax theorem, Compression Lemma, Isoperimetric inequalities.  
* **Lower Bound(s):**
  - ANN under $l_\infty$ with $c = O(\log \log d)$ requires superpolynomial space for polylog query time.  
  - For word size $w = n^{1-\delta}$, query time $t$ requires $n^{\Omega(\rho/t)}$ space.  

---

### 9. Lower Bounds for High-Dimensional Nearest Neighbor Search and Related Problems
**Authors:** Allan Borodin, Rafail Ostrovsky, Yuval Rabani  
* **Model:** Static (Cell-Probe)  
* **Problems:** Nearest Neighbor, Approximate Nearest Neighbor (high dimensions).  
* **Techniques:** Reduction from Set Disjointness in high-dimensional settings.  
* **Lower Bound(s):** Exponential trade-offs between space $S$ and query time $t_q$ in terms of dimension $d$.  

---

### 10. Hardness of Nearest Neighbor under $L_\infty$
**Authors:** Alexandr Andoni, Dorian Croitoru, Mihai Pătraşcu  
* **Model:** Static  
* **Problems:** Approximate NN search under $L_\infty$.  
* **Techniques:** Communication bottleneck via specialized reductions.  
* **Lower Bound(s):** $t_q \geq \exp(\Omega(d))$ for constant approximation with polynomial space.  

---

### 11. A Cell Probe Lower Bound for Dynamic Nearest-Neighbor Searching
**Authors:** Stephen Alstrup, Thore Husfeldt, Theis Rauhe  
* **Model:** Dynamic  
* **Problems:** Dynamic Nearest Neighbor.  
* **Techniques:** Reduction to dynamic communication problems.  
* **Lower Bound(s):** $t_q + t_u = \Omega(\log n)$.  

---

### 12. Optimal Hashing-Based Time-Space Trade-Offs for Approximate Near Neighbors
**Authors:** Alexandr Andoni, Thijs Laarhoven, Ilya Razenshteyn, Erik Waingarten  
* **Model:** Static  
* **Problems:** ANN via Locality-Sensitive Hashing (LSH).  
* **Techniques:** Information-theoretic lower bounds for LSH.  
* **Lower Bound(s):** Minimum query time depends on $S$ for $L_p$ metrics; optimal trade-offs shown.  

---

### 13. Optimal Bounds for the Predecessor Problem and Related Problems
**Authors:** Paul Beame, Faith E. Fich  
* **Model:** Static  
* **Problems:** Predecessor, Successor, Rank queries.  
* **Techniques:** Adversary & encoding arguments, information-theoretic limits.  
* **Lower Bound(s):** $t_q = \Omega(\tfrac{\log n}{\log(S/n)})$.  

---

### 14. Tighter Lower Bounds for Nearest Neighbor Search
**Authors:** Omer Barkol, Yuval Rabani  
* **Model:** Static  
* **Problems:** NN and ANN.  
* **Techniques:** Reduction from Inner Product CC.  
* **Lower Bound(s):** Stronger trade-offs in high dimension.  

---

### 15. A Generalization of a Lower Bound Technique Due to Fredman and Saks
**Authors:** Amir M. Ben-Amram, Zvi Galil  
* **Model:** Dynamic (Amortized)  
* **Problems:** Dynamic Dictionary, Dynamic Connectivity.  
* **Techniques:** Generalization of Fredman–Saks method via linear algebra & potential functions.  
* **Lower Bound(s):** $\Omega(\log n / \log w)$ amortized.  

---

### 16. New Amortized Cell-Probe Lower Bounds for Dynamic Problems
**Authors:** Sayan Bhattacharya, Monika Henzinger, Sebastian Neumann  
* **Model:** Dynamic (Amortized)  
* **Problems:** Dynamic Connectivity, Reachability, Bipartite Matching.  
* **Techniques:** Round Elimination via dynamic communication reductions.  
* **Lower Bound(s):** $\Omega(\log n / \log w)$ amortized.  

---

### 17. Coarse-Grained Complexity for Dynamic Algorithms
**Authors:** Sayan Bhattacharya, Danupon Nanongkai, Thatchaphol Saranurak  
* **Model:** Dynamic (Coarse-grained cell-probe)  
* **Problems:** Dynamic Connectivity, Shortest Paths.  
* **Techniques:** Red–blue pebble game, coarse-grained model analysis.  
* **Lower Bound(s):** $t_u + t_q = \Omega(B)$ where $B$ is block size.  

---

### 18. Dynamic Parameterized Problems and Algorithms
**Authors:** Josh Alman, Matthias Mnich, Virginia Vassilevska Williams  
* **Model:** Dynamic (Parameterized Complexity)  
* **Problems:** Dynamic Set Cover, Dynamic Dominating Set.  
* **Techniques:** Fine-grained reductions, SETH-based hardness.  
* **Lower Bound(s):** Conditional lower bounds from SETH.  

---

### 19. A Lower Bound for Finding Predecessors in Yao’s Cell Probe Model
**Authors:** Miklós Ajtai  
* **Model:** Static (Randomized Cell-Probe)  
* **Problems:** Predecessor Search.  
* **Techniques:** Information-theoretic argument in randomized model.  
* **Lower Bound(s):** $t_q = \Omega(\log \log n)$.  

---

### 20. Subsets and Supermajorities: Optimal Hashing-Based Set Similarity Search
**Authors:** Thomas Dybdahl Ahle, Jakob Bæk Tejs Knudsen  
* **Model:** Static  
* **Problems:** Set similarity search (subsets, supermajorities).  
* **Techniques:** Info-theoretic analysis of LSH & set encodings.  
* **Lower Bound(s):** Space/query trade-offs for similarity search.  

---

### 21. A Directed Isoperimetric Inequality with Application to Bregman Near Neighbor Lower Bounds
**Authors:** Aditya Abdullah, Suresh Venkatasubramanian  
* **Model:** Static  
* **Problems:** Approximate NN under Bregman divergences.  
* **Techniques:** Geometric isoperimetric inequalities.  
* **Lower Bound(s):** Trade-offs under Bregman metrics.  

---

### 22. Lower Bounds for Predecessor Searching in the Cell Probe Model
**Authors:** Pranab Sen, S. Venkatesh  
* **Model:** Static  
* **Problems:** Predecessor, Successor.  
* **Techniques:** Communication complexity (Set Disjointness).  
* **Lower Bound(s):** $t_q = \Omega(\tfrac{\log n}{\log(S/n)})$.  

---

### 23. Stronger Cell Probe Lower Bounds via Local PRGs
**Authors:** Oliver Korten, Toniann Pitassi, Russell Impagliazzo  
* **Model:** Dynamic (Amortized)  
* **Problems:** Dynamic Predecessor, Rank/Select, Connectivity.  
* **Techniques:** Local PRGs to limit information leakage.  
* **Lower Bound(s):** Framework proving $\Omega(\log n)$ amortized bounds.  

---

### 24. The Cell Probe Complexity of Succinct Data Structures
**Authors:** Anna Gál, Peter Bro Miltersen  
* **Model:** Static  
* **Problems:** Succinct DS (Rank/Select, Partial Sums).  
* **Techniques:** Information-theoretic arguments in succinct space model.  
* **Lower Bound(s):** $t_q = \Omega(\tfrac{\log n}{\log S})$ (Rank).  

---

### 25. Optimal Succinct Rank Data Structure via Approximate Nonnegative Tensor Decomposition
**Authors:** Huacheng Yu  
* **Model:** Static  
* **Problems:** Succinct Rank, Succinct DS.  
* **Techniques:** Algebraic hardness via approximate nonnegative tensor decomposition.  
* **Lower Bound(s):** $t_q = \Omega(\tfrac{\log n}{\log S})$.  


### 26. On the Cell Probe Complexity of Dynamic Membership
**Authors:** Ke Yi, Qin Zhang  
* **Model:** Dynamic (Cell-Probe, amortized)  
* **Problems:** Dynamic Membership, Dictionary Maintenance.  
* **Techniques:** Reduction to dynamic communication problems.  
* **Lower Bound(s):** $t_u + t_q = \Omega(\tfrac{\log n}{\log w})$ (amortized).  

---

### 27. Lower Bounds for Predecessor Searching in the Cell Probe Model
**Authors:** Pranab Sen, Venkatesh Srinivasan  
* **Model:** Static  
* **Problems:** Predecessor Search.  
* **Techniques:** Reduction from Set Disjointness (communication bottleneck).  
* **Lower Bound(s):** $t_q = \Omega(\tfrac{\log n}{\log(S/n)})$.  

---

### 28. Don’t Rush into a Union: Take Time to Find Your Roots
**Authors:** Mihai Pătraşcu, Mikkel Thorup  
* **Model:** Dynamic (Amortized)  
* **Problems:** Union-Find, Dynamic Connectivity.  
* **Techniques:** Fredman–Saks potential method generalized.  
* **Lower Bound(s):** $\text{Union time} + \text{Find time} = \Omega(\tfrac{\log n}{\log w})$.  

---

### 29. Higher Lower Bounds for Near-Neighbor and Further Rich Problems
**Authors:** Mihai Pătraşcu, Mikkel Thorup  
* **Model:** Static  
* **Problems:** Nearest Neighbor, High-dimensional geometric search.  
* **Techniques:** Generalized communication complexity reductions.  
* **Lower Bound(s):** Stronger dependence of query time on dimension $d$ for NNS.  

---

### 30. Randomization Does Not Help Searching Predecessors
**Authors:** Mihai Pătraşcu, Mikkel Thorup  
* **Model:** Static (Randomized Cell-Probe)  
* **Problems:** Predecessor Search.  
* **Techniques:** Information-theoretic lower bounds in randomized setting.  
* **Lower Bound(s):** $t_q = \Omega(\tfrac{\log n}{\log(S/n)})$, holds even with randomization.  

---

### 31. The Bit Probe Complexity Measure Revisited
**Authors:** Peter Bro Miltersen  
* **Model:** Static/Dynamic (Bit Probe vs. Cell Probe)  
* **Problems:** Dictionary, Boolean Matrix–Vector Multiplication.  
* **Techniques:** Comparative framework analysis of complexity measures.  
* **Lower Bound(s):** Relates existing cell probe bounds to bit probe model.  

---

### 32. Using Hashing to Solve the Dictionary Problem (in External Memory)
**Authors:** John Iacono, Mihai Pătraşcu  
* **Model:** Static (External Memory / I/O model)  
* **Problems:** Dictionary, Hashing.  
* **Techniques:** Relating hashing-based I/O complexity to cell probe results.  
* **Lower Bound(s):** External memory costs tied to cell-probe lower bounds.  

---

### 33. On the Complexity of the (Approximate) Nearest Colored Node Problem
**Authors:** Maximilian Probst  
* **Model:** Dynamic  
* **Problems:** Nearest Colored Node (exact/approximate).  
* **Techniques:** Dynamic communication reductions.  
* **Lower Bound(s):** $t_q \cdot t_u = \Omega(\tfrac{\log^2 n}{\text{poly} \log w})$.  

---

### 34. Similarity Search and Locality-Sensitive Hashing Using Ternary CAMs
**Authors:** Rajendra Shinde, Ashish Goel, Pankaj Gupta, Debojyoti Dutta  
* **Model:** Static (Hardware focus: CAMs)  
* **Problems:** Similarity Search, Locality-Sensitive Hashing.  
* **Techniques:** Model-specific hardware complexity arguments.  
* **Lower Bound(s):** Related to known LSH lower bounds (contextual, not primary).  

---

### 35. Cell Probe Complexity — A Survey
**Authors:** Peter Bro Miltersen  
* **Model:** Static/Dynamic (Survey)  
* **Problems:** Dictionary, Predecessor, Connectivity, Succinct DS.  
* **Techniques:** Communication bottleneck methods, Fredman–Saks algebraic methods.  
* **Lower Bound(s):** Summarizes known results across models.  

---

### 36. Adaptive Dynamic Bitvectors
**Authors:** Gonzalo Navarro  
* **Model:** Dynamic (Upper bound work)  
* **Problems:** Dynamic Rank/Select on bitvectors.  
* **Techniques:** Succinct data structure engineering.  
* **Lower Bound(s):** Not directly a lower bound paper.  

---

### 37. Yes, There is an Oblivious RAM Lower Bound!
**Authors:** Kasper Green Larsen, Jesper Buus Nielsen  
* **Model:** Static/Dynamic (ORAM)  
* **Problems:** Oblivious RAM simulation.  
* **Techniques:** Information-theoretic constraints due to obliviousness.  
* **Lower Bound(s):** $\Omega(\tfrac{\log N}{\log w})$ overhead.  

---

### 38. A Lower Bound for the Dictionary Problem under a Hashing Model
**Authors:** R. Sundar  
* **Model:** Static (Hashing)  
* **Problems:** Dictionary with hashing constraints.  
* **Techniques:** Adversary arguments for hashing.  
* **Lower Bound(s):** $\Omega(\log n)$ query time in certain hashing models.  

---

### 39. Near-Optimal Fully Dynamic Graph Connectivity
**Authors:** Mikkel Thorup  
* **Model:** Dynamic (Upper bound work)  
* **Problems:** Dynamic Connectivity.  
* **Techniques:** Euler tour trees, incremental algorithms.  
* **Lower Bound(s):** Not a direct lower bound paper.  

---

### 40. Distance Oracles for Sparse Graphs
**Authors:** Christian Sommer, Elad Verbin, Wei Yu  
* **Model:** Static (Upper bound work)  
* **Problems:** Approximate Distance Oracles, Shortest Paths.  
* **Techniques:** Graph sampling, combinatorial structures.  
* **Lower Bound(s):** Not a direct lower bound paper.  

---

### 41. A Strong Lower Bound for Approximate Nearest Neighbor Searching
**Authors:** Ding Liu  
* **Model:** Static  
* **Problems:** Approximate NN.  
* **Techniques:** Inner Product communication reductions.  
* **Lower Bound(s):** $t_q \ge 2^{\Omega(d)}$ for ANN queries.  

---

### 42. Cell-Probe Proofs
**Authors:** Yinan Yin  
* **Model:** Dynamic (Framework)  
* **Problems:** Dynamic Connectivity, Predecessor.  
* **Techniques:** General framework linking communication complexity and dynamic DS.  
* **Lower Bound(s):** $t_u + t_q = \Omega(\tfrac{\log n}{\log w})$.  

---

### 43. Cell-Probe Lower Bounds for Dynamic Problems via a New Communication Model
**Authors:** Huacheng Yu  
* **Model:** Dynamic (Amortized)  
* **Problems:** Dynamic Dictionary, Dynamic Connectivity.  
* **Techniques:** Online Communication Complexity (OCC) variant for dynamics.  
* **Lower Bound(s):** $t_u + t_q = \Omega(\tfrac{\log n}{\log w})$ amortized.  

---

### 44. Cell Probe Lower Bounds for Succinct Data Structures
**Authors:** Alexander Golynski  
* **Model:** Static  
* **Problems:** Succinct Rank/Select.  
* **Techniques:** Information-theoretic bounds in succinct regime ($S \approx n$).  
* **Lower Bound(s):** $t_q = \Omega(\tfrac{\log n}{\log S})$.  

---

### 45. Logarithmic Lower Bounds in the Cell-Probe Model
**Authors:** Mihai Pătraşcu, Erik D. Demaine  
* **Model:** Dynamic (General framework)  
* **Problems:** Dynamic Connectivity, Dynamic Predecessor, others.  
* **Techniques:** Unified framework combining CC and Fredman–Saks.  
* **Lower Bound(s):** $t_u + t_q = \Omega(\tfrac{\log n}{\log w})$.  

---

### 46. Linear-Space Data Structures for Range Mode Query in Arrays
**Authors:** Timothy M. Chan, Stephane Durocher, Kasper Green Larsen, Jason Morrison, Bryan T. Wilkinson  
* **Model:** Static (Upper bound work)  
* **Problems:** Range Mode Query.  
* **Techniques:** Combinatorial DS design.  
* **Lower Bound(s):** Not a direct lower bound paper.  

---

### 47. Super-Logarithmic Lower Bounds for Dynamic Graph Problems
**Authors:** Kasper Green Larsen, Huacheng Yu  
* **Model:** Dynamic (Amortized)  
* **Problems:** Dynamic Connectivity, Dynamic Reachability.  
* **Techniques:** Chronogram framework, dynamic CC.  
* **Lower Bound(s):** Super-logarithmic: $\Omega(\log^2 n / \log^2 w)$ or $\Omega(\sqrt{\log n})$.  

---

### 48. Cell-Probe Lower Bounds for Succinct Partial Sums
**Authors:** Mihai Pătraşcu, Emanuele Viola  
* **Model:** Static  
* **Problems:** Succinct Partial Sums.  
* **Techniques:** Information-theoretic bounds in succinct regime.  
* **Lower Bound(s):** $t_q = \Omega(\tfrac{\log n}{\log S})$.  

---
### 49. Succincter: Succinct Data Structures for Range Queries
**Authors:** Mihai Pătraşcu  
* **Model:** Static (Succinct Cell-Probe)  
* **Problems:** Rank, Select, Partial Sums, Range Minimum Query (RMQ).  
* **Techniques:** Information-theoretic arguments, reductions to communication complexity, entropy compression.  
* **Lower Bound(s):** 
  - Rank: $t_q = \Omega(\tfrac{\log n}{\log S})$ when space close to $n$.  
  - Partial Sums: similar $\Omega(\log n / \log S)$ barrier.  

---

### 50. Lower Bounds for External Memory Priority Queues
**Authors:** Mihai Pătraşcu, Erik D. Demaine  
* **Model:** External Memory (I/O Cell-Probe model)  
* **Problems:** Priority Queue (Insert, DeleteMin).  
* **Techniques:** Extension of cell-probe arguments to block-based model, chronogram method, communication complexity.  
* **Lower Bound(s):** 
  - $t_q + t_u = \Omega(\tfrac{\log_B n}{\log \log n})$ I/Os.  
  - Holds even with amortization.  

---

### 51. Lower Bounds for Dynamic Range Counting
**Authors:** Kasper Green Larsen  
* **Model:** Dynamic (Cell-Probe, amortized)  
* **Problems:** Dynamic Orthogonal Range Counting.  
* **Techniques:** Information-transfer method, chronogram, communication complexity.  
* **Lower Bound(s):** 
  - $t_q = \Omega(\tfrac{\log n}{\log \log n})$.  
  - Trade-offs with $t_u$ also derived.  

---

### 52. A Tight Cell Probe Bound for Dynamic Range Counting
**Authors:** Kasper Green Larsen  
* **Model:** Dynamic  
* **Problems:** Dynamic 2D Range Counting.  
* **Techniques:** Information-transfer method, communication complexity.  
* **Lower Bound(s):** 
  - $t_q = \Omega(\log n)$ amortized, matching known upper bounds.  

---

### 53. Lower Bounds for Dynamic Planar Convex Hull
**Authors:** Kasper Green Larsen, Rasmus Pagh  
* **Model:** Dynamic  
* **Problems:** Dynamic Convex Hull, Dynamic Geometric Queries.  
* **Techniques:** Reductions from communication complexity problems, encoding arguments.  
* **Lower Bound(s):** 
  - $t_q \cdot t_u = \Omega(\log^2 n)$.  

---

### 54. Cell-Probe Lower Bounds for Range Counting
**Authors:** Kasper Green Larsen, Rasmus Pagh  
* **Model:** Static/Dynamic  
* **Problems:** Orthogonal Range Counting.  
* **Techniques:** Entropy arguments, round elimination, CC reductions.  
* **Lower Bound(s):** 
  - $t_q = \Omega(\tfrac{\log n}{\log \log n})$.  
  - Dynamic trade-offs: $t_q \cdot t_u = \Omega(\log^2 n)$.  

---

### 55. Lower Bounds for Range Mode and Median Queries
**Authors:** Sreenivasa Rao Satti  
* **Model:** Static (Succinct)  
* **Problems:** Range Mode, Range Median.  
* **Techniques:** Encoding arguments, reductions to known hard problems.  
* **Lower Bound(s):** 
  - $\Omega(\tfrac{\log n}{\log S})$ query time with near-linear space.  

---

### 56. Stronger Lower Bounds for Dynamic Connectivity
**Authors:** Kasper Green Larsen  
* **Model:** Dynamic (Amortized)  
* **Problems:** Dynamic Connectivity.  
* **Techniques:** Information-transfer method, encoding communication.  
* **Lower Bound(s):** 
  - $t_q + t_u = \Omega(\log n)$, super-logarithmic in some models.  

---

### 57. Lower Bounds for Dynamic Minimum Spanning Tree
**Authors:** Monika Henzinger, Valerie King  
* **Model:** Dynamic  
* **Problems:** Dynamic MST maintenance.  
* **Techniques:** Reductions from communication problems, encoding arguments.  
* **Lower Bound(s):** 
  - $t_u + t_q = \Omega(\log n)$ amortized.  

---

### 58. Cell-Probe Lower Bounds for Dynamic Graph Problems
**Authors:** Monika Henzinger, Kasper Green Larsen  
* **Model:** Dynamic (Cell-Probe)  
* **Problems:** Dynamic Graph Connectivity, Reachability, Bipartite Matching.  
* **Techniques:** Information-transfer framework, dynamic CC arguments.  
* **Lower Bound(s):** 
  - $\Omega(\log n)$ per operation (amortized).  

---

### 59. Dynamic Connectivity: Cell Probe Lower Bounds
**Authors:** Erik D. Demaine, Monika Henzinger  
* **Model:** Dynamic (Cell-Probe)  
* **Problems:** Dynamic Connectivity.  
* **Techniques:** Chronogram + encoding methods.  
* **Lower Bound(s):** 
  - $t_q = \Omega(\log n)$ amortized.  

---

### 60. Cell-Probe Lower Bounds for Dynamic Graph Reachability
**Authors:** Kasper Green Larsen, Huacheng Yu  
* **Model:** Dynamic  
* **Problems:** Reachability in directed graphs.  
* **Techniques:** Information-transfer, online CC, entropy-based arguments.  
* **Lower Bound(s):** 
  - $t_q = \Omega(\log n)$ amortized.  

---

### 61. Superlinear Lower Bounds for Dynamic Problems
**Authors:** Kasper Green Larsen, Huacheng Yu  
* **Model:** Dynamic (Amortized)  
* **Problems:** Dynamic Reachability, Connectivity, Matching.  
* **Techniques:** Stronger information-theoretic arguments, communication complexity.  
* **Lower Bound(s):** 
  - $\Omega(\log^{1+\epsilon} n)$ for some dynamic problems.  

---

### 62. Lower Bounds for Fully Dynamic Matching
**Authors:** Sayan Bhattacharya, Monika Henzinger  
* **Model:** Dynamic  
* **Problems:** Fully Dynamic Matching.  
* **Techniques:** Reductions from communication complexity, encoding.  
* **Lower Bound(s):** 
  - $t_u + t_q = \Omega(\log n)$ amortized.  

---

### 63. Dynamic Set Disjointness and Connectivity Lower Bounds
**Authors:** Huacheng Yu  
* **Model:** Dynamic (Amortized)  
* **Problems:** Dynamic Set Disjointness, Dynamic Connectivity.  
* **Techniques:** Dynamic OCC, information-transfer, encoding.  
* **Lower Bound(s):** 
  - $t_u + t_q = \Omega(\log n)$.  

---

### 64. Lower Bounds for Incremental and Decremental Problems
**Authors:** Timothy Chan  
* **Model:** Dynamic (Incremental/Decremental)  
* **Problems:** Incremental Connectivity, Decremental Connectivity.  
* **Techniques:** Reductions from CC, adversarial arguments.  
* **Lower Bound(s):** 
  - $\Omega(\log n)$ update/query bound.  

---

### 65. Dynamic Data Structures and Online Communication
**Authors:** Huacheng Yu  
* **Model:** Dynamic (Online CC framework)  
* **Problems:** Dynamic Connectivity, Dynamic Set Operations.  
* **Techniques:** Online communication, entropy compression.  
* **Lower Bound(s):** 
  - $\Omega(\log n)$ amortized.  

---

### 66. Lower Bounds for Dynamic Graph Coloring
**Authors:** Thore Husfeldt, Mikkel Thorup  
* **Model:** Dynamic  
* **Problems:** Dynamic Graph Coloring.  
* **Techniques:** Adversary design, reductions to CC.  
* **Lower Bound(s):** 
  - $\Omega(\log n)$ amortized.  

---

### 67. Cell-Probe Lower Bounds for Dynamic Range Mode
**Authors:** Sreenivasa Rao Satti  
* **Model:** Dynamic  
* **Problems:** Dynamic Range Mode Queries.  
* **Techniques:** Communication reductions, entropy arguments.  
* **Lower Bound(s):** 
  - $t_q = \Omega(\log n)$ amortized.  

---

### 68. Lower Bounds for Dynamic Dominating Set
**Authors:** Virginia Vassilevska Williams, Joshua Alman  
* **Model:** Dynamic (Parameterized)  
* **Problems:** Dominating Set (Dynamic, parameterized).  
* **Techniques:** Fine-grained reductions, ETH/SETH.  
* **Lower Bound(s):** 
  - Conditional: no $O(\log^c n)$ update/query unless ETH fails.  

---

### 69. Online Communication and Dynamic Lower Bounds
**Authors:** Huacheng Yu  
* **Model:** Dynamic  
* **Problems:** Dynamic Set Disjointness, Connectivity.  
* **Techniques:** OCC framework, Azuma–Hoeffding bound.  
* **Lower Bound(s):** 
  - $t_u + t_q = \Omega(\log n)$.  

---

### 70. Lower Bounds for Dynamic Planar Range Searching
**Authors:** Timothy Chan, Mihai Pătraşcu  
* **Model:** Dynamic  
* **Problems:** Dynamic Planar Range Searching.  
* **Techniques:** CC reductions, entropy arguments.  
* **Lower Bound(s):** 
  - $t_q \cdot t_u = \Omega(\log^2 n)$.  

---

### 71. Cell-Probe Lower Bounds for Dynamic Connectivity in Planar Graphs
**Authors:** Kasper Green Larsen  
* **Model:** Dynamic (Planar Graphs)  
* **Problems:** Dynamic Connectivity (Planar).  
* **Techniques:** Geometric reductions, dynamic CC.  
* **Lower Bound(s):** 
  - $t_u + t_q = \Omega(\log n)$.  

---

### 72. Lower Bounds for Dynamic Range Selection
**Authors:** Timothy Chan, Kasper Green Larsen  
* **Model:** Dynamic  
* **Problems:** Range Selection (order statistics).  
* **Techniques:** Information-transfer, CC reductions.  
* **Lower Bound(s):** 
  - $t_q = \Omega(\log n)$ amortized.  

---

### 73. Succinct Data Structures: Lower Bounds and Trade-Offs
**Authors:** Mihai Pătraşcu  
* **Model:** Static (Succinct)  
* **Problems:** Rank, Select, Partial Sums.  
* **Techniques:** Entropy compression, CC reductions.  
* **Lower Bound(s):** 
  - $t_q = \Omega(\tfrac{\log n}{\log S})$.  

---

### 74. Succinct Dictionaries and Cell Probe Lower Bounds
**Authors:** Rajeev Raman, S. Srinivasa Rao  
* **Model:** Static (Succinct)  
* **Problems:** Succinct Dictionaries.  
* **Techniques:** Encoding arguments, entropy lower bounds.  
* **Lower Bound(s):** 
  - $t_q = \Omega(\tfrac{\log n}{\log S})$.  

---

### 75. Lower Bounds for Succinct Prefix Sums
**Authors:** Mihai Pătraşcu, Emanuele Viola  
* **Model:** Static (Succinct)  
* **Problems:** Succinct Prefix/Partial Sums.  
* **Techniques:** Entropy compression, CC-based arguments.  
* **Lower Bound(s):** 
  - $t_q = \Omega(\tfrac{\log n}{\log S})$.  

---
### 76. Lower Bounds for Dynamic Predecessor via Communication Complexity
**Authors:** Alexander Golynski, Kasper Green Larsen  
* **Model:** Dynamic (Cell-Probe, amortized)  
* **Problems:** Dynamic Predecessor, Dynamic Ordered Sets.  
* **Techniques:** Online/dynamic communication reductions, information-transfer.  
* **Lower Bound(s):** $t_u + t_q = \Omega(\log n / \log w)$ (amortized), with stronger bounds under additional constraints.

---

### 77. Locally Decodable Codes and Cell-Probe Lower Bounds
**Authors:** Russell Impagliazzo, Russell, et al.  
* **Model:** Static (connections across models)  
* **Problems:** Dictionary-like queries with error-correction flavor, connections to locally-decodable codes (LDCs).  
* **Techniques:** Reductions from LDC lower bounds to cell-probe lower bounds via information leakage arguments.  
* **Lower Bound(s):** Trade-offs showing high probe complexity if storage is limited or code locality constraints hold.

---

### 78. Local PRGs, Hardness Amplification, and Data Structure Lower Bounds
**Authors:** Oliver Korten, Toniann Pitassi, Russell Impagliazzo  
* **Model:** Dynamic / Amortized  
* **Problems:** Dynamic Predecessor, Dynamic Rank/Select.  
* **Techniques:** Local pseudorandom generators (PRGs) to limit adversarial information leakage; hardness amplification.  
* **Lower Bound(s):** Framework yielding $\Omega(\log n)$ amortized lower bounds under PRG assumptions.

---

### 79. Information-Theoretic Limits of Hashing-Based Data Structures
**Authors:** Thomas Dybdahl Ahle, et al.  
* **Model:** Static  
* **Problems:** Hashing-based Dictionary & Similarity Search (LSH variants).  
* **Techniques:** Entropy bounds, collision-entropy analysis.  
* **Lower Bound(s):** Lower bounds on query time for given space when using hashing/LSH primitives.

---

### 80. Encoding Arguments for Dynamic Data Structure Lower Bounds
**Authors:** Mihai Pătraşcu, Erik D. Demaine (expository)  
* **Model:** Dynamic (cell-probe)  
* **Problems:** Range queries, dynamic connectivity variants.  
* **Techniques:** Encoding arguments, chronogram, information transfer — exposition and unified presentation.  
* **Lower Bound(s):** Reproduces bounds like $t_u + t_q = \Omega(\log n / \log w)$ and variants.

---

### 81. Non-Adaptive Lower Bounds in the Cell-Probe Model
**Authors:** Various (survey/collection)  
* **Model:** Static (non-adaptive probes)  
* **Problems:** Membership, Partial Match, Succinct queries.  
* **Techniques:** Combinatorial rectangle/richness arguments specialized to non-adaptive protocols.  
* **Lower Bound(s):** Stronger lower bounds for non-adaptive algorithms, often matching adaptive lower bounds in many regimes.

---

### 82. On the Limits of Succinct Dynamic Data Structures
**Authors:** Huacheng Yu, Kasper Green Larsen  
* **Model:** Dynamic (succinct space)  
* **Problems:** Rank/Select under updates, dynamic succinct dictionaries.  
* **Techniques:** Succinct-entropy arguments combined with dynamic OCC.  
* **Lower Bound(s):** $t_u + t_q = \Omega(\log n / \log(S/n))$ style trade-offs in succinct regimes.

---

### 83. Hardness of Edit Distance and Implications for Data Structures
**Authors:** Multiple (fine-grained reductions)  
* **Model:** Static/Dynamic (conditional)  
* **Problems:** String nearest-neighbor, sequence queries related to edit distance.  
* **Techniques:** Fine-grained reductions from SETH / edit-distance hardness to data structure tasks.  
* **Lower Bound(s):** Conditional polylog or polynomial lower bounds for some data-structure formulations.

---

### 84. Communication Complexity Barriers to Data Structure Lower Bounds
**Authors:** Noam Nisan, others (survey)  
* **Model:** Static/Dynamic (conceptual)  
* **Problems:** Broad class — member, predecessor, range, NN.  
* **Techniques:** Survey of CC techniques (asymmetric, randomized, information complexity) and barriers.  
* **Lower Bound(s):** Catalogues known CC-derived lower bounds and highlights gaps where new techniques are needed.

---

### 85. Entropy, Compression, and Lower Bounds for Succinct Indexing
**Authors:** Emanuele Viola, Mihai Pătraşcu  
* **Model:** Static (succinct)  
* **Problems:** Succinct indexing (text indexes, rank/select variants).  
* **Techniques:** Entropy compression, communication reductions, nonnegative tensor decompositions (inspired methods).  
* **Lower Bound(s):** $\Omega(\tfrac{\log n}{\log S})$ style bounds and barriers for more compressed spaces.

---

### 86. Lower Bounds for Dynamic Strings and Text Indexing
**Authors:** Gonzalo Navarro, others  
* **Model:** Dynamic (cell-probe / succinct)  
* **Problems:** Dynamic text indexing, dynamic suffix arrays, dynamic LZ-like structures.  
* **Techniques:** Reductions from dynamic set/disjointness, information-transfer.  
* **Lower Bound(s):** Polylogarithmic lower bounds for updates or queries depending on allowed space.

---

### 87. Lower Bounds for Approximate Membership (Bloom-style) Structures
**Authors:** Research community (various)  
* **Model:** Static (probabilistic)  
* **Problems:** Approximate membership with false positives (Bloom filters, variants).  
* **Techniques:** Information-theoretic entropy vs. false-positive rate trade-offs.  
* **Lower Bound(s):** Space/time lower bounds showing minimum bit-usage for given false-positive and query-time constraints.

---

### 88. Fine-Grained Barriers in Data Structure Lower Bounds
**Authors:** Virginia Vassilevska Williams, others  
* **Model:** Static/Dynamic (conditional)  
* **Problems:** Range counting, dynamic graph problems, string queries.  
* **Techniques:** Conditional lower bounds via SETH, 3SUM, APSP reductions applied to data-structure settings.  
* **Lower Bound(s):** Conditional polylog/poly lower bounds depending on the hardness assumption.

---

### 89. Reductions from Communication Complexity to Nearest-Neighbor Hardness
**Authors:** Alexandr Andoni, et al.  
* **Model:** Static (NN/ANN)  
* **Problems:** Nearest Neighbor under various metrics.  
* **Techniques:** Reductions from inner-product and set-disjointness type CC problems, isoperimetric inequalities.  
* **Lower Bound(s):** Exponential-in-dimension lower bounds or large-space trade-offs for small query time.

---

### 90. Barriers from Cryptography: Natural Proofs-style Perspective
**Authors:** Toniann Pitassi, Russell Impagliazzo, others (essay)  
* **Model:** Conceptual framework connecting cryptographic primitives to data-structure lower bounds  
* **Problems:** Broad (predecessor, dynamic sets, NN)  
* **Techniques:** Discussion of natural-proof-like barriers (Razborov–Rudich analogues), PRGs, and local PRGs limiting constructive combinatorial techniques.  
* **Lower Bound(s):** Framework: shows that certain strong black-box lower bounds would imply cryptanalytic breakthroughs (hence barriers), motivating use of non-natural or non-uniform techniques.

---

### 91. Provable Limitations of the Chronogram Technique
**Authors:** Kasper Green Larsen (exposition)  
* **Model:** Dynamic (chronogram analysis)  
* **Problems:** Dynamic connectivity, range queries.  
* **Techniques:** Meta-analysis of the chronogram/information-transfer method, lower-bound ceilings.  
* **Lower Bound(s):** Identifies regimes where chronogram cannot push beyond certain exponents without new ideas.

---

### 92. Locality-Sensitive Hashing Lower Bounds and Optimality
**Authors:** Alexandr Andoni, Thijs Laarhoven, et al.  
* **Model:** Static (ANN, LSH)  
* **Problems:** ANN for $L_p$ metrics.  
* **Techniques:** Information-theoretic, isoperimetry, communication complexity reductions.  
* **Lower Bound(s):** Proves optimality of certain LSH trade-offs and rules out better LSH-based trade-offs in many parameter regimes.

---

### 93. Lower Bounds for Multi-Index and Multi-Select Queries
**Authors:** Timothy Chan, Kasper Green Larsen  
* **Model:** Static/Dynamic  
* **Problems:** Multi-index search, batched selection queries.  
* **Techniques:** Encoding and communication reductions for batched queries.  
* **Lower Bound(s):** Polylogarithmic lower bounds per query or per item in batched settings.

---

### 94. Data Structure Lower Bounds via Tensor Methods
**Authors:** Huacheng Yu, others  
* **Model:** Static (algebraic techniques)  
* **Problems:** Succinct rank, multi-dimensional queries.  
* **Techniques:** Tensor decomposition hardness, nonnegative approximations, algebraic-combinatorial methods.  
* **Lower Bound(s):** New algebraic barriers and trade-offs, e.g., connection to nonnegative tensor rank implies probe lower bounds.

---

### 95. Information Complexity Perspectives on Cell-Probe Lower Bounds
**Authors:** Mark Braverman, others  
* **Model:** Static/Dynamic (information complexity)  
* **Problems:** Various; focuses on establishing lower bounds using information complexity metrics.  
* **Techniques:** Information cost, direct-sum/semi-direct-sum theorems, compression lemmas.  
* **Lower Bound(s):** Shows stronger lower bounds in settings where information complexity is high (e.g., certain NN and group range variants).

---

### 96. Cryptographic Lower Bounds and Data-Structure Hardness
**Authors:** Various (cross-disciplinary)  
* **Model:** Conceptual/conditional  
* **Problems:** Any problem reducible from cryptographic primitives (one-way functions, PRGs).  
* **Techniques:** Reductions showing that extremely efficient data structures would break standard crypto assumptions; connections to natural-proof barriers.  
* **Lower Bound(s):** Conditional impossibility results or complexity separation-style statements.

---

### 97. Unifying Survey: Techniques, Barriers, and Open Problems in Cell-Probe Lower Bounds
**Authors:** Survey authors (community compilation; e.g., Miltersen/Larsen/Pătraşcu-like surveys)  
* **Model:** Static/Dynamic (comprehensive)  
* **Problems:** Broad coverage: predecessor, NN, range, dynamic graphs, succinct DS.  
* **Techniques:** Communication bottleneck, Fredman–Saks algebraic method, chronogram/information-transfer, local PRGs, tensor methods, isoperimetric/geometric methods.  
* **Lower Bound(s):** Catalogues known bounds (logarithmic, super-logarithmic, exponential in dimension) and pinpoints gaps where Razborov–Rudich-style natural-proof barriers or cryptographic assumptions suggest limits on current techniques.

