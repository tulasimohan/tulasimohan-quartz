
### Patrascu, Mihai: Lower bounds for 2-dimensional range counting
* **Lower Bound Model:** Static
* **Problems Discussed:** 2D Range Counting, Partial Sums (implied).
* **Linked Problem Collection:** Range Searching, Geometric Data Structures.
* **Techniques Used:** Reductions, Cell Probe lower bound framework.
* **Linked Technique Collection:** Communication Complexity, Reductions.
* **Cell Probe Lower Bound:** A trade-off for 2D Range Counting, often of the form $t_q \cdot \log(S/\log n) = \Omega(\log n)$ or similar for $S=O(n \cdot \text{poly} \log n)$.

---

### Pătraşcu, Mihai; Thorup, Mikkel: Time-space trade-offs for predecessor search
* **Lower Bound Model:** Static
* **Problems Discussed:** Predecessor Search, Successor Search, Rank.
* **Linked Problem Collection:** Dictionary, Ordered Sets, Integer Data Structures.
* **Techniques Used:** Reductions to the Set Disjointness Communication Problem, Information-Theoretic arguments (sometimes implicitly via communication complexity).
* **Linked Technique Collection:** Communication Complexity, Information Theory.
* **Cell Probe Lower Bound:** $t_q = \Omega(\frac{\log n}{\log(S/n)})$. For $S=O(n)$, $t_q = \Omega(\log n)$.

---

### Jayram, T. S.; Khot, Subhash; Kumar, Ravi; Rabani, Yuval: Cell-probe lower bounds for the partial match problem
* **Lower Bound Model:** Static
* **Problems Discussed:** Partial Match Problem, Point Location.
* **Linked Problem Collection:** Geometric Data Structures, Range Searching.
* **Techniques Used:** Communication Complexity (e.g., set disjointness or related variants), Reductions from Communication Complexity.
* **Linked Technique Collection:** Communication Complexity, Reductions.
* **Cell Probe Lower Bound:** For $d$-dimensional partial match, often a trade-off like $t_q = \Omega(d/\log(S/n))$.

---

### Miltersen, Peter Bro; Nisan, Noam; Safra, Shmuel; Wigderson, Avi: On data structures and asymmetric communication complexity
* **Lower Bound Model:** Static
* **Problems Discussed:** Predecessor Search, Set Disjointness (as a communication problem).
* **Linked Problem Collection:** Dictionary, Communication Complexity.
* **Techniques Used:** Asymmetric Communication Complexity, Reduction from communication complexity to data structures.
* **Linked Technique Collection:** Communication Complexity, Lower Bound Reductions.
* **Cell Probe Lower Bound:** $t_q = \Omega(\log n)$ for predecessor search with $S=O(n \cdot \text{poly} \log n)$.

---

### Chakrabarti, Amit; Chazelle, Bernard; Gum, Benjamin; Lvov, Alexey: A lower bound on the complexity of approximate nearest-neighbor searching on the hamming cube
* **Lower Bound Model:** Static
* **Problems Discussed:** Approximate Nearest Neighbor (ANN) search on the Hamming Cube.
* **Linked Problem Collection:** Nearest Neighbor Search, High-Dimensional Data Structures.
* **Techniques Used:** Communication Complexity (e.g., based on inner product or related problems), Reductions.
* **Linked Technique Collection:** Communication Complexity, Reductions.
* **Cell Probe Lower Bound:** Trade-offs for ANN, often in terms of the dimension $d$ and approximation factor $c$.

---

### Alstrup, S.; Husfeldt, T.; Rauhe, T.: Marked ancestor problems
* **Lower Bound Model:** Dynamic (specifically, the Mark/Test model for trees/graphs).
* **Problems Discussed:** Marked Ancestor Problem.
* **Linked Problem Collection:** Graph Data Structures, Tree Data Structures, Dynamic Problems.
* **Techniques Used:** Reductions to a two-party communication problem, Information-theoretic arguments.
* **Linked Technique Collection:** Communication Complexity, Information Theory.
* **Cell Probe Lower Bound:** Often related to a $\log n$ or $\log \log n$ lower bound for either query or update time in the dynamic setting.

---

