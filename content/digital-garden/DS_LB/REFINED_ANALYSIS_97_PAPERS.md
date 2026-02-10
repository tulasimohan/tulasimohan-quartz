### 1. Patrascu, Mihai: Lower bounds for 2-dimensional range counting
* **Model:** Static
* **Problems:** 2D Range Counting, Partial Sums (implied).
* **Techniques:** **Communication Bottleneck:** Reduction from 2D geometric variants of Communication Complexity.
* **Lower Bound:** A trade-off, often $t_q \cdot \log(S/\log n) = \Omega(\log n)$.

### 2. Pătraşcu, Mihai; Thorup, Mikkel: Time-space trade-offs for predecessor search
* **Model:** Static
* **Problems:** Predecessor Search, Successor Search, Rank.
* **Techniques:** **Communication Bottleneck:** Reduction from the **Set Disjointness** Communication Problem; **Information/Leakage Constraint:** Information-Theoretic arguments on stored data.
* **Lower Bound:** $t_q = \Omega(\frac{\log n}{\log (S/n)})$.

### 3. Jayram, T. S.; Khot, Subhash; Kumar, Ravi; Rabani, Yuval: Cell-probe lower bounds for the partial match problem
* **Model:** Static
* **Problems:** Partial Match Problem, Point Location.
* **Techniques:** **Communication Bottleneck:** Reduction from Generalized Communication Complexity problems (e.g., Set Disjointness variants).
* **Lower Bound:** For $d$-dimensional partial match, often $t_q = \Omega(d / \log(S/n))$.

### 4. Miltersen, Peter Bro; Nisan, Noam; Safra, Shmuel; Wigderson, Avi: On data structures and asymmetric communication complexity
* **Model:** Static
* **Problems:** Predecessor Search, Set Disjointness.
* **Techniques:** **Communication Bottleneck:** Direct application and framework development for **Asymmetric Communication Complexity**.
* **Lower Bound:** $t_q = \Omega(\log n)$ for predecessor search.

### 5. Chakrabarti, Amit; Chazelle, Bernard; Gum, Benjamin; Lvov, Alexey: A lower bound on the complexity of approximate nearest-neighbor searching on the hamming cube
* **Model:** Static
* **Problems:** Approximate Nearest Neighbor (ANN) search on the Hamming Cube.
* **Techniques:** **Communication Bottleneck:** Reduction from **Inner Product Communication Complexity** (to establish distance constraint).
* **Lower Bound:** Trade-offs in terms of dimension $d$ and approximation factor $c$.

### 6. Alstrup, S.; Husfeldt, T.; Rauhe, T.: Marked ancestor problems
* **Model:** Dynamic
* **Problems:** Marked Ancestor Problem.
* **Techniques:** **Communication Bottleneck:** Reduction to a dynamic two-party communication problem.
* **Lower Bound:** Often $\Omega(\log n)$ or $\Omega(\log\log n)$ for $t_q$ or $t_u$.

### 7. Alman, Josh; Wang, Joshua R.; Yu, Huacheng: Cell-probe lower bounds from online communication complexity
* **Model:** Dynamic (Amortized bounds)
* **Problems:** Dynamic Predecessor, Dynamic Connectivity (as framework applications).
* **Techniques:** **Communication Bottleneck:** Development of the **Online Communication Complexity (OCC) Framework** for amortized bounds.
* **Lower Bound:** Framework for proving strong amortized bounds, e.g., $t_u + t_q = \Omega(\text{poly} \log n)$.

### 8. Braverman, Mark; Ko, Young Kun: Semi-Direct Sum Theorem and Nearest Neighbor under l∞
* **Model:** Static
* **Problems:** Nearest Neighbor Search under $l_{\infty}$ norm.
* **Techniques:** **Information/Leakage Constraint:** Application of the **Semi-Direct Sum Theorem** (an Information-Theoretic tool).
* **Lower Bound:** Trade-offs for $l_{\infty}$ NNS, e.g., $t_q = \Omega(\text{poly}(d) / \log S)$.

### 9. Borodin, Allan; Ostrovsky, Rafail; Rabani, Yuval: Lower bounds for high dimensional nearest neighbor search and related problems
* **Model:** Static
* **Problems:** Nearest Neighbor Search (NNS), Approximate Nearest Neighbor Search (ANN).
* **Techniques:** **Communication Bottleneck:** Reduction from **Set Disjointness** in high dimensions.
* **Lower Bound:** Exponential trade-off between $S$ and $t_q$ in terms of dimension $d$.

### 10. Andoni, Alexandr; Croitoru, Dorian; Patrascu, Mihai: Hardness of Nearest Neighbor under L-infinity
* **Model:** Static
* **Problems:** Approximate Nearest Neighbor (ANN) search under the $L_{\infty}$ norm.
* **Techniques:** **Communication Bottleneck:** Reduction from a specific communication problem for $L_{\infty}$.
* **Lower Bound:** $t_q \ge \exp(\Omega(d))$ for constant approximation and polynomial space.

### 11. Alstrup, Stephen; Husfeldt, Thore; Rauhe, Theis: A cell probe lower bound for dynamic nearest-neighbour searching
* **Model:** Dynamic
* **Problems:** Dynamic Nearest Neighbor Search.
* **Techniques:** **Communication Bottleneck:** Reduction from a dynamic two-party communication problem.
* **Lower Bound:** Dynamic trade-offs, often $t_q + t_u = \Omega(\log n)$.

### 12. Andoni, Alexandr; Laarhoven, Thijs; Razenshteyn, Ilya P.; Waingarten, Erik: Optimal hashing-based time-space trade-offs for approximate near neighbors
* **Model:** Static
* **Problems:** Approximate Nearest Neighbor (ANN) search, Locality-Sensitive Hashing (LSH).
* **Techniques:** **Information/Leakage Constraint:** Probabilistic/Information-Theoretic lower bounds for **Locality-Sensitive Hashing (LSH)**.
* **Lower Bound:** Lower bounds on the minimum query time in terms of space for $L_p$ metrics.

### 13. Beame, Paul; Fich, Faith E.: Optimal bounds for the predecessor problem and related problems
* **Model:** Static
* **Problems:** Predecessor Search, Successor Search, Rank.
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic/Adversary argument focusing on optimal memory encoding.
* **Lower Bound:** $t_q = \Omega(\frac{\log n}{\log (S/n)})$.

### 14. Barkol, Omer; Rabani, Yuval: Tighter Lower Bounds for Nearest Neighbor Search and Related Problems in the Cell Probe Model
* **Model:** Static
* **Problems:** Nearest Neighbor Search (NNS), Approximate Nearest Neighbor (ANN).
* **Techniques:** **Communication Bottleneck:** Reduction from **Inner Product Communication Complexity**.
* **Lower Bound:** Tighter trade-offs for NNS/ANN in high dimensions.

### 15. Ben-Amram, Amir M.; Galil, Zvi: A generalization of a lower bound technique due to Fredman and Saks
* **Model:** Dynamic (Amortized bounds)
* **Problems:** Dynamic Dictionary, Dynamic Connectivity (as goal of the technique).
* **Techniques:** **Algebraic/Combinatorial Hardness:** **Generalization of Fredman-Saks Technique** using linear algebra and potential functions.
* **Lower Bound:** Provides a tool for proving bounds like $\Omega(\log n / \log w)$ amortized.

### 16. Bhattacharya, Sayan; Henzinger, Monika; Neumann, S.: New amortized cell-probe lower bounds for dynamic problems
* **Model:** Dynamic (Amortized bounds)
* **Problems:** Dynamic Connectivity, Dynamic Reachability, Dynamic Bipartite Matching.
* **Techniques:** **Communication Bottleneck:** Reduction from dynamic communication problems via the **Round Elimination Technique**.
* **Lower Bound:** $\Omega(\log n / \log(w))$ amortized lower bounds.

### 17. Bhattacharya, Sayan; Nanongkai, Danupon; Saranurak, Thatchaphol: Coarse-grained complexity for dynamic algorithms
* **Model:** Dynamic (Coarse-grained bounds)
* **Problems:** Dynamic Connectivity, Dynamic Shortest Paths.
* **Techniques:** **Framework/Model Analysis:** **Coarse-Grained Complexity** analysis via the Red-Blue Pebble Game.
* **Lower Bound:** Trade-offs involving block size $B$, often $t_u + t_q = \Omega(B)$ in the coarse-grained model.

### 18. Alman, Josh; Mnich, Matthias; Williams, V. V.: Dynamic parameterized problems and algorithms
* **Model:** Dynamic (Parameterized complexity)
* **Problems:** Dynamic Set Cover, Dynamic Dominating Set (in a parameterized setting).
* **Techniques:** **Framework/Model Analysis:** Conditional Lower Bounds based on **Fine-Grained Complexity/SETH** reductions.
* **Lower Bound:** Conditional lower bounds related to SETH.

### 19. Ajtai, M.: A lower bound for finding predecessors in Yao's cell probe model
* **Model:** Static (Randomized)
* **Problems:** Predecessor Search.
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic argument in the **Randomized Cell Probe Model**.
* **Lower Bound:** $t_q = \Omega(\log \log n)$ for the randomized cell probe model.

### 20. Ahle, Thomas Dybdahl; Knudsen, Jakob Bæk Tejs: Subsets and supermajorities: Optimal hashing-based set similarity search
* **Model:** Static
* **Problems:** Set Similarity Search, Subsets, Supermajorities.
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic arguments for Locality-Sensitive Hashing (LSH) and set encoding.
* **Lower Bound:** Lower bounds on time/space trade-offs for hashing-based similarity search.

### 21. Abdullah, A.; Venkatasubramanian, Suresh: A directed isoperimetric inequality with application to bregman near neighbor lower bounds
* **Model:** Static
* **Problems:** Approximate Nearest Neighbor (ANN) for Bregman divergences.
* **Techniques:** **Analytical/Geometric Hardness:** Application of the **Directed Isoperimetric Inequality**.
* **Lower Bound:** Lower bounds on time/space trade-offs for ANN under Bregman divergences.

### 22. Sen, Pranab; Venkatesh, S.: Lower bounds for predecessor searching in the cell probe model
* **Model:** Static
* **Problems:** Predecessor Search, Successor Search.
* **Techniques:** **Communication Bottleneck:** Reduction from **Set Disjointness** Communication Problem.
* **Lower Bound:** $t_q = \Omega(\frac{\log n}{\log (S/n)})$.

### 23. Korten, Oliver; Pitassi, Toniann; Impagliazzo, Russell: Stronger Cell Probe Lower Bounds via Local PRGs
* **Model:** Dynamic (Amortized bounds)
* **Problems:** Dynamic Predecessor, Dynamic Rank/Select, Dynamic Connectivity.
* **Techniques:** **Information/Leakage Constraint:** Use of **Local Pseudorandom Generators (PRGs)** to restrict information leakage.
* **Lower Bound:** Framework for proving strong $\Omega(\log n)$ amortized bounds.

### 24. Gál, Anna; Miltersen, Peter Bro: The cell probe complexity of succinct data structures
* **Model:** Static
* **Problems:** Succinct Data Structures, Rank/Select, Partial Sums.
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic argument in the **Succinct Space Model** ($S \approx n$).
* **Lower Bound:** $t_q = \Omega(\log n / \log(S))$ for Rank.