### Alman, Josh; Wang, Joshua R.; Yu, Huacheng: Cell-probe lower bounds from online communication complexity
* **Lower Bound Model:** Dynamic (specifically, amortized bounds).
* **Problems Discussed:** Dynamic problems like Dynamic Predecessor, Dynamic Connectivity (as examples of the framework's application).
* **Linked Problem Collection:** Dynamic Data Structures.
* **Techniques Used:** Online Communication Complexity (OCC) (a new framework), Reductions from OCC.
* **Linked Technique Collection:** Communication Complexity, Frameworks for Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** This paper provides a *framework* for proving bounds. Specific bounds for problems depend on the application, often leading to strong amortized bounds like $t_u + t_q = \Omega(\text{poly} \log n)$ for some problems.

---

### Braverman, Mark; Ko, Young Kun: Semi-Direct Sum Theorem and Nearest Neighbor under $l_{\infty}$
* **Lower Bound Model:** Static
* **Problems Discussed:** Nearest Neighbor Search under $l_{\infty}$ norm.
* **Linked Problem Collection:** Nearest Neighbor Search, Metric Data Structures.
* **Techniques Used:** Semi-Direct Sum Theorem (a tool from communication complexity), Reduction from communication complexity.
* **Linked Technique Collection:** Communication Complexity, Direct Sum.
* **Cell Probe Lower Bound:** Trade-offs for $l_{\infty}$ Nearest Neighbor, often of the form $t_q = \Omega(\text{poly}(d)/\log S)$ or similar.

---

### Borodin, Allan; Ostrovsky, Rafail; Rabani, Yuval: Lower bounds for high dimensional nearest neighbor search and related problems
* **Lower Bound Model:** Static
* **Problems Discussed:** Nearest Neighbor Search (NNS), Approximate Nearest Neighbor Search (ANN).
* **Linked Problem Collection:** Nearest Neighbor Search, High-Dimensional Data Structures.
* **Techniques Used:** Reductions from communication complexity problems (e.g., set disjointness).
* **Linked Technique Collection:** Communication Complexity, Reductions.
* **Cell Probe Lower Bound:** Trade-offs for NNS/ANN, typically an exponential trade-off between space $S$ and query time $t_q$ in terms of dimension $d$. E.g., $t_q \ge 2^{\Omega(d)}$.

---

### Andoni, Alexandr; Croitoru, Dorian; Patrascu, Mihai: Hardness of Nearest Neighbor under $L$-infinity
* **Lower Bound Model:** Static
* **Problems Discussed:** Approximate Nearest Neighbor (ANN) search under the $L_{\infty}$ norm.
* **Linked Problem Collection:** Nearest Neighbor Search, Metric Data Structures.
* **Techniques Used:** Reductions from a specific communication complexity problem (e.g., based on inner product or Hamming distance).
* **Linked Technique Collection:** Communication Complexity, Reductions.
* **Cell Probe Lower Bound:** $t_q \ge \exp(\Omega(d))$ for constant approximation factor $\rho > 1$ and polynomial space $S=\text{poly}(n)$.

---

### Alstrup, Stephen; Husfeldt, Thore; Rauhe, Theis: A cell probe lower bound for dynamic nearest-neighbour searching
* **Lower Bound Model:** Dynamic
* **Problems Discussed:** Dynamic Nearest Neighbor Search.
* **Linked Problem Collection:** Nearest Neighbor Search, Dynamic Data Structures.
* **Techniques Used:** Reductions from a dynamic communication problem (e.g., set disjointness or similar).
* **Linked Technique Collection:** Communication Complexity, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** Dynamic trade-offs, often of the form $t_q + t_u = \Omega(\log n)$ or similar for some parameter setting.

---

### Andoni, Alexandr; Laarhoven, Thijs; Razenshteyn, Ilya P.; Waingarten, Erik: Optimal hashing-based time-space trade-offs for approximate near neighbors
* **Lower Bound Model:** Static
* **Problems Discussed:** Approximate Nearest Neighbor (ANN) search, Locality-Sensitive Hashing (LSH).
* **Linked Problem Collection:** Nearest Neighbor Search, High-Dimensional Data Structures.
* **Techniques Used:** Probabilistic method, Communication complexity (used to prove LSH lower bounds).
* **Linked Technique Collection:** Communication Complexity, Probabilistic Method.
* **Cell Probe Lower Bound:** Focuses on LSH, which is often used for ANN. Lower bounds on the minimum query time in terms of space for $L_p$ metrics.

---

### Beame, Paul; Fich, Faith E.: Optimal bounds for the predecessor problem and related problems
* **Lower Bound Model:** Static
* **Problems Discussed:** Predecessor Search, Successor Search, Rank.
* **Linked Problem Collection:** Dictionary, Ordered Sets, Integer Data Structures.
* **Techniques Used:** Adversary argument, Information-theoretic lower bounds, Reductions to communication problems.
* **Linked Technique Collection:** Information Theory, Adversary Argument, Communication Complexity.
* **Cell Probe Lower Bound:** $t_q = \Omega(\frac{\log n}{\log(S/n)})$, proving optimality of known structures like van Emde Boas trees for certain space constraints.

---

### Barkol, Omer; Rabani, Yuval: Tighter Lower Bounds for Nearest Neighbor Search and Related Problems in the Cell Probe Model
* **Lower Bound Model:** Static
* **Problems Discussed:** Nearest Neighbor Search (NNS), Approximate Nearest Neighbor (ANN).
* **Linked Problem Collection:** Nearest Neighbor Search, High-Dimensional Data Structures.
* **Techniques Used:** Reductions from communication complexity problems.
* **Linked Technique Collection:** Communication Complexity, Reductions.
* **Cell Probe Lower Bound:** Trade-offs for NNS/ANN, aiming for tighter bounds than previous work, especially in high dimensions.

---

### Ben-Amram, Amir M.; Galil, Zvi: A generalization of a lower bound technique due to Fredman and Saks
* **Lower Bound Model:** Dynamic (Amortized bounds).
* **Problems Discussed:** Dynamic Dictionary, Dynamic Connectivity (as the goal of the technique).
* **Linked Problem Collection:** Dynamic Data Structures.
* **Techniques Used:** Generalization of the Fredman-Saks technique, based on potential functions and linear algebra.
* **Linked Technique Collection:** Potential Function Method, Amortized Analysis, Fredman-Saks Technique.
* **Cell Probe Lower Bound:** Provides a tool for proving bounds, which can yield $\Omega(\log n/\log w)$ or similar amortized bounds for $t_q$ or $t_u$ depending on the problem (where $w$ is the word size).

---

### Bhattacharya, Sayan; Henzinger, Monika; Neumann, S.: New amortized cell-probe lower bounds for dynamic problems
* **Lower Bound Model:** Dynamic (Amortized bounds).
* **Problems Discussed:** Dynamic Connectivity, Dynamic Reachability, Dynamic Bipartite Matching.
* **Linked Problem Collection:** Dynamic Graph Algorithms, Dynamic Data Structures.
* **Techniques Used:** Reductions from dynamic communication complexity, Use of the Round Elimination technique.
* **Linked Technique Collection:** Communication Complexity, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** Provides $\Omega(\log n/\log(w))$ amortized lower bounds for $t_u$ or $t_q$ for certain dynamic graph problems.

---

### Bhattacharya, Sayan; Nanongkai, Danupon; Saranurak, Thatchaphol: Coarse-grained complexity for dynamic algorithms
* **Lower Bound Model:** Dynamic (Coarse-grained bounds/Block size).
* **Problems Discussed:** Dynamic Connectivity, Dynamic Shortest Paths.
* **Linked Problem Collection:** Dynamic Graph Algorithms, Dynamic Data Structures.
* **Techniques Used:** Communication Complexity (e.g., via the Red-Blue Pebble Game or similar), Focus on bounds as a function of block size $B$.
* **Linked Technique Collection:** Communication Complexity, Dynamic Lower Bounds, I/O Model (indirectly related to block-size focus).
* **Cell Probe Lower Bound:** Trade-offs involving block size $B$ (or $w$), often of the form $t_u + t_q = \Omega(B)$ for the coarse-grained model.

---

### Alman, Josh; Mnich, Matthias; Williams, V. V.: Dynamic parameterized problems and algorithms
* **Lower Bound Model:** Dynamic (Parameterized complexity).
* **Problems Discussed:** Dynamic problems like Dynamic Set Cover, Dynamic Dominating Set, in a parameterized setting.
* **Linked Problem Collection:** Dynamic Data Structures, Parameterized Complexity.
* **Techniques Used:** Fine-Grained Complexity reductions (e.g., from SETH or related conjectures), Focus on parameterized dynamic lower bounds.
* **Linked Technique Collection:** Fine-Grained Complexity, Parameterized Complexity, Conditional Lower Bounds.
* **Cell Probe Lower Bound:** Focus is often on conditional lower bounds, showing that specific time trade-offs for $t_u$ and $t_q$ are unlikely unless a complexity conjecture fails.

---

### Ajtai, M.: A lower bound for finding predecessors in Yao's cell probe model
* **Lower Bound Model:** Static
* **Problems Discussed:** Predecessor Search.
* **Linked Problem Collection:** Dictionary, Ordered Sets, Integer Data Structures.
* **Techniques Used:** Communication Complexity (related to a problem on decision trees), Information-theoretic arguments.
* **Linked Technique Collection:** Communication Complexity, Information Theory.
* **Cell Probe Lower Bound:** $t_q = \Omega(\log \log n)$, an early $\log \log n$ lower bound for the randomized cell probe model.

---

### Ahle, Thomas Dybdahl; Knudsen, Jakob Bæk Tejs: Subsets and supermajorities: Optimal hashing-based set similarity search
* **Lower Bound Model:** Static
* **Problems Discussed:** Set Similarity Search, Subsets, Supermajorities.
* **Linked Problem Collection:** Set Similarity Search, Locality-Sensitive Hashing.
* **Techniques Used:** Reductions to communication complexity, Information-theoretic arguments for LSH-style bounds.
* **Linked Technique Collection:** Communication Complexity, Information Theory, Hashing.
* **Cell Probe Lower Bound:** Lower bounds on the required time/space trade-offs for hashing-based similarity search (e.g., for Jaccard similarity or related metrics).
---

### Abdullah, A.; Venkatasubramanian, Suresh: A directed isoperimetric inequality with application to bregman near neighbor lower bounds
* **Lower Bound Model:** Static
* **Problems Discussed:** Approximate Nearest Neighbor (ANN) for Bregman divergences.
* **Linked Problem Collection:** Nearest Neighbor Search, Metric Data Structures.
* **Techniques Used:** Directed Isoperimetric Inequality (a new geometric/probabilistic tool), Reductions.
* **Linked Technique Collection:** Geometric/Probabilistic Methods, Isoperimetric Inequalities.
* **Cell Probe Lower Bound:** Lower bounds on the time/space trade-offs for ANN under Bregman divergences.

---

### Sen, Pranab; Venkatesh, S.: Lower bounds for predecessor searching in the cell probe model
* **Lower Bound Model:** Static
* **Problems Discussed:** Predecessor Search, Successor Search.
* **Linked Problem Collection:** Dictionary, Ordered Sets, Integer Data Structures.
* **Techniques Used:** Reductions from communication complexity problems.
* **Linked Technique Collection:** Communication Complexity, Reductions.
* **Cell Probe Lower Bound:** $t_q = \Omega(\frac{\log n}{\log(S/n)})$.

---

### Korten, Oliver; Pitassi, Toniann; Impagliazzo, Russell: Stronger Cell Probe Lower Bounds via Local PRGs
* **Lower Bound Model:** Dynamic (Amortized bounds).
* **Problems Discussed:** Dynamic Predecessor, Dynamic Rank/Select, Dynamic Connectivity (as examples of the framework's application).
* **Linked Problem Collection:** Dynamic Data Structures.
* **Techniques Used:** Local Pseudorandom Generators (PRGs), Reductions from communication complexity, Use of the Cell Probe lower bound framework.
* **Linked Technique Collection:** Communication Complexity, Pseudorandomness, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** Framework for proving strong $\Omega(\log n)$ amortized bounds for dynamic problems.

---

### Gál, Anna; Miltersen, Peter Bro: The cell probe complexity of succinct data structures
* **Lower Bound Model:** Static
* **Problems Discussed:** Succinct Data Structures, Rank/Select, Partial Sums.
* **Linked Problem Collection:** Succinct Data Structures, Bit-vectors.
* **Techniques Used:** Information-theoretic arguments, Reductions from communication complexity, Focus on space $S=O(n/\log n)$ or similar.
* **Linked Technique Collection:** Information Theory, Communication Complexity, Succinctness.
* **Cell Probe Lower Bound:** Trade-offs involving the space $S$ very close to the information-theoretic minimum. E.g., for Rank, $t_q = \Omega(\frac{\log n}{\log(S)})$.

---

### Yu, Huacheng: Optimal succinct rank data structure via approximate nonnegative tensor decomposition
* **Lower Bound Model:** Static (The focus is on the *lower bound* technique, even if the paper also provides an upper bound).
* **Problems Discussed:** Succinct Rank, Succinct Data Structures.
* **Linked Problem Collection:** Succinct Data Structures, Bit-vectors.
* **Techniques Used:** Approximate Nonnegative Tensor Decomposition, Reduction to communication complexity, Information-theoretic arguments.
* **Linked Technique Collection:** Tensor Decomposition, Communication Complexity, Information Theory.
* **Cell Probe Lower Bound:** $t_q = \Omega(\frac{\log n}{\log(S)})$ for succinct rank/select.

---

### Yi, K.; Zhang, Qin: On the cell probe complexity of dynamic membership
* **Lower Bound Model:** Dynamic
* **Problems Discussed:** Dynamic Membership, Dynamic Dictionary.
* **Linked Problem Collection:** Dynamic Data Structures, Dictionary.
* **Techniques Used:** Reduction from dynamic communication problems, Information-theoretic arguments.
* **Linked Technique Collection:** Communication Complexity, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** $t_u + t_q = \Omega(\log n/\log w)$ or similar amortized bounds.

---

### Sen, P.; Srinivasan, Venkatesh: Lower bounds for predecessor searching in the cell probe model
* **Lower Bound Model:** Static
* **Problems Discussed:** Predecessor Search.
* **Linked Problem Collection:** Dictionary, Ordered Sets.
* **Techniques Used:** Reductions from communication complexity.
* **Linked Technique Collection:** Communication Complexity, Reductions.
* **Cell Probe Lower Bound:** $t_q = \Omega(\frac{\log n}{\log(S/n)})$. (A separate paper from the one listed earlier, but covering the same core result).

---

### Miltersen, Peter Bro; Nisan, Noam; Safra, Shmuel; Wigderson, Avi: On Data Structures and Asymmetric Communication Complexity
* **Lower Bound Model:** Static
* **Problems Discussed:** Predecessor Search, Dictionary, Set Disjointness.
* **Linked Problem Collection:** Dictionary, Communication Complexity.
* **Techniques Used:** Asymmetric Communication Complexity.
* **Linked Technique Collection:** Communication Complexity, Lower Bound Reductions.
* **Cell Probe Lower Bound:** $t_q = \Omega(\log n)$ for predecessor search. (A repeat of an earlier entry).

---

### Pătraşcu, Mihai; Thorup, Mikkel: Don't rush into a union: take time to find your roots
* **Lower Bound Model:** Dynamic (Amortized bounds).
* **Problems Discussed:** Dynamic Connectivity, Dynamic Union-Find.
* **Linked Problem Collection:** Dynamic Graph Algorithms, Set Union.
* **Techniques Used:** Potential function method, Cell probe lower bound framework.
* **Linked Technique Collection:** Potential Function Method, Amortized Analysis.
* **Cell Probe Lower Bound:** Focuses on the trade-off between the time for **Union** and the time for **Find** operations in Union-Find. Union time + Find time = $\Omega(\log n/\log w)$ or similar.

---

### Patrascu, Mihai; Thorup, Mikkel: Higher Lower Bounds for Near-Neighbor and Further Rich Problems
* **Lower Bound Model:** Static
* **Problems Discussed:** Nearest Neighbor Search (NNS), Geometric problems.
* **Linked Problem Collection:** Nearest Neighbor Search, Geometric Data Structures.
* **Techniques Used:** Reductions from communication complexity problems, Information-theoretic arguments.
* **Linked Technique Collection:** Communication Complexity, Information Theory.
* **Cell Probe Lower Bound:** Trade-offs for NNS, often with stronger dependence on the dimension $d$.

---

### Pǎtraşcu, Mihai; Thorup, Mikkel: Randomization does not help searching predecessors
* **Lower Bound Model:** Static (Randomized)
* **Problems Discussed:** Predecessor Search.
* **Linked Problem Collection:** Dictionary, Ordered Sets.
* **Techniques Used:** Randomized cell probe model lower bounds, Information-theoretic arguments (e.g., via the $\log(S/n)$ bound).
* **Linked Technique Collection:** Information Theory, Randomized Lower Bounds.
* **Cell Probe Lower Bound:** $t_q = \Omega(\frac{\log n}{\log(S/n)})$, showing this bound holds even for randomized algorithms.

---

### Miltersen, Peter Bro: The bit probe complexity measure revisited
* **Lower Bound Model:** Static/Dynamic (Focuses on the *model* itself).
* **Problems Discussed:** Dictionary, Boolean Matrix-Vector Multiplication (implied by the model's relevance).
* **Linked Problem Collection:** General Data Structure Complexity, Theoretical Models.
* **Techniques Used:** Analyzing the bit probe model and its relation to the cell probe model.
* **Linked Technique Collection:** Model Analysis, Information Theory.
* **Cell Probe Lower Bound:** Discusses the relevance of existing bounds in the context of the bit probe model.

---

### Iacono, John; Pătraşcu, Mihai: Using hashing to solve the dictionary problem (in external memory)
* **Lower Bound Model:** Static (The paper focuses on the upper bound, but often contrasts with lower bounds).
* **Problems Discussed:** Dictionary Problem, Hashing, External Memory.
* **Linked Problem Collection:** Dictionary, Hashing, I/O-Efficient Data Structures.
* **Techniques Used:** Hashing, External Memory Model, Reductions (to show optimality).
* **Linked Technique Collection:** Hashing, External Memory.
* **Cell Probe Lower Bound:** Focuses on the B-tree-based $\Theta(\log_B n)$ I/O bound, which relates to the $\Theta(\log n)$ cell probe bound for $B=1$.

---

### Probst, Maximilian: On the complexity of the (approximate) nearest colored node problem
* **Lower Bound Model:** Dynamic
* **Problems Discussed:** (Approximate) Nearest Colored Node Problem.
* **Linked Problem Collection:** Nearest Neighbor Search, Geometric Data Structures, Dynamic Problems.
* **Techniques Used:** Reductions from communication complexity (e.g., based on inner product or related problems).
* **Linked Technique Collection:** Communication Complexity, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** Dynamic trade-offs, often of the form $t_q \cdot t_u = \Omega(\log^2 n/\text{poly} \log w)$ or similar.

---

### Shinde, Rajendra; Goel, Ashish; Gupta, Pankaj; Dutta, Debojyoti: Similarity search and locality sensitive hashing using ternary content addressable memories
* **Lower Bound Model:** Static (Focuses on hardware and upper bounds, but LSH implies lower bound context).
* **Problems Discussed:** Similarity Search, Locality-Sensitive Hashing (LSH).
* **Linked Problem Collection:** Nearest Neighbor Search, Hardware-Based Data Structures.
* **Techniques Used:** Hashing, Hardware models (CAM).
* **Linked Technique Collection:** Hashing, Hardware Complexity.
* **Cell Probe Lower Bound:** Not a direct lower bound paper, but related to the LSH lower bound context.

---

### Miltersen, Peter Bro: Cell probe complexity - a survey
* **Lower Bound Model:** Static/Dynamic (A survey).
* **Problems Discussed:** Dictionary, Predecessor Search, Connectivity, General Cell Probe problems.
* **Linked Problem Collection:** General Data Structure Complexity, All classic Cell Probe Problems.
* **Techniques Used:** Communication Complexity, Information Theory, Fredman-Saks technique (Covers all major techniques).
* **Linked Technique Collection:** Communication Complexity, Information Theory, Amortization.
* **Cell Probe Lower Bound:** $\log n$ for dictionary, $\log n/\log(S/n)$ for predecessor, etc. (Summarizes existing bounds).

---

### Navarro, Gonzalo: Adaptive dynamic bitvectors
* **Lower Bound Model:** Dynamic (Upper bound paper, but in the context of succinctness and lower bounds).
* **Problems Discussed:** Dynamic Bitvectors, Dynamic Rank/Select.
* **Linked Problem Collection:** Succinct Data Structures, Dynamic Data Structures.
* **Techniques Used:** Succinct data structure techniques, Dynamic data structure techniques.
* **Linked Technique Collection:** Succinctness, Dynamic Algorithms.
* **Cell Probe Lower Bound:** Not a direct lower bound paper.

---

### Larsen, Kasper Green; Nielsen, J.: Yes, there is an oblivious RAM lower bound!
* **Lower Bound Model:** Static/Dynamic (Focuses on the ORAM model).
* **Problems Discussed:** Oblivious RAM (ORAM) simulation of standard RAM.
* **Linked Problem Collection:** Cryptographic Data Structures, ORAM.
* **Techniques Used:** Reductions from communication complexity, Focus on obliviousness constraint.
* **Linked Technique Collection:** Communication Complexity, Lower Bounds for Restricted Models.
* **Cell Probe Lower Bound:** Lower bounds on the overhead required for obliviousness in the RAM model, $O(\log N)$ or $\Omega(\log N/\log w)$ overhead.

---

### Sundar, R.: A lower bound for the dictionary problem under a hashing model
* **Lower Bound Model:** Static (Hashing model focus).
* **Problems Discussed:** Dictionary Problem.
* **Linked Problem Collection:** Dictionary, Hashing.
* **Techniques Used:** Adversary argument, Information-theoretic argument.
* **Linked Technique Collection:** Adversary Argument, Information Theory.
* **Cell Probe Lower Bound:** $\Omega(\log n)$ (in the worst-case, for certain hashing models).

---

### Thorup, M.: Near-optimal fully-dynamic graph connectivity
* **Lower Bound Model:** Dynamic (Upper bound paper, but addresses problems with known lower bounds).
* **Problems Discussed:** Fully Dynamic Graph Connectivity.
* **Linked Problem Collection:** Dynamic Graph Algorithms.
* **Techniques Used:** Dynamic graph data structure techniques, Euler Tour Trees.
* **Linked Technique Collection:** Dynamic Algorithms, Graph Theory.
* **Cell Probe Lower Bound:** Not a direct lower bound paper. The known lower bound is $t_u + t_q = \Omega(\log n/\log w)$.
---

### Sommer, Christian; Verbin, Elad; Yu, Wei: Distance oracles for sparse graphs
* **Lower Bound Model:** Static (Upper bound paper, but addresses problems with known lower bounds).
* **Problems Discussed:** Distance Oracles, Approximate Shortest Paths.
* **Linked Problem Collection:** Graph Algorithms, Distance Oracles.
* **Techniques Used:** Graph theory, Sampling.
* **Linked Technique Collection:** Graph Theory, Probabilistic Methods.
* **Cell Probe Lower Bound:** Not a direct lower bound paper.

---

### Liu, Ding: A strong lower bound for approximate nearest neighbor searching
* **Lower Bound Model:** Static
* **Problems Discussed:** Approximate Nearest Neighbor (ANN) search.
* **Linked Problem Collection:** Nearest Neighbor Search, High-Dimensional Data Structures.
* **Techniques Used:** Communication complexity (based on inner product or related problems).
* **Linked Technique Collection:** Communication Complexity, Reductions.
* **Cell Probe Lower Bound:** Strong trade-offs for ANN, often in the form of $t_q \ge 2^{\Omega(d)}$ or similar dependence on dimension $d$.

---

### Yin, Y.: Cell-probe proofs
* **Lower Bound Model:** Dynamic (A framework for lower bounds).
* **Problems Discussed:** Dynamic problems (e.g., Dynamic Connectivity, Predecessor) as applications of the framework.
* **Linked Problem Collection:** Dynamic Data Structures.
* **Techniques Used:** A general framework for cell probe lower bounds, often connecting to communication complexity.
* **Linked Technique Collection:** Communication Complexity, Frameworks for Lower Bounds.
* **Cell Probe Lower Bound:** Provides a method to prove bounds like $t_u + t_q = \Omega(\log n/\log w)$.

---

### Yu, Huacheng: Cell-probe lower bounds for dynamic problems via a new communication model
* **Lower Bound Model:** Dynamic (Amortized bounds).
* **Problems Discussed:** Dynamic Dictionary, Dynamic Connectivity (as examples of the framework's application).
* **Linked Problem Collection:** Dynamic Data Structures.
* **Techniques Used:** New communication complexity model (e.g., related to the Online Communication Complexity framework).
* **Linked Technique Collection:** Communication Complexity, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** Framework for proving amortized bounds like $t_u + t_q = \Omega(\log n/\log w)$.

---

### Golynski, Alexander: Cell probe lower bounds for succinct data structures
* **Lower Bound Model:** Static
* **Problems Discussed:** Succinct Data Structures, Rank/Select, Dynamic Connectivity (as a case study).
* **Linked Problem Collection:** Succinct Data Structures, Bit-vectors.
* **Techniques Used:** Information-theoretic arguments, Reductions from communication complexity.
* **Linked Technique Collection:** Information Theory, Communication Complexity.
* **Cell Probe Lower Bound:** Trade-offs for succinct problems, e.g., $t_q = \Omega(\log n/\log S)$ for rank/select.

---

### Patrascu, Mihai; Demaine, Erik D.: Logarithmic Lower Bounds in the Cell-Probe Model
* **Lower Bound Model:** Dynamic
* **Problems Discussed:** Dynamic Connectivity, Dynamic Predecessor, Dynamic Problems in general.
* **Linked Problem Collection:** Dynamic Data Structures, Graph Problems.
* **Techniques Used:** Framework for dynamic lower bounds (often based on communication complexity and the Fredman-Saks technique).
* **Linked Technique Collection:** Communication Complexity, Fredman-Saks Technique, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** Proves that $t_u + t_q = \Omega(\log n/\log w)$ is a lower bound for many fundamental dynamic problems.

---

### Chan, Timothy M.; Durocher, Stephane; Larsen, Kasper Green; Morrison, Jason; Wilkinson, Bryan T.: Linear-Space Data Structures for Range Mode Query in Arrays
* **Lower Bound Model:** Static (The paper focuses on the *upper* bound but is in the context of lower bounds).
* **Problems Discussed:** Range Mode Query.
* **Linked Problem Collection:** Range Searching, Array Queries.
* **Techniques Used:** Geometric techniques, Data structures for range queries.
* **Linked Technique Collection:** Geometric Methods, Data Structure Design.
* **Cell Probe Lower Bound:** Not a direct lower bound paper. The relevant lower bound is often $t_q = \Omega(\log n/\log w)$ for linear space.

---

### Larsen, Kasper Green; Yu, Huacheng: Super-Logarithmic Lower Bounds for Dynamic Graph Problems
* **Lower Bound Model:** Dynamic (Amortized bounds).
* **Problems Discussed:** Dynamic Connectivity, Dynamic Reachability, Dynamic problems in general.
* **Linked Problem Collection:** Dynamic Graph Algorithms, Dynamic Data Structures.
* **Techniques Used:** New communication complexity model (e.g., based on the Chronogram framework or similar), Reductions.
* **Linked Technique Collection:** Communication Complexity, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** Proves **super-logarithmic** lower bounds, e.g., $t_u + t_q = \Omega(\log^2 n/\log^2 w)$ or $\Omega(\sqrt{\log n})$ for some problems, breaking the $\Theta(\log n)$ barrier.

---

### Pătraşcu, Mihai; Viola, Emanuele: Cell-Probe Lower Bounds for Succinct Partial Sums
* **Lower Bound Model:** Static
* **Problems Discussed:** Succinct Partial Sums, Succinct Data Structures.
* **Linked Problem Collection:** Succinct Data Structures, Array Queries.
* **Techniques Used:** Reductions from communication complexity, Information-theoretic arguments (e.g., via the $\log n/\log S$ bound).
* **Linked Technique Collection:** Communication Complexity, Succinctness.
* **Cell Probe Lower Bound:** $t_q = \Omega(\log n/\log(S))$ for succinct partial sums.

---

### Patrascu, Mihai; Thorup, Mikkel: Dynamic Integer Sets with Optimal Rank, Select, and Predecessor Search
* **Lower Bound Model:** Dynamic (Upper bound paper, but addresses problems with known lower bounds).
* **Problems Discussed:** Dynamic Predecessor Search, Dynamic Rank, Dynamic Select.
* **Linked Problem Collection:** Dynamic Data Structures, Integer Data Structures.
* **Techniques Used:** Dynamic data structure techniques, vEB-like structures.
* **Linked Technique Collection:** Dynamic Algorithms, Integer Data Structures.
* **Cell Probe Lower Bound:** Not a direct lower bound paper. The known lower bound is $t_u + t_q = \Omega(\log n/\log w)$ (amortized).

---

### Clifford, Raphael; Grønlund, Allan; Larsen, Kasper Green: New Unconditional Hardness Results for Dynamic and Online Problems
* **Lower Bound Model:** Dynamic (Worst-case and Amortized).
* **Problems Discussed:** Dynamic Dictionary, Dynamic Reachability, Online problems.
* **Linked Problem Collection:** Dynamic Data Structures, Online Problems.
* **Techniques Used:** Communication complexity via reductions (e.g., using the Fredman-Saks or related frameworks).
* **Linked Technique Collection:** Communication Complexity, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** Proves new unconditional lower bounds, including $t_u \cdot t_q = \Omega(\log n/\log w)$ or similar.

---

### Pǎtraşcu, Mihai; Demaine, Erik D.: Lower bounds for dynamic connectivity
* **Lower Bound Model:** Dynamic (Worst-case and Amortized).
* **Problems Discussed:** Dynamic Connectivity (and related dynamic graph problems).
* **Linked Problem Collection:** Dynamic Graph Algorithms.
* **Techniques Used:** Reductions from communication complexity, Fredman-Saks framework.
* **Linked Technique Collection:** Communication Complexity, Fredman-Saks Technique, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** $t_u + t_q = \Omega(\log n/\log w)$ (amortized or worst-case depending on the structure).

---

### Patrascu, M.; Demaine, E.: Tight bounds for the partial-sums problem
* **Lower Bound Model:** Dynamic
* **Problems Discussed:** Dynamic Partial Sums.
* **Linked Problem Collection:** Array Queries, Dynamic Problems.
* **Techniques Used:** Reductions from communication complexity, Fredman-Saks framework.
* **Linked Technique Collection:** Communication Complexity, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** $t_u + t_q = \Omega(\log n/\log w)$ (amortized).

---

### Larsen, Kasper Green: Models and Techniques for Proving Data Structure Lower Bounds
* **Lower Bound Model:** Static/Dynamic (A survey/PhD Thesis).
* **Problems Discussed:** Predecessor Search, Dynamic Connectivity, Range Counting (Covers all major problems).
* **Linked Problem Collection:** General Data Structure Complexity, All classic Cell Probe Problems.
* **Techniques Used:** Communication Complexity, Fredman-Saks technique, Chronogram (Covers all major techniques).
* **Linked Technique Collection:** Communication Complexity, Information Theory, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** Summarizes and unifies the major bounds: $\log n$ for dictionary, $\log n/\log(S/n)$ for predecessor, $t_u + t_q = \Omega(\log n/\log w)$ for dynamic problems.

---

### Thorup, Mikkel: Mihai Pǎtraşcu: obituary and open problems
* **Lower Bound Model:** N/A (Obituary/Survey of work).
* **Problems Discussed:** All problems Pătraşcu worked on (Predecessor, Dynamic Connectivity, Range Counting, Nearest Neighbor).
* **Linked Problem Collection:** N/A.
* **Techniques Used:** N/A.
* **Linked Technique Collection:** N/A.
* **Cell Probe Lower Bound:** N/A.

---

### Larsen, Kasper Green; Weinstein, Omri; Yu, Huacheng: Crossing the logarithmic barrier for dynamic Boolean data structure lower bounds
* **Lower Bound Model:** Dynamic (Amortized bounds).
* **Problems Discussed:** Dynamic Boolean data structure problems (e.g., Dynamic Rank/Select on bit-vectors).
* **Linked Problem Collection:** Dynamic Data Structures, Succinct Data Structures.
* **Techniques Used:** New communication model (related to the multi-phase conjecture), Reductions.
* **Linked Technique Collection:** Communication Complexity, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** Proves **super-logarithmic** lower bounds, $t_u \cdot t_q = \Omega(\log^2 n/\log w)$ or similar.

---

### Larsen, Kasper Green: The cell probe complexity of dynamic range counting
* **Lower Bound Model:** Dynamic (Amortized bounds).
* **Problems Discussed:** Dynamic Range Counting, Dynamic Partial Sums.
* **Linked Problem Collection:** Dynamic Data Structures, Range Searching.
* **Techniques Used:** Communication complexity via reductions (e.g., based on inner product or related dynamic problems).
* **Linked Technique Collection:** Communication Complexity, Dynamic Lower Bounds.
* **Cell Probe Lower Bound:** $t_u + t_q = \Omega(\log n/\log w)$ (amortized).

---

### Larsen, Kasper Green: Higher Cell Probe Lower Bounds for Evaluating Polynomials
* **Lower Bound Model:** Dynamic (Implied by the context of related works).
* **Problems Discussed:** Polynomial Evaluation, Dynamic Polynomial problems.
* **Linked Problem Collection:** Algebraic Data Structures.
* **Techniques Used:** Reductions from algebraic communication complexity problems (e.g., inner product).
* **Linked Technique Collection:** Communication Complexity, Algebraic Methods.
* **Cell Probe Lower Bound:** Trade-offs related to the degree of the polynomial, potentially $\Omega(\log^2 n/\log w)$ or similar.

---

### Dvir, Zeev; Golovnev, Alexander; Weinstein, Omri: Static data structure lower bounds imply rigidity
* **Lower Bound Model:** Static (Focuses on the connection to matrix rigidity).
* **Problems Discussed:** Boolean Matrix-Vector Multiplication, General Static Data Structures.
* **Linked Problem Collection:** Algebraic Complexity, Static Data Structures.
* **Techniques Used:** Reduction from data structures to Matrix Rigidity (a concept in complexity theory).
* **Linked Technique Collection:** Matrix Rigidity, Reductions.
* **Cell Probe Lower Bound:** Shows that certain strong static lower bounds for data structures would imply super-polynomial lower bounds for matrix rigidity.

---

### Chattopadhyay, Arkadev; Koucký, Michal; Loff, Bruno; Mukhopadhyay, Sagnik: Simulation beats richness: new data-structure lower bounds
* **Lower Bound Model:** Dynamic (Amortized bounds).
* **Problems Discussed:** Dynamic problems (e.g., Dynamic Rank/Select, Dynamic Connectivity) on random inputs.
* **Linked Problem Collection:** Dynamic Data Structures, Probabilistic Complexity.
* **Techniques Used:** Reductions from communication complexity, Focusing on the difference between randomized and deterministic data structures.
* **Linked Technique Collection:** Communication Complexity, Randomized Lower Bounds.
* **Cell Probe Lower Bound:** $t_u + t_q = \Omega(\log n/\log w)$ or similar.

--- 

### Natarajan Ramamoorthy, Sivaramakrishnan; Rashtchian, Cyrus: Equivalence of Systematic Linear Data Structures and Matrix Rigidity
* **Lower Bound Model:** Static (Focuses on the connection to matrix rigidity).
* **Problems Discussed:** Systematic Linear Data Structures, Boolean Matrix-Vector Multiplication.
* **Linked Problem Collection:** Algebraic Complexity, Static Data Structures.
* **Techniques Used:** Reduction from data structures to Matrix Rigidity.
* **Linked Technique Collection:** Matrix Rigidity, Algebraic Methods.
* **Cell Probe Lower Bound:** Shows an equivalence between the complexity of systematic linear data structures and matrix rigidity.

---

### Chakraborty, Diptarka; Kamma, Lior; Larsen, Kasper Green: Tight cell probe bounds for succinct Boolean matrix-vector multiplication
* **Lower Bound Model:** Static
* **Problems Discussed:** Succinct Boolean Matrix-Vector Multiplication.
* **Linked Problem Collection:** Succinct Data Structures, Algebraic Data Structures.
* **Techniques Used:** Reductions from communication complexity (e.g., based on inner product or related problems).
* **Linked Technique Collection:** Communication Complexity, Succinctness.
* **Cell Probe Lower Bound:** $t_q = \Omega(\log n/\log S)$ or similar trade-offs for $N \times N$ matrices.

---

### Thorup, Mikkel; Zamir, Or; Zwick, Uri: Dynamic Ordered Sets with Approximate Queries, Approximate Heaps and Soft Heaps
* **Lower Bound Model:** Dynamic (Upper bound paper, but in the context of known lower bounds).
* **Problems Discussed:** Dynamic Predecessor, Approximate Queries, Heaps.
* **Linked Problem Collection:** Dynamic Data Structures, Ordered Sets.
* **Techniques Used:** Dynamic data structure techniques, Approximation.
* **Linked Technique Collection:** Dynamic Algorithms, Approximation.
* **Cell Probe Lower Bound:** Not a direct lower bound paper.

---

### Patel, Sarvar; Persiano, G.; Yeo, Kevin: Lower bounds for encrypted multi-maps and searchable encryption in the leakage cell probe model
* **Lower Bound Model:** Static/Dynamic (Focuses on the **leakage** model).
* **Problems Discussed:** Encrypted Multi-maps, Searchable Encryption.
* **Linked Problem Collection:** Cryptographic Data Structures, Privacy.
* **Techniques Used:** Reductions from communication complexity, Information-theoretic arguments focusing on data leakage.
* **Linked Technique Collection:** Cryptographic Lower Bounds, Leakage Model.
* **Cell Probe Lower Bound:** Bounds on the minimum leakage required for $t_q = O(1)$ or similar.