### 25. Yu, Huacheng: Optimal succinct rank data structure via approximate nonnegative tensor decomposition
* **Model:** Static
* **Problems:** Succinct Rank, Succinct Data Structures.
* **Techniques:** **Algebraic/Combinatorial Hardness:** Reduction to **Approximate Nonnegative Tensor Decomposition**.
* **Lower Bound:** $t_q = \Omega(\log n / \log(S))$ for succinct rank/select.

### 26. Yi, K.; Zhang, Qin: On the cell probe complexity of dynamic membership
* **Model:** Dynamic
* **Problems:** Dynamic Membership, Dynamic Dictionary.
* **Techniques:** **Communication Bottleneck:** Reduction from a **dynamic two-party communication problem**.
* **Lower Bound:** $t_u + t_q = \Omega(\log n / \log w)$ (amortized).

### 27. Sen, P.; Srinivasan, Venkatesh: Lower bounds for predecessor searching in the cell probe model
* **Model:** Static
* **Problems:** Predecessor Search.
* **Techniques:** **Communication Bottleneck:** Reduction from **Set Disjointness** Communication Problem.
* **Lower Bound:** $t_q = \Omega(\frac{\log n}{\log (S/n)})$.

### 28. Pătraşcu, Mihai; Thorup, Mikkel: Don't rush into a union: take time to find your roots
* **Model:** Dynamic (Amortized bounds)
* **Problems:** Dynamic Connectivity, Dynamic Union-Find.
* **Techniques:** **Algebraic/Combinatorial Hardness:** **Fredman-Saks Technique** (Potential Function Method) adapted for Union-Find.
* **Lower Bound:** $\text{Union time} + \text{Find time} = \Omega(\log n / \log w)$.

### 29. Patrascu, Mihai; Thorup, Mikkel: Higher Lower Bounds for Near-Neighbor and Further Rich Problems
* **Model:** Static
* **Problems:** Nearest Neighbor Search (NNS), Geometric problems.
* **Techniques:** **Communication Bottleneck:** Reduction from Generalized Communication Complexity problems.
* **Lower Bound:** Trade-offs for NNS with stronger dependence on dimension $d$.

### 30. Pǎtraşcu, Mihai; Thorup, Mikkel: Randomization does not help searching predecessors
* **Model:** Static (Randomized)
* **Problems:** Predecessor Search.
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic lower bound in the **Randomized Cell Probe Model**.
* **Lower Bound:** $t_q = \Omega(\frac{\log n}{\log (S/n)})$, holding even for randomized algorithms.

### 31. Miltersen, Peter Bro: The bit probe complexity measure revisited
* **Model:** Static/Dynamic (Focus on model)
* **Problems:** Dictionary, Boolean Matrix-Vector Multiplication.
* **Techniques:** **Framework/Model Analysis:** Analysis and comparison of the **Bit Probe vs. Cell Probe Model**.
* **Lower Bound:** Discusses the relevance of existing cell probe bounds in the bit probe model.

### 32. Iacono, John; Pătraşcu, Mihai: Using hashing to solve the dictionary problem (in external memory)
* **Model:** Static (External Memory focus)
* **Problems:** Dictionary Problem, Hashing, External Memory.
* **Techniques:** **Framework/Model Analysis:** Analysis in the **External Memory Model** (I/O complexity).
* **Lower Bound:** Relates cell probe bounds to I/O complexity.

### 33. Probst, Maximilian: On the complexity of the (approximate) nearest colored node problem
* **Model:** Dynamic
* **Problems:** (Approximate) Nearest Colored Node Problem.
* **Techniques:** **Communication Bottleneck:** Reduction from dynamic communication complexity.
* **Lower Bound:** Dynamic trade-offs, often $t_q \cdot t_u = \Omega(\log^2 n / \text{poly} \log w)$.

### 34. Shinde, Rajendra; Goel, Ashish; Gupta, Pankaj; Dutta, Debojyoti: Similarity search and locality sensitive hashing using ternary content addressable memories
* **Model:** Static (Focus on hardware)
* **Problems:** Similarity Search, Locality-Sensitive Hashing (LSH).
* **Techniques:** **Framework/Model Analysis:** Analysis in a specific **Hardware Model (CAM)**.
* **Lower Bound:** Contextually related to LSH lower bounds.

### 35. Miltersen, Peter Bro: Cell probe complexity - a survey
* **Model:** Static/Dynamic (Survey)
* **Problems:** Dictionary, Predecessor Search, Connectivity, General Cell Probe problems.
* **Techniques:** **Framework/Unification:** Survey covering the **Communication Bottleneck** (CC) and **Algebraic** (Fredman-Saks) techniques.
* **Lower Bound:** Summarizes classic bounds.

### 36. Navarro, Gonzalo: Adaptive dynamic bitvectors
* **Model:** Dynamic (Upper bound paper)
* **Problems:** Dynamic Bitvectors, Dynamic Rank/Select.
* **Techniques:** Dynamic data structure techniques, Succinct data structure techniques.
* **Lower Bound:** Not a direct lower bound paper.

### 37. Larsen, Kasper Green; Nielsen, J.: Yes, there is an oblivious RAM lower bound!
* **Model:** Static/Dynamic (ORAM model)
* **Problems:** Oblivious RAM (ORAM) simulation.
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic lower bound focusing on the **Obliviousness Constraint** in ORAM.
* **Lower Bound:** $\Omega(\log N / \log w)$ overhead for obliviousness.

### 38. Sundar, R.: A lower bound for the dictionary problem under a hashing model
* **Model:** Static (Hashing model focus)
* **Problems:** Dictionary Problem.
* **Techniques:** **Information/Leakage Constraint:** Adversary Argument specific to the **Hashing Model**.
* **Lower Bound:** $\Omega(\log n)$ (in the worst-case, for certain hashing models).

### 39. Thorup, M.: Near-optimal fully-dynamic graph connectivity
* **Model:** Dynamic (Upper bound paper)
* **Problems:** Fully Dynamic Graph Connectivity.
* **Techniques:** Dynamic graph data structure techniques, Euler Tour Trees.
* **Lower Bound:** Not a direct lower bound paper.

### 40. Sommer, Christian; Verbin, Elad; Yu, Wei: Distance oracles for sparse graphs
* **Model:** Static (Upper bound paper)
* **Problems:** Distance Oracles, Approximate Shortest Paths.
* **Techniques:** Graph theory, Sampling.
* **Lower Bound:** Not a direct lower bound paper.

### 41. Liu, Ding: A strong lower bound for approximate nearest neighbor searching
* **Model:** Static
* **Problems:** Approximate Nearest Neighbor (ANN) search.
* **Techniques:** **Communication Bottleneck:** Reduction from **Inner Product Communication Complexity**.
* **Lower Bound:** Strong trade-offs for ANN, e.g., $t_q \ge 2^{\Omega(d)}$.

### 42. Yin, Y.: Cell-probe proofs
* **Model:** Dynamic (Framework)
* **Problems:** Dynamic problems (Dynamic Connectivity, Predecessor).
* **Techniques:** **Framework/Unification:** General **Cell-Probe Framework** linking dynamic problems to communication complexity.
* **Lower Bound:** Provides a method to prove bounds like $t_u + t_q = \Omega(\log n / \log w)$.

### 43. Yu, Huacheng: Cell-probe lower bounds for dynamic problems via a new communication model
* **Model:** Dynamic (Amortized bounds)
* **Problems:** Dynamic Dictionary, Dynamic Connectivity.
* **Techniques:** **Communication Bottleneck:** New **Online Communication Complexity (OCC) variant** for dynamic amortized bounds.
* **Lower Bound:** Framework for proving amortized bounds like $t_u + t_q = \Omega(\log n / \log w)$.

### 44. Golynski, Alexander: Cell probe lower bounds for succinct data structures
* **Model:** Static
* **Problems:** Succinct Data Structures, Rank/Select.
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic argument in the **Succinct Space Model** ($S \approx n$).
* **Lower Bound:** Trade-offs for succinct problems, e.g., $t_q = \Omega(\log n / \log S)$ for rank/select.

### 45. Patrascu, Mihai; Demaine, Erik D.: Logarithmic Lower Bounds in the Cell-Probe Model
* **Model:** Dynamic
* **Problems:** Dynamic Connectivity, Dynamic Predecessor, General Dynamic Problems.
* **Techniques:** **Framework/Unification:** Comprehensive **Framework** for dynamic lower bounds (unifying CC and Fredman-Saks ideas).
* **Lower Bound:** Proves $t_u + t_q = \Omega(\log n / \log w)$ for many fundamental dynamic problems.

### 46. Chan, Timothy M.; Durocher, Stephane; Larsen, Kasper Green; Morrison, Jason; Wilkinson, Bryan T.: Linear-Space Data Structures for Range Mode Query in Arrays
* **Model:** Static (Upper bound paper)
* **Problems:** Range Mode Query.
* **Techniques:** Geometric techniques, Data structure design.
* **Lower Bound:** Not a direct lower bound paper.

### 47. Larsen, Kasper Green; Yu, Huacheng: Super-Logarithmic Lower Bounds for Dynamic Graph Problems
* **Model:** Dynamic (Amortized bounds)
* **Problems:** Dynamic Connectivity, Dynamic Reachability.
* **Techniques:** **Communication Bottleneck:** **Chronogram Framework** (a powerful, super-logarithmic dynamic communication model).
* **Lower Bound:** **Super-logarithmic** bounds, e.g., $t_u + t_q = \Omega(\log^2 n / \log^2 w)$ or $\Omega(\sqrt{\log n})$.

### 48. Pătraşcu, Mihai; Viola, Emanuele: Cell-Probe Lower Bounds for Succinct Partial Sums
* **Model:** Static
* **Problems:** Succinct Partial Sums, Succinct Data Structures.
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic argument in the **Succinct Space Model** ($S \approx n$).
* **Lower Bound:** $t_q = \Omega(\log n / \log(S))$ for succinct partial sums.

### 49. Patrascu, Mihai; Thorup, Mikkel: Dynamic Integer Sets with Optimal Rank, Select, and Predecessor Search
* **Model:** Dynamic (Upper bound paper)
* **Problems:** Dynamic Predecessor Search, Dynamic Rank, Dynamic Select.
* **Techniques:** Dynamic data structure techniques, vEB-like structures.
* **Lower Bound:** Not a direct lower bound paper.

### 50. Clifford, Raphael; Grønlund, Allan; Larsen, Kasper Green: New Unconditional Hardness Results for Dynamic and Online Problems
* **Model:** Dynamic (Worst-case and Amortized)
* **Problems:** Dynamic Dictionary, Dynamic Reachability, Online problems.
* **Techniques:** **Algebraic/Combinatorial Hardness:** **Round Elimination Technique** combined with Fredman-Saks ideas.
* **Lower Bound:** New unconditional lower bounds, including $t_u \cdot t_q = \Omega(\log n / \log w)$.

### 51. Pǎtraşcu, Mihai; Demaine, Erik D.: Lower bounds for dynamic connectivity
* **Model:** Dynamic (Worst-case and Amortized)
* **Problems:** Dynamic Connectivity.
* **Techniques:** **Algebraic/Combinatorial Hardness:** **Fredman-Saks Technique** adapted for dynamic connectivity.
* **Lower Bound:** $t_u + t_q = \Omega(\log n / \log w)$.

### 52. Pǎtraşcu, Mihai; Demaine, Erik D.: Tight bounds for the partial-sums problem
* **Model:** Dynamic
* **Problems:** Dynamic Partial Sums.
* **Techniques:** **Algebraic/Combinatorial Hardness:** **Fredman-Saks Technique** adapted for the dynamic partial sums problem.
* **Lower Bound:** $t_u + t_q = \Omega(\log n / \log w)$ (amortized).

### 53. Larsen, Kasper Green: Models and Techniques for Proving Data Structure Lower Bounds
* **Model:** Static/Dynamic (Survey/Thesis)
* **Problems:** Predecessor Search, Dynamic Connectivity, Range Counting (Covers all major problems).
* **Techniques:** **Framework/Unification:** Survey covering the **Chronogram Framework** and general Cell-Probe methods.
* **Lower Bound:** Summarizes major bounds.

### 54. Larsen, Kasper Green; Weinstein, Omri; Yu, Huacheng: Crossing the logarithmic barrier for dynamic Boolean data structure lower bounds
* **Model:** Dynamic (Amortized bounds)
* **Problems:** Dynamic Boolean data structure problems (Dynamic Rank/Select).
* **Techniques:** **Communication Bottleneck:** **Multiphase Communication Conjecture/Framework** for super-logarithmic bounds.
* **Lower Bound:** **Super-logarithmic** bounds, $t_u \cdot t_q = \Omega(\log^2 n / \log w)$.

### 55. Larsen, Kasper Green: The cell probe complexity of dynamic range counting
* **Model:** Dynamic
* **Problems:** Dynamic Range Counting (2D), Parity Searching in Butterfly Graphs, Range Selection, Range Median.
* **Techniques:** **Analytical/Geometric Hardness:** Use of **Chebyshev Polynomials** and the **Peak-to-Average Lemma** for range parity.
* **Lower Bound:** **Dynamic 2D Range Parity:** $t_q = \Omega(\lg^{1.5} n / \lg^3(t_u w))$.

### 56. Larsen, Kasper Green: Higher Cell Probe Lower Bounds for Evaluating Polynomials
* **Model:** Dynamic (Implied by context)
* **Problems:** Polynomial Evaluation, Dynamic Polynomial problems.
* **Techniques:** **Algebraic/Combinatorial Hardness:** Reduction from **Algebraic Communication Complexity** (Polynomial evaluation hardness).
* **Lower Bound:** Trade-offs, potentially $\Omega(\log^2 n / \log w)$.

### 57. Dvir, Zeev; Golovnev, Alexander; Weinstein, Omri: Static data structure lower bounds imply rigidity
* **Model:** Static (Focus on Matrix Rigidity)
* **Problems:** Boolean Matrix-Vector Multiplication, General Static Data Structures.
* **Techniques:** **Algebraic/Combinatorial Hardness:** **Reduction to Matrix Rigidity** (establishing an equivalence).
* **Lower Bound:** Shows strong static lower bounds would imply super-polynomial matrix rigidity bounds.

### 58. Chattopadhyay, Arkadev; Koucký, Michal; Loff, Bruno; Mukhopadhyay, Sagnik: Simulation beats richness: new data-structure lower bounds
* **Model:** Dynamic (Amortized bounds)
* **Problems:** Dynamic problems (Dynamic Rank/Select, Dynamic Connectivity) on random inputs.
* **Techniques:** **Framework/Model Analysis:** Reduction from communication via **One-Way Weak Simulation** on random inputs.
* **Lower Bound:** $t_u + t_q = \Omega(\log n / \log w)$.

### 59. Natarajan Ramamoorthy, Sivaramakrishnan; Rashtchian, Cyrus: Equivalence of Systematic Linear Data Structures and Matrix Rigidity
* **Model:** Static (Focus on Matrix Rigidity)
* **Problems:** Systematic Linear Data Structures, Boolean Matrix-Vector Multiplication.
* **Techniques:** **Algebraic/Combinatorial Hardness:** Equivalence between linear data structure complexity and **Matrix Rigidity**.
* **Lower Bound:** Lower bounds derived from Matrix Rigidity results.

### 60. Chakraborty, Diptarka; Kamma, Lior; Larsen, Kasper Green: Tight cell probe bounds for succinct Boolean matrix-vector multiplication
* **Model:** Static
* **Problems:** Succinct Boolean Matrix-Vector Multiplication.
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic arguments in the **Succinct Space Model** for linear structures.
* **Lower Bound:** $t_q = \Omega(\log n / \log S)$.

### 61. Thorup, Mikkel; Zamir, Or; Zwick, Uri: Dynamic Ordered Sets with Approximate Queries, Approximate Heaps and Soft Heaps
* **Model:** Dynamic (Upper bound paper)
* **Problems:** Dynamic Predecessor, Approximate Queries, Heaps.
* **Techniques:** Dynamic data structure techniques, Approximation.
* **Lower Bound:** Not a direct lower bound paper.

### 62. Patel, Sarvar; Persiano, G.; Yeo, Kevin: Lower bounds for encrypted multi-maps and searchable encryption in the leakage cell probe model
* **Model:** Static/Dynamic (Leakage model)
* **Problems:** Encrypted Multi-maps, Searchable Encryption.
* **Techniques:** **Information/Leakage Constraint:** Focus on the **Leakage Cell Probe Model** using information-theoretic arguments.
* **Lower Bound:** Bounds on minimum leakage required for $t_q = O(1)$.

### 63. Green Larsen, Kasper; Lindegaard Starup, Jonathan; Steensgaard, Jesper: Further unifying the landscape of cell probe lower bounds
* **Model:** Static/Dynamic (Framework/Unification)
* **Problems:** Predecessor Search, Dynamic Connectivity, Range Counting (Major problems).
* **Techniques:** **Framework/Unification:** **Unification of Cell Probe Techniques** (general framework for reductions).
* **Lower Bound:** Framework for proving bounds like $t_u + t_q = \Omega(\log n / \log w)$.

### 64. Persiano, Giuseppe; Yeo, Kevin: Limits of Preprocessing for Single-Server PIR
* **Model:** Static
* **Problems:** Single-Server Private Information Retrieval (PIR).
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic arguments focusing on **data encoding/storage constraints** for PIR.
* **Lower Bound:** Lower bounds on minimum query size/time $t_q$ for a given space $S$ in PIR setting.

### 65. Larsen, Kasper Green; Pagh, Rasmus; Persiano, Giuseppe; Pitassi, Toniann; Yeo, Kevin; Zamir, Or: Optimal Non-Adaptive Cell Probe Dictionaries and Hashing
* **Model:** Static (Non-Adaptive queries)
* **Problems:** Dictionaries, Hashing.
* **Techniques:** **Framework/Model Analysis:** Communication lower bounds specific to the **Non-Adaptive Query Model**.
* **Lower Bound:** $t_q = \Omega(\log n)$ (non-adaptive) for the dictionary problem.

### 66. Li, Tianxiao; Liang, Jingxun; Yu, Huacheng; Zhou, Renfei: Tight Cell-Probe Lower Bounds for Dynamic Succinct Dictionaries
* **Model:** Dynamic
* **Problems:** Dynamic Succinct Dictionaries, Dynamic Membership.
* **Techniques:** **Communication Bottleneck:** **Online Communication Complexity (OCC) Model** for dynamic succinct structures.
* **Lower Bound:** $t_u + t_q = \Omega(\log n / \log w)$ (amortized) for succinct dictionaries.

### 67. Viola, Emanuele: New Sampling Lower Bounds via the Separator
* **Model:** Static
* **Problems:** General static data structure problems (Dictionary, Range Queries).
* **Techniques:** **Combinatorial Hardness:** Application of the **Separator Method** and **Sampling Techniques**.
* **Lower Bound:** Framework for proving general static lower bounds, often $\Omega(\log n / \log S)$ type bounds.

### 68. Afshani, Peyman; Sitchinava, Nodari: A Cell Probe Lower Bound for the Predecessor Search Problem in PRAM
* **Model:** Static (PRAM model focus)
* **Problems:** Predecessor Search.
* **Techniques:** **Framework/Model Analysis:** Reduction from the **PRAM Model** lower bounds.
* **Lower Bound:** Lower bounds on PRAM complexity, implying cell probe trade-offs.

### 69. Wang, Yaoyu; Yin, Yitong: Certificates in Data Structures
* **Model:** Dynamic (Framework)
* **Problems:** Dynamic problems (Dynamic Connectivity, Predecessor).
* **Techniques:** **Framework/Unification:** **Certificate Complexity Framework** linking dynamic problems to communication complexity.
* **Lower Bound:** Provides a method to prove bounds like $t_u + t_q = \Omega(\log n / \log w)$.

### 70. Grønlund, Allan; Larsen, Kasper Green: Towards Tight Lower Bounds for Range Reporting on the RAM
* **Model:** Static
* **Problems:** Range Reporting.
* **Techniques:** **Communication Bottleneck:** Reduction from a communication problem specific to range reporting.
* **Lower Bound:** Trade-offs for range reporting, $t_q = \Omega(\log n / \log S) + O(k)$.

### 71. Clifford, R.; Jalsenius, Markus; Sach, Benjamin: Tight cell-probe bounds for online hamming distance computation
* **Model:** Dynamic (Online setting)
* **Problems:** Online Hamming Distance Computation, Dynamic Bit-vectors.
* **Techniques:** **Communication Bottleneck:** Reduction from **dynamic two-party communication** in the online setting.
* **Lower Bound:** Strong trade-offs like $t_q \cdot t_u = \Omega(n)$.

### 72. Clifford, Raphaël; Jalsenius, Markus: Lower Bounds for Online Integer Multiplication and Convolution in the Cell-Probe Model
* **Model:** Dynamic (Online setting)
* **Problems:** Online Integer Multiplication, Online Convolution.
* **Techniques:** **Communication Bottleneck:** Reduction from **dynamic two-party communication** in the online setting.
* **Lower Bound:** Strong trade-offs, often $t_q \cdot t_u = \Omega(n)$.

### 73. Kaplan, Haim; Shafrir, Nira; Tarjan, Robert E.: Meldable heaps and boolean union-find
* **Model:** Dynamic (Upper bound paper)
* **Problems:** Meldable Heaps, Boolean Union-Find.
* **Techniques:** Dynamic data structure techniques, Amortized analysis.
* **Lower Bound:** Not a direct lower bound paper.

### 74. Husfeldt, Thore; Rauhe, Theis; Skyum, Søren: Lower bounds for dynamic transitive closure, planar point location, and parentheses matching
* **Model:** Dynamic
* **Problems:** Dynamic Transitive Closure, Dynamic Planar Point Location, Dynamic Parentheses Matching.
* **Techniques:** **Communication Bottleneck:** Reduction from a **dynamic two-party communication problem**.
* **Lower Bound:** $t_u + t_q = \Omega(\log n / \log w)$ (amortized).

### 75. Jørgensen, Allan Grønlund; Larsen, Kasper Green: Range Selection and Median: Tight Cell Probe Lower Bounds and Adaptive Data Structures
* **Model:** Static
* **Problems:** Range Selection, Range Median.
* **Techniques:** **Communication Bottleneck:** Reduction from **Inner Product Communication Complexity**.
* **Lower Bound:** $t_q = \Omega(\log n / \log S)$ for linear space.

### 76. Greve, M.; Jørgensen, A. G.; Larsen, K. D.; Truelsen, J.: Cell probe lower bounds and approximations for range mode
* **Model:** Static
* **Problems:** Range Mode, Approximate Range Mode.
* **Techniques:** **Communication Bottleneck:** Reduction from communication complexity.
* **Lower Bound:** $t_q = \Omega(\log n / \log S)$ for linear space.

### 77. Fredman, Michael L.; Henzinger, Monika Rauch: Lower bounds for fully dynamic connectivity problems in graphs
* **Model:** Dynamic (Amortized bounds)
* **Problems:** Fully Dynamic Connectivity, Dynamic Graph Problems.
* **Techniques:** **Algebraic/Combinatorial Hardness:** **Generalization of the Fredman-Saks Technique** (linear algebra/potential function).
* **Lower Bound:** $t_u + t_q = \Omega(\log n / \log w)$ (amortized).

### 78. Fredman, M.; Saks, M.: The cell probe complexity of dynamic data structures
* **Model:** Dynamic (Amortized bounds)
* **Problems:** Dynamic Dictionary, Dynamic Connectivity (Introducing the core technique).
* **Techniques:** **Algebraic/Combinatorial Hardness:** **Fredman-Saks Technique** (introducing the core linear algebra/potential function method).
* **Lower Bound:** $t_u + t_q = \Omega(\log n / \log w)$ (amortized).

### 79. Clifford, R.; Jalsenius, Markus; Sach, Benjamin: Time bounds for streaming problems
* **Model:** Dynamic (Online/Streaming)
* **Problems:** Streaming problems (edit distance, pattern matching).
* **Techniques:** **Communication Bottleneck:** Reduction from communication problems in the **Streaming Model**.
* **Lower Bound:** Trade-offs for space $S$ and time.

### 80. Clifford, R.; Jalsenius, Markus; Sach, Benjamin: Cell-probe lower bounds for bit stream computation
* **Model:** Dynamic (Online/Streaming)
* **Problems:** Bit Stream Computation, Streaming problems.
* **Techniques:** **Communication Bottleneck:** Reduction from communication problems in the **Streaming Model**.
* **Lower Bound:** Trade-offs for space $S$ and time in the streaming model.

### 81. Clifford, R.; Jalsenius, Markus; Sach, Benjamin: Cell-probe bounds for online edit distance and other pattern matching problems
* **Model:** Dynamic (Online setting)
* **Problems:** Online Edit Distance, Online Pattern Matching.
* **Techniques:** **Communication Bottleneck:** Reduction from **dynamic two-party communication** in the online setting.
* **Lower Bound:** Strong trade-offs, often $t_q \cdot t_u = \Omega(n)$.

### 82. Chattopadhyay, A.; Edmonds, J.; Ellen, Faith; Pitassi, T.: Upper and lower bounds on the power of advice
* **Model:** Static/Dynamic (Advice model)
* **Problems:** Dictionary, Predecessor (in the advice model).
* **Techniques:** **Framework/Model Analysis:** Analysis in the **Advice Model** using information-theoretic arguments.
* **Lower Bound:** Bounds on $t_q/t_u$ in terms of advice amount.

### 83. Chakrabarti, Amit; Regev, Oded: An Optimal Randomized Cell Probe Lower Bound for Approximate Nearest Neighbor Searching
* **Model:** Static (Randomized)
* **Problems:** Approximate Nearest Neighbor (ANN) search.
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic argument in the **Randomized Cell Probe Model** (Inner Product).
* **Lower Bound:** $t_q \ge 2^{\Omega(d)}$ for constant approximation and polynomial space.

### 84. Panigrahy, Rina; Talwar, Kunal; Wieder, Udi: Lower Bounds on Near Neighbor Search via Metric Expansion
* **Model:** Static
* **Problems:** Nearest Neighbor Search (NNS), Approximate Nearest Neighbor (ANN).
* **Techniques:** **Analytical/Geometric Hardness:** Use of **Metric Expansion** and Geometric arguments.
* **Lower Bound:** Trade-offs for NNS/ANN.

### 85. Pˇatra¸scu, Mihai; Tarnit¸ˇa, Corina: On dynamic bit-probe complexity
* **Model:** Dynamic (Bit-probe model focus)
* **Problems:** Dynamic Dictionary, Dynamic Partial Sums.
* **Techniques:** **Framework/Model Analysis:** Analysis in the **Dynamic Bit-Probe Model**.
* **Lower Bound:** Contextual relevance of cell probe bounds in the bit probe model.

### 86. Brody, Joshua; Larsen, Kasper Green: Adapt or die: Polynomial lower bounds for non-adaptive dynamic data structures
* **Model:** Dynamic (Non-Adaptive)
* **Problems:** Dynamic Connectivity, Dynamic Predecessor (in the non-adaptive model).
* **Techniques:** **Framework/Model Analysis:** Communication lower bounds specific to the **Non-Adaptive Dynamic Model**.
* **Lower Bound:** Polynomial bounds like $t_u \cdot t_q = \Omega(\text{poly}(n))$ in the non-adaptive setting.

### 87. Panigrahy, Rina; Talwar, Kunal; Wieder, Udi: A Geometric Approach to Lower Bounds for Approximate Near-Neighbor Search and Partial Match
* **Model:** Static
* **Problems:** Approximate Near-Neighbor Search (ANN), Partial Match.
* **Techniques:** **Analytical/Geometric Hardness:** **Geometric Embedding** and Probabilistic arguments.
* **Lower Bound:** Trade-offs for ANN/Partial Match.

### 88. Puatracscu, Mihai: A Lower Bound for Succinct Rank Queries
* **Model:** Static
* **Problems:** Succinct Rank Queries, Succinct Data Structures.
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic argument in the **Succinct Space Model** ($S \approx n$).
* **Lower Bound:** $t_q = \Omega(\log n / \log S)$ for succinct rank.

### 89. Pǎtraşcu, Mihai: Unifying the Landscape of Cell-Probe Lower Bounds
* **Model:** Static/Dynamic (Framework/Unification)
* **Problems:** Predecessor Search, Dynamic Connectivity, Range Counting (Major problems).
* **Techniques:** **Framework/Unification:** General framework **Unifying** Communication Complexity and Fredman-Saks techniques.
* **Lower Bound:** Framework for proving bounds like $t_u + t_q = \Omega(\log n / \log w)$.

### 90. Yin, Yitong: Simple Average-Case Lower Bounds for Approximate Near-Neighbor from Isoperimetric Inequalities
* **Model:** Static (Average-Case)
* **Problems:** Approximate Near-Neighbor (ANN) search.
* **Techniques:** **Analytical/Geometric Hardness:** Application of **Isoperimetric Inequalities** for average-case bounds.
* **Lower Bound:** Average-case trade-offs for ANN.

### 91. Weinstein, Omri; Yu, Huacheng: Amortized Dynamic Cell-Probe Lower Bounds from Four-Party Communication
* **Model:** Dynamic (Amortized bounds)
* **Problems:** Dynamic Dictionary, Dynamic Graph problems.
* **Techniques:** **Communication Bottleneck:** **Four-Party Communication Complexity** Framework for amortized bounds.
* **Lower Bound:** Framework for proving amortized bounds like $t_u + t_q = \Omega(\log n / \log w)$.

### 92. Liu, Mingmou; Pan, Xiaoyin; Yin, Yitong: Randomized Approximate Nearest Neighbor Search with Limited Adaptivity
* **Model:** Static (Randomized/Limited Adaptivity)
* **Problems:** Randomized Approximate Nearest Neighbor (ANN) search.
* **Techniques:** **Framework/Model Analysis:** Communication lower bounds specific to the **Limited Adaptivity** model.
* **Lower Bound:** Trade-offs for ANN under limited adaptivity.

### 93. Boninger, Joseph; Brody, Joshua; Kephart, Owen: Non-Adaptive Data Structure Bounds for Dynamic Predecessor
* **Model:** Dynamic (Non-Adaptive)
* **Problems:** Dynamic Predecessor Search.
* **Techniques:** **Framework/Model Analysis:** Communication lower bounds specific to the **Non-Adaptive Dynamic Model**.
* **Lower Bound:** Strong bounds like $t_u \cdot t_q = \Omega(\text{poly}(n))$ in the non-adaptive setting.

### 94. Larsen, Kasper Green; Malkin, Tal; Weinstein, Omri; Yeo, Kevin: Lower Bounds for Oblivious Near-Neighbor Search
* **Model:** Static (Oblivious)
* **Problems:** Oblivious Near-Neighbor Search (NNS).
* **Techniques:** **Information/Leakage Constraint:** Focus on the **Obliviousness Constraint** using information-theoretic arguments.
* **Lower Bound:** Lower bounds on the overhead required for obliviousness in NNS.

### 95. Ko, Young Kun; Weinstein, Omri: An Adaptive Step Toward the Multiphase Conjecture
* **Model:** Dynamic (Framework)
* **Problems:** Dynamic problems (Dynamic Rank/Select).
* **Techniques:** **Communication Bottleneck:** **Multiphase Communication Conjecture** Framework.
* **Lower Bound:** Framework for proving bounds like $t_u + t_q = \Omega(\log n / \log w)$.

### 96. Sinha, Sandip; Weinstein, Omri: Local decodability of the Burrows-Wheeler transform
* **Model:** Static
* **Problems:** Burrows-Wheeler Transform (BWT) data structures, Rank/Select on BWT-related structures.
* **Techniques:** **Information/Leakage Constraint:** Information-Theoretic arguments focusing on **local decodability** in the succinct model.
* **Lower Bound:** Trade-offs for the BWT-related queries.

### 97. Natarajan Ramamoorthy, Sivaramakrishnan; Rao, Anup: Lower Bounds on Non-Adaptive Data Structures Maintaining Sets of Numbers, from Sunflowers
* **Model:** Static/Dynamic (Non-Adaptive)
* **Problems:** Maintaining Sets of Numbers (Predecessor, Dictionary).
* **Techniques:** **Combinatorial Hardness:** Application of the **$\Delta$-system/Sunflower Lemma** in the non-adaptive model.
* **Lower Bound:** Strong bounds in the non-adaptive setting.

### 98. Huang, Shang-En; Huang, Dawei; Kopelowitz, Tsvi; Pettie, Seth; Thorup, Mikkel: Fully Dynamic Connectivity in O(logn(loglogn)2) Amortized Expected Time
* **Model:** Dynamic (Upper bound paper)
* **Problems:** Fully Dynamic Connectivity.
* **Techniques:** Dynamic graph data structure techniques, Euler Tour Trees, Randomized amortization.
* **Lower Bound:** Not a direct lower bound paper.