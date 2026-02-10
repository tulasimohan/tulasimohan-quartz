# Data‑Structure Lower Bounds — Summaries

## **Higher Lower Bounds for Near-Neighbor and Further Rich Problems** (None)
**Authors:** ** Mihai Pătraşcu, Mikkel Thorup
**Model:** ** Cell-Probe (Static)
**Problem Studied:** ** Near-Neighbor Search; Partial Match.
**Techniques:** Direct-Sum Theorem for Richness (New Amplification Technique); Richness Method (Underlying Principle)
**Lower Bound:** `**Near-Neighbor / Partial Match (Near-Linear Space):** $\Omega(d / \log d)$, which is $\Omega(\log n / \log\log n)$ for $d=\Theta(\log n)$.`
**Contribution:** Introduces a powerful **general technique to amplify** static cell-probe lower bounds (proven via the Richness Method) from the **polynomial-space regime to the near-linear space regime**.
- **Core Technique:** Proves a new **Direct-Sum Theorem for the richness measure** in asymmetric communication complexity, allowing multiple queries to be simulated in parallel to achieve a stronger bound.
- **Result:** Achieves bounds of $\Omega(d / \log d)$ for near-linear space structures, proving the first super-constant lower bounds for these problems in the most relevant space regime.

---

## **Linear-Space Data Structures for Range Mode Query in Arrays** (None)
**Authors:** ** Timothy M. Chan, Stephane Durocher, Kasper Green Larsen, Jason Morrison, Bryan T. Wilkinson
**Model:** ** Word RAM (Upper Bound); Conditional Lower Bounds (MM Conjecture)
**Problem Studied:** ** Static and Dynamic Range Mode Query in Arrays.
**Techniques:** Frequency-based Element Partitioning (Algorithmic); Reduction from Boolean Matrix Multiplication (Conditional Lower Bound); Reduction from Multiphase Problem (Conditional Lower Bound)
**Lower Bound:** `**Conditional on Matrix Multiplication ($\Omega$):** Requires either $\Omega(n^{\Omega/2})$ preprocessing or $\Omega(n^{\Omega/2 - 1})$ query time for the static case.`
**Contribution:** Provides the best known **linear-space data structure** for the Range Mode problem with query time $O(\sqrt{n/\log n})$, improving a prior $\Theta(\sqrt{n} \log\log n)$ bound.
- **Conditional Hardness:** Establishes the **first strong conditional lower bounds** for Range Mode, showing that obtaining a query time significantly below $\sqrt{n}$ would violate the hardness assumption of **Boolean Matrix Multiplication (MM)** or **Multiphase Problem**.

---

## **Cell probe complexity - a survey** (None)
**Authors:** ** Peter Bro Miltersen
**Model:** ** Cell-Probe Model
**Problem Studied:** ** Survey of static and dynamic data structure problems (membership; predecessor; rank; dynamic connectivity; etc.).
**Techniques:** Extremal Combinatorics (e.g., Sunflower Lemma); Communication Complexity; Chronogram Method; Fredman's 'which-side' technique
**Lower Bound:** `Reports many bounds; for the introductory example ('Were-you-last?' game), shows a lower bound of $\Omega(\log m / \log \log m)$.`
**Contribution:** A classic survey that **synthesizes and categorizes** the established techniques for proving lower bounds in the cell-probe model, providing a unified overview of the field up to that point. It does not introduce new technical results but serves as a historical and conceptual resource.

---

## **Dynamic Ordered Sets with Approximate Queries, Approximate Heaps and Soft Heaps** (None)
**Authors:** ** Mikkel Thorup, Or Zamir, Uri Zwick
**Model:** ** Word RAM / Cell-Probe
**Problem Studied:** ** Dynamic ordered sets with approximate SELECT; RANK; NEAREST-NEIGHBOR; approximate heaps; and soft heaps.
**Techniques:** Reduction from Exact to Approximate Problems (Lower Bounds); Equivalence Proofs (Between Dynamic and Static Structures)
**Lower Bound:** `$\Omega(\log n / \log(w\Delta))$ for approximate SELECT.`
**Contribution:** Establishes complexity separations and equivalences for dynamic problems involving approximation.
- **Separation:** Shows a complexity **separation between approximate SELECT and approximate RANK** in the Word RAM model.
- **Equivalence:** Establishes an equivalence between **approximate heaps** and the static ordered partitioning problem, and between **soft heaps** and exact sorting, clarifying the complexity of approximate priority queues.
- **Methodology:** Lower bounds are proved by reducing the known hard exact problems (e.g., SELECT/RANK) to their approximate counterparts.

---

## **Higher Cell Probe Lower Bounds for Evaluating Polynomials** (None)
**Authors:** ** Kasper Green Larsen
**Model:** ** Cell-Probe (Static and Dynamic, Randomized)
**Problem Studied:** ** Static and Dynamic Polynomial Evaluation over a finite field.
**Techniques:** Cell Sampling (Refined Static Technique); Chronogram + Cell Sampling (Dynamic Combination)
**Lower Bound:** `**Static:** $\Omega(\log |F| / \log(S \cdot w / (n \cdot \log |F|)))$ query time.
**Dynamic:** $\Omega(\log |F| \cdot \log n / (\log (w \cdot t_u / \log |F|) \cdot \log(w \cdot t_u)))$ query time.`
**Contribution:** Achieves the **highest static cell probe lower bound to date** at the time of publication, separating the linear and near-linear space regimes for the Polynomial Evaluation problem.
- **Static Breakthrough:** Introduces a refinement of the **Cell Sampling** technique that proves a bound ($\Omega(\log |F|)$ for linear space) higher than what is possible via standard communication complexity, closing an old open problem.
- **Dynamic Result:** Provides a strong dynamic lower bound by successfully combining the **Chronogram** epoch argument with **Cell Sampling**.

---

## **Cell-Probe Lower Bounds for Bit Stream Computation** (None)
**Authors:** ** Raphaël Clifford, Markus Jalsenius, Benjamin Sach
**Model:** ** Cell-Probe (Online/Streaming)
**Problem Studied:** ** Online $L_2$-rearrangement distance in a bit stream.
**Techniques:** Refined Chronogram Method (Randomized Epochs); Analysis of Cell Reads (vs. Writes)
**Lower Bound:** `**Dynamic Connectivity (Bit-Probe):** $\Omega((\log n / \log\log n)^2)$.`
**Contribution:** Refines the foundational **Chronogram technique** by using a randomized construction of time epochs and focusing the analysis on **cell reads** instead of cell writes.
- **Result:** This subtle improvement enables the proof of $\Omega((\log n / \log\log n)^2)$ lower bounds for dynamic connectivity and related problems in the **Bit-Probe Model** ($w=1$), breaking the barrier of the original logarithmic Chronogram bounds.

---

## **The cell probe complexity of dynamic range counting** (None)
**Authors:** ** Kasper Green Larsen
**Model:** ** Cell-Probe (Dynamic)
**Problem Studied:** ** Dynamic Weighted Orthogonal Range Counting.
**Techniques:** Chronogram + Cell Sampling (New Integration); Information Transfer / Encoding Argument
**Lower Bound:** `**Dynamic Range Counting:** $t_q = \Omega((\log n / \log(w \cdot t_u))^2)$.`
**Contribution:** Develops a novel technique that **breaks the $\Omega(\log n)$ barrier** for dynamic cell-probe lower bounds in a general setting, achieving a near-quadratic improvement over the previous record.
- **Result:** Achieves the highest lower bound to date for any explicit problem at the time: $t_q = \Omega((\log n / \log(w \cdot t_u))^2)$.
- **Methodology:** Integrates **Chronogram** (for dynamic structure) and **Cell Sampling** (from static literature) to force probes to reveal a large amount of information, leading to the quantitative boost over prior bounds.

---

## **Lower bounds for dynamic connectivity** (None)
**Authors:** ** Mihai Pătraşcu, Erik D. Demaine
**Model:** ** Cell-Probe (Dynamic)
**Problem Studied:** ** Dynamic Connectivity; Dynamic Language Membership Problems.
**Techniques:** Information Transfer (Encoding Argument on Chronogram); General Framework for Logarithmic Bounds
**Lower Bound:** `**Dynamic Connectivity (Amortized):** $\Omega(\log n)$ per operation.
**Trade-off:** $t_q \cdot \log(t_u / t_q) = \Omega(\log n)$ and $t_u \cdot \log(t_q / t_u) = \Omega(\log n)$.`
**Contribution:** Introduced a powerful **general framework** for proving **logarithmic amortized lower bounds** in the cell-probe model, particularly for problems with low-information (1-bit) queries.
- **Barrier Broken:** This was the **first work to break the $\Omega(\log n / \log\log n)$ barrier** for dynamic language membership problems, achieving a **true $\Omega(\log n)$ bound** for Dynamic Connectivity.
- **Methodology:** The technique partitions the operation sequence into epochs and rigorously analyzes the **"information transfer"** required between epochs using an encoding argument based on a specialized hard distribution.

---

## **On the Complexity of the (Approximate) Nearest Colored Node Problem** (None)
**Authors:** ** Maximilian Probst
**Model:** ** Cell-Probe (Static)
**Problem Studied:** ** Static (Approximate) Nearest Colored Node Problem.
**Techniques:** Reduction from Colored Predecessor; Extension to Approximate Queries
**Lower Bound:** `$\Omega(\log \sigma / (\log(S/n) + \log \log n))$ for $O(\text{poly}\log(n))$-approximation (where $\sigma$ is the number of colors).`
**Contribution:** Extends the lower bound for the exact Nearest Colored Node problem to the **approximate version**, showing that the hardness holds even for a polylogarithmic approximation factor.
- **Methodology:** This is achieved by adapting the **reduction from the hard Colored Predecessor problem** (established by Pătraşcu and Thorup) to the approximate setting.

---

## **(Worst-Case) Optimal Adaptive Dynamic Bitvectors** (None)
**Authors:** ** Gonzalo Navarro
**Model:** ** Cell-Probe (Dynamic, Adaptive)
**Problem Studied:** ** Adaptive Dynamic Bitvectors (supporting fast rank/select and updates).
**Techniques:** Reduction from Lopsided Set Disjointness (LSD) (Unification Primitive); Direct Sum Communication Game (Context)
**Lower Bound:** `$\Omega(\log n / \log \log n)$ for 4D range reporting.`
**Contribution:** A landmark paper that demonstrated that a large fraction of known static and dynamic cell-probe lower bounds **can be derived by reduction from a single communication complexity problem: Lopsided Set Disjointness (LSD)**.
- **Impact:** This unified existing results, simplified proofs, and yielded new lower bounds for problems like reachability oracles and 4D range reporting, confirming LSD as a universal hard problem for data structures.

---

## **New amortized cell-probe lower bounds for dynamic problems** (2019)
**Authors:** Sayan Bhattacharya, Monika Henzinger, Stefan Neumann
**Model:** Cell-Probe (Dynamic, Amortized)
**Problem Studied:** Dynamic Polynomial Evaluation; Dynamic Online Matrix Vector Multiplication.
**Techniques:** Amortized Lower Bound Framework (Generalization); Chronogram Method / Information Transfer (Underlying Principle)
**Lower Bound:** `**Dynamic Polynomial Evaluation:** $\Omega((\log n / \log\log n)^2)$ amortized update or query time.
**Dynamic Online Matrix Vector Multiplication:** $\Omega((\log n / \log\log n)^2)$ amortized update time or a strongly related query time.`
**Contribution:** Develops a **general framework** to prove **amortized** lower bounds for dynamic problems, matching the magnitude of the best known _worst-case_ bounds for certain problems at the time.
- **Dynamic Polynomial Evaluation:** Achieves an amortized update or query time of $\Omega((\log n / \log\log n)^2)$.
- **Dynamic Online Matrix Vector Multiplication:** Achieves an amortized update time of $\Omega((\log n / \log\log n)^2)$ or query time of $\Omega(n \cdot (\log n / \log\log n)^2)$.
- **Impact:** For these problems, this result establishes that the benefit of amortization is negligible compared to the best worst-case algorithms, showing the inherent difficulty remains even when averaging costs.
**Dependencies & Technique Lineage:**
- *Worst-Case Lower Bounds for Dynamic Problems* (from **Larsen (2012), Clifford et al. (2015), Weinstein and Yu (2016)**) — The paper adapts and generalizes the techniques used in these prior works (which established high worst-case bounds) into a formalism suitable for amortized analysis.
- *Chronogram / Information Transfer* (from **Fredman and Saks**) — This is the underlying principle used in the prior worst-case analysis that the new amortized framework builds upon and quantifies.

---

## **A Directed Isoperimetric Inequality with application to Bregman Near Neighbor Lower Bounds** (2015)
**Authors:** Amirali Abdullah, Suresh Venkatasubramanian
**Model:** Cell-Probe (Static, Non-Adaptive)
**Problem Studied:** Approximate Nearest Neighbor (ANN) Search for Bregman Divergences.
**Techniques:** Directed Isoperimetric Inequality (New Combinatorial Tool); Reduction from Hamming Cube to Bregman Cube; Information Transfer (Non-Adaptive Adaptation)
**Lower Bound:** `**Bregman ANN (Non-Adaptive):** $\Omega(d n^{1 + \mu/(c \cdot r)})$ space for non-adaptive $r$-probe data structures with $c$-approximation.`
**Contribution:** Introduces the **Directed Isoperimetric Inequality** to analyze the complexity of geometric problems under the highly asymmetric **Bregman divergence** measure.
- Technique: This is a novel, directional variant of classical noise analysis. By proving a reduction from the symmetric Hamming cube to the asymmetric Bregman cube, the paper successfully transfers existing $L_1$ lower bound techniques to the new setting, accounting for the inherent asymmetry.
- **Result:** Provides the first evidence that the complexity of Bregman ANN inherently depends on the measure's asymmetry constant, $\mu$. The bounds successfully interpolate between known bounds for $L_1$ ANN and the Partial Match problem.
**Dependencies & Technique Lineage:**
- *Cell-Probe Lower Bounds via Isoperimetric Inequalities (Metric Expansion)* (from **Pătraşcu and Viola (2010), Panigrahy et al. (2010)**) — The generalized method of establishing data structure lower bounds via isoperimetric-type inequalities is adapted into a novel _directed_ version to handle the asymmetry of the problem.

---

## **Randomized Approximate Nearest Neighbor Search with Limited Adaptivity** (None)
**Authors:** ** Mingmou Liu, Xiaoyin Pan, Yitong Yin
**Model:** ** Cell-Probe (Static, Randomized, $k$-Round Adaptive)
**Problem Studied:** ** Approximate Nearest Neighbor (ANN) Search in $d$-dimensional Hamming space with limited adaptivity.
**Techniques:** Reduction to Longest Prefix Match (LPM); Round Elimination in Communication Complexity
**Lower Bound:** `**$k$-Round Adaptive ANN:** $\Omega((\log d)^{1/k})$ cell-probes.`
**Contribution:** Studies the complexity of ANN in a new model where memory accesses are limited to **$k$ rounds of parallel accesses** (limited adaptivity).
- **Result:** Provides a nearly tight lower bound of $\Omega((\log d)^{1/k})$ probes. This shows their new algorithms are asymptotically optimal for any constant number of rounds $k$, demonstrating the fundamental trade-off between communication rounds and total probe count for ANN.

---

## **Lower Bounds on Near Neighbor Search via Metric Expansion** (None)
**Authors:** ** Rina Panigrahy, Kunal Talwar, Udi Wieder
**Model:** ** Cell-Probe (Static and Dynamic)
**Problem Studied:** ** Approximate Nearest Neighbor Search (ANN).
**Techniques:** Metric Expansion / Robust Expansion (Unifying Framework); Cell Sampling / Path Sampling; Reduction to Communication Complexity (Unification)
**Lower Bound:** `**ANN (Deterministic Trade-off):** Lower bounds tied directly to the graph's vertex expansion ($\Phi_v$), e.g., $(S \cdot t / n)^t > \Phi_v$.`
**Contribution:** Provides a unified framework that reduces proving cell-probe lower bounds for ANN to calculating **graph expansion parameters** in the associated metric space graph.
- **Unification:** This framework formally unifies existing geometric arguments with communication complexity arguments.
- **Robustness:** Introduces the concept of **Robust Expansion** to handle randomized algorithms, ensuring that the lower bound holds despite probabilistic uncertainty.

---

## **Non-Adaptive Data Structure Bounds for Dynamic Predecessor** (None)
**Authors:** ** Joseph Boninger, Joshua Brody, Owen Kephart
**Model:** ** Cell-Probe (Dynamic, Non-Adaptive Update)
**Problem Studied:** ** Dynamic Predecessor Search.
**Techniques:** Iterative Pigeonhole Principle + Encoding Argument (Novel Combination); Memoryless Update Model (Contextual Barrier)
**Lower Bound:** `**Non-Adaptive Updates (General Case):** $\max(t_q, t_u) = \Omega((n \log m) / (w \log w))$ (for $n < w/2$).
**Memoryless Updates:** $\max(t_q, t_u) \ge m/w$.`
**Contribution:** Provides the **first lower bounds for dynamic predecessor search** under the constraint of **non-adaptive updates**.
- **Methodology:** The core technical contribution is a novel iterative argument that combines the **pigeonhole principle with an encoding argument** to show an information bottleneck. This technique is necessary because the non-adaptive update model is significantly weaker than fully adaptive structures, enabling stronger (polynomial) bounds in related problems.
- **Result:** Demonstrates a complexity gap between fully adaptive and non-adaptive dynamic structures for this problem.

---

## **Simulation beats richness: new data-structure lower bounds** (None)
**Authors:** ** Arkadev Chattopadhyay, Michal Koucký, Bruno Loff, Sagnik Mukhopadhyay
**Model:** ** Cell-Probe / Asymmetric Communication Complexity
**Problem Studied:** ** Vector-Matrix-Vector product (VMV); Orthogonal Vector Counting (OVC); Orthogonal Gap-Majority (OGMaj).
**Techniques:** Asymmetric Simulation/Lifting Theorem (New Technique); Reduction from Communication Complexity; Parity Decision-Tree (PDT) Complexity
**Lower Bound:** `**Randomized VMV/OVC (General Trade-off):** Probe count $t \ge \Omega(n/\log(s \cdot w))$ (where $s$ is space, $w$ is word size).`
**Contribution:** Develops a novel and powerful **Asymmetric Simulation Theorem (or Lifting Theorem)** which is the first to work in the asymmetric communication setting.
- **Hardness:** This technique is proved to be **stronger than the classic Richness Method** by constructing problems where Richness fails to yield a strong lower bound.
- **Result:** Yields the **first strong randomized lower bounds** for the **VMV and OVC** problems and demonstrates a separation from the Richness Method for deterministic bounds.

---

## **Cell-Probe Lower Bounds for Succinct Partial Sums** (None)
**Authors:** ** Mihai Pătraşcu, Emanuele Viola
**Model:** ** Cell-Probe (Static, Succinct)
**Problem Studied:** ** Partial Sums; Rank; Select in the succinct data structure regime.
**Techniques:** Information Transfer; Cell Publishing (Iterative Encoding Argument)
**Lower Bound:** `**Succinct Partial Sums:** $n + n/w^{O(t)}$ bits of space for $t$ probes.`
**Contribution:** Establishes a **tight lower bound** for the Partial Sums problem in the succinct data structure regime.
- **Methodology:** The paper introduces the **iterative "Cell Publishing" argument**, a major refinement of the Information Transfer method. This technique iteratively partitions memory cells into "published" (free to access) and "un-published" sets. This process, if too efficient, leads to a contradiction by proving the input could be overly compressed.
- **Optimality:** The derived space/probe trade-off is shown to be essentially optimal, matching an upper bound presented by Pătraşcu (2008).

---

## **Lower bounds for predecessor searching in the cell probe model** (None)
**Authors:** ** Pranab Sen, S. Venkatesh
**Model:** ** Cell-Probe (Static, Randomized, Quantum Address-Only)
**Problem Studied:** ** Static Predecessor Searching; Rank Parity; Greater-Than.
**Techniques:** Strong Round Elimination Lemma (Information-Theoretic Refinement); Average Encoding Theorem
**Lower Bound:** `$t = \Omega(\log \log m / \log \log \log m)$ and $t = \Omega(\log n / \log \log n)$ (matching deterministic bounds for various parameter settings).`
**Contribution:** Develops a **stronger, information-theoretic version of the Round Elimination Lemma**.
- **Randomization/Quantum Extension:** This improved lemma is used to extend the optimal lower bounds for predecessor search to **randomized** and **'address-only' quantum query schemes**, matching the known deterministic bounds (Beame and Fich). This confirms the limits of randomization in this setting.

---

## **Equivalence of Systematic Linear Data Structures and Matrix Rigidity** (None)
**Authors:** ** Sivaramakrishnan Natarajan Ramamoorthy, Cyrus Rashtchian
**Model:** ** Systematic Linear Model, Cell-Probe
**Problem Studied:** ** Inner Product; Vector-Matrix-Vector product.
**Techniques:** Direct Equivalence Proof (Data Structures $\leftrightarrow$ Rigidity); Cell Sampling (Used for Cell-Probe Bound)
**Lower Bound:** `**Vector-Matrix-Vector (Cell-Probe):** $t = \Omega(\sqrt{n})$ in the linear space regime for the $uMv$ problem.`
**Contribution:** Establishes a **direct, two-way equivalence** between the hardness of query problems in the **systematic linear data structure model** and the **rigidity of the query matrix**.
- **Impact:** This provides a new, constructive path to constructing explicit rigid matrices, and confirms that strong data structure lower bounds in this model would lead to progress on a major complexity question.
- **Result:** Provides an improved cell-probe lower bound for the vector-matrix-vector problem in the high-error regime.

---

## **Lower Bounds on Non-Adaptive Data Structures Maintaining Sets of Numbers, from Sunflowers** (None)
**Authors:** ** Sivaramakrishnan Natarajan Ramamoorthy, Anup Rao
**Model:** ** Cell-Probe (Dynamic, Non-Adaptive)
**Problem Studied:** ** Dynamic Median; Dynamic Minimum; Dynamic Predecessor Search.
**Techniques:** Sunflower Lemma (Combinatorial Tool); Information-Transfer/Encoding Argument
**Lower Bound:** `**Non-Adaptive Predecessor Search:** $t_{pred} > \Omega(\log n / (\log \log n + \log w))$ or insertion time must be polynomial in $n$.`
**Contribution:** Provides the **first cell-probe lower bounds** for **Dynamic Median** and **Dynamic Minimum** when restricted to **non-adaptive data structures**.
- **Methodology:** The proof leverages the **Sunflower Lemma** to analyze the memory access pattern. The non-adaptive constraint forces memory accesses to form a large "sunflower," whose small central core ($\text{core}$) must contain enough information to resolve a large number of queries, leading to a contradiction if the total storage capacity ($w \cdot |\text{core}|$) is too small.

---

## **Lower Bounds for Oblivious Near-Neighbor Search** (None)
**Authors:** ** Kasper Green Larsen, Tal Malkin, Omri Weinstein, Kevin Yeo
**Model:** ** Oblivious Cell-Probe (Dynamic, Randomized)
**Problem Studied:** ** Dynamic Approximate Near-Neighbor Search (ANN).
**Techniques:** Chronogram + Cell Sampling (Adapted for Obliviousness); Information Theory (Reverse Pinsker Inequality); Geometric Partitioning Trick
**Lower Bound:** `$\Omega(d \cdot \log n / (\log \log n)^2)$.`
**Contribution:** Provides the **first super-logarithmic unconditional lower bound** for **Oblivious Dynamic ANN**.
- **Model:** The work is performed in the **Oblivious Cell-Probe Model**, where the sequence of memory accesses must be statistically independent of the input data.
- Technique: Successfully adapts the powerful Chronogram and Cell Sampling methods to the oblivious setting. This required a **geometric partitioning trick** to handle ANN's local sensitivity and a new information-theoretic argument to manage information leakage from the memory access pattern.

---

## **Tighter Lower Bounds for Nearest Neighbor Search and Related Problems in the Cell Probe Model** (2002)
**Authors:** Omer Barkol, Yuval Rabani
**Model:** Cell-Probe (Static, Randomized, Two-Sided Error)
**Problem Studied:** Nearest Neighbor Search (NNS) in the Hamming Cube.
**Techniques:** Reduction to Asymmetric Communication Complexity; Richness Technique
**Lower Bound:** `**NNS on Hamming Cube (Randomized):** Query time $\Omega(d/\log n)$ for polynomial space data structures.
**Trade-off:** Bounds take the form of a trade-off among the number of cells, cell size, and search time.`
**Contribution:** Proves significantly stronger lower bounds for randomized Nearest Neighbor Search (NNS) on the Hamming cube. The resulting time-space trade-off greatly improves the previous best bounds.
- **Quantitative Leap:** Achieves a lower bound of $\Omega(d/\log n)$ on the search time, improving the $\Omega(\log d)$ bound from prior work by Borodin et al.. This is a major step toward proving the necessity of the "curse of dimensionality" for exact search.
**Dependencies & Technique Lineage:**
- *Reduction to Asymmetric Communication Complexity* (from **Miltersen et al.**) — The general framework of translating the cell-probe problem into an asymmetric communication game is used to derive the trade-off.
- *Lower Bounds for NNS/Partial Match (Context)* (from **Borodin et al. (1999)**) — Provides the previous best lower bound ($\Omega(\log d)$) that this work significantly improves upon.

---

## **Stronger Cell Probe Lower Bounds via Local PRGs** (None)
**Authors:** ** Oliver Korten, Toniann Pitassi, Russell Impagliazzo
**Model:** ** Cell-Probe (Static)
**Problem Studied:** ** Static Data Structure Lower Bounds; $\text{NC}^0$ Range Avoidance.
**Techniques:** Reduction from $\text{NC}^0$ Cryptanalysis/Local PRGs (New Link); Derandomizing Semirandom CSP Refutations; Kikuchi Matrix Method
**Lower Bound:** `$\Omega\left(S \cdot N \cdot t^2 \cdot (\log M)^{1/t}\right)$ (quantitatively stronger than prior static bounds).`
**Contribution:** Achieves a **quadratic improvement** to the best known **static data structure lower bounds**, breaking a long-standing barrier set by bounds dating back decades.
- **Hardness Link:** Establishes a tight correspondence between static data structure hardness and the cryptanalysis of **Local Pseudo-Random Generators (PRGs)**.
- **Result:** For explicit problems, proves a quadratically stronger lower bound of the form $S \cdot N \cdot t^2 \cdot (\log M)^{1/t} \ge \Omega(M^2)$ (or equivalent formulations).

---

## **Dynamic Integer Sets with Optimal Rank, Select, and Predecessor Search** (None)
**Authors:** ** Mihai Patrascu, Mikkel Thorup
**Model:** ** Word RAM
**Problem Studied:** ** Dynamic integer sets supporting Insert; Delete; Predecessor; Successor; Rank; and Select.
**Techniques:** Dynamic Fusion Trees / Fusion Nodes (Algorithmic Upper Bound); Information Transfer Lower Bound (Contextual Optimality)
**Lower Bound:** `$\Omega(\log n / \log w)$ (matched by the upper bound).`
**Contribution:** Presents a fully dynamic, implementable data structure on the Word RAM that achieves **optimal time complexity** for Rank, Select, and Predecessor operations.
- **Core Upper Bound:** The primary innovation is the **Dynamic Fusion Node**, which resolves a long-standing open problem (posed by Ajtai et al. 1983) by supporting all these operations in *constant time* for small sets ($n=w^{O(1)}$) on the Word RAM.
- **Optimality:** The resulting dynamic fusion tree achieves $O(\log n / \log w)$ time, matching the established cell-probe lower bounds.

---

## **Don't rush into a union: take time to find your roots** (None)
**Authors:** ** Mihai Pătraşcu, Mikkel Thorup
**Model:** ** Cell-Probe (Dynamic, Amortized, Randomized)
**Problem Studied:** ** Incremental Connectivity; Fully Dynamic Connectivity; Union-Find.
**Techniques:** Communication Complexity Reduction; Information Transfer (Threshold Phenomenon)
**Lower Bound:** `**Incremental Connectivity (Trade-off):** $t_u = o(\log n / \log \log n) \implies t_q \ge n^{1-o(1)}$.
**Fully Dynamic Connectivity:** $t_u = o(\log n) \implies t_q \ge n^{1-o(1)}$.`
**Contribution:** Demonstrates a **threshold phenomenon** in dynamic data structure lower bounds where a slightly reduced update time leads to an **exploding query time**.
- **Result:** Shows that if the amortized update time $t_u$ for incremental connectivity is $o(\log n / \log \log n)$, the query time $t_q$ must explode to $\Omega(n^{1-o(1)})$. This means that if the structure cannot afford the time to "find the roots" during updates, it cannot organize information efficiently.
- **Methodology:** The argument is proven by a reduction to a two-player communication game where an excessively fast update time creates a critical communication bottleneck.

---

## **Near-optimal fully-dynamic graph connectivity** (None)
**Authors:** ** Mikkel Thorup
**Model:** ** Pointer Machine (Algorithm); Cell-Probe (Lower Bound Context)
**Problem Studied:** ** Fully Dynamic Connectivity.
**Techniques:** Hierarchical Graph Decomposition (Algorithmic); Randomized Sampling (Algorithmic)
**Lower Bound:** `N/A (Upper Bound Paper)`
**Contribution:** Presents a near-optimal **algorithmic upper bound** for fully dynamic graph connectivity.
- **Result:** Achieves an update time of $O(\log n (\log \log n)^3)$ and a query time of $O(\log n / \log \log \log n)$. This algorithm provides an upper bound that nearly matches the known cell-probe lower bounds, confirming its near-optimality.

---

## **The cell probe complexity of succinct data structures** (None)
**Authors:** ** Anna Gál, Peter Bro Miltersen
**Model:** ** Cell-Probe (Static, Succinct)
**Problem Studied:** ** Succinct representations for Polynomial Evaluation; Prefix Sum; Substring Search.
**Techniques:** Information Transfer (via Coding Theory/Reed-Solomon Codes); Sunflower Lemma (Combinatorial Argument); Reduction from Communication Complexity
**Lower Bound:** `**Polynomial Evaluation (Succinct):** $(r+1)t \ge \Omega(n/\log n)$.
**Systematic Prefix Sum:** $(r+1)t \ge \Omega(n)$.`
**Contribution:** Proves strong lower bounds for **succinct data structures** (where redundancy $r$ is much smaller than input size $n$).
- **Core Technique:** Introduces a novel approach using **coding-theoretic properties** (specifically the list-decoding barrier of Reed-Solomon codes) to prove information-theoretic lower bounds against query time $t$ for low redundancy $r$.
- **Result:** For polynomial evaluation, proves a redundancy-query time trade-off: $(r+1)t \ge \Omega(n/\log n)$, showing that for very low redundancy, the query must inspect nearly the entire structure.

---

## **Adapt or die: Polynomial lower bounds for non-adaptive dynamic data structures** (None)
**Authors:** ** Joshua Brody, Kasper Green Larsen
**Model:** ** Cell-Probe (Dynamic, Non-Adaptive)
**Problem Studied:** ** Indexing Problem; Set Disjointness Problem; Dynamic Graph Reachability; Range Mode.
**Techniques:** Encoding Argument (General); Reduction from Communication Complexity (Set Disjointness); Multiphase Problem Framework (Context)
**Lower Bound:** `**Indexing Problem (Non-Adaptive Query):** $t_q = \Omega(n/w)$ or $t_u = \Omega(k/w)$.
**Set Disjointness (Memoryless Update):** $t_q = \Omega(n/w)$.`
**Contribution:** Demonstrates that restricting dynamic data structures to be **non-adaptive** allows for the proof of **polynomial cell-probe lower bounds**, effectively breaking the long-standing polylogarithmic barrier that holds for fully adaptive structures.
- **Methodology:** Formalizes different notions of non-adaptivity and uses encoding arguments and reductions from problems like Set Disjointness to prove polynomial trade-offs.
- **Connection:** Unveils a link between non-adaptive data structures and the wire complexity of low-depth circuits.

---

## **Amortized Dynamic Cell-Probe Lower Bounds from Four-Party Communication** (None)
**Authors:** ** Omri Weinstein, Huacheng Yu
**Model:** ** Cell-Probe (Dynamic, Amortized, Randomized)
**Problem Studied:** ** Dynamic 2D Weighted Orthogonal Range Counting (2D-ORC).
**Techniques:** Four-Party Asymmetric Non-Deterministic Communication (4ANC) (New Model); Reduction to Communication Complexity; Chronogram/Cell-Sampling (Contextual refinement)
**Lower Bound:** `$\Omega(n (\log n / \log \log n)^2)$ total cell probes over $n$ operations.`
**Contribution:** Introduces the **4ANC communication model** to prove strong **amortized, randomized cell-probe lower bounds**.
- **Result:** Proves an $\Omega(n (\log n / \log \log n)^2)$ total cell-probe lower bound for 2D-ORC, establishing the **highest amortized lower bound to date** for any problem at the time.
- **Sharp Threshold:** This result demonstrates a **"sharp threshold" phenomenon**, where the lower bound is tight against a deterministic worst-case upper bound, regardless of exponentially small error probability.

---

## **New Unconditional Hardness Results for Dynamic and Online Problems** (None)
**Authors:** ** Raphael Clifford, Allan Grønlund, Kasper Green Larsen
**Model:** ** Cell-Probe (Dynamic)
**Problem Studied:** ** Pătraşcu's Multiphase Problem; Online Matrix-Vector Multiplication.
**Techniques:** Threshold Lower Bound (New Type of Argument); Reduction from Blocked Lopsided Set Disjointness (Blocked-LSD); Chronogram + Cell Sampling (Refined Combination)
**Lower Bound:** `**Multiphase Problem (Threshold):** Very fast query time forces the update time to be exponentially large.`
**Contribution:** Introduces a new type of **"threshold" lower bound**, which proves that a very fast query time necessitates an update time slow enough to compute a full look-up table.
- **Result:** Achieves improved unconditional lower bounds for **Pătraşcu's Multiphase Problem** and matrix-vector multiplication, strengthening prior results and circumventing previous barriers in applying cell-sampling-based methods.

---

## **Upper and Lower Bounds on the Power of Advice** (None)
**Authors:** ** Arkadev Chattopadhyay, Jeff Edmonds, Faith Ellen, Toniann Pitassi
**Model:** ** Communication Complexity (AB Model with Advice)
**Problem Studied:** ** Pătraşcu’s communication model for dynamic data structure lower bounds.
**Techniques:** Formal Analysis of Asymmetric Communication with Advice; Compression Lemma (New Tool); Min-Max Principle / Direct Product Theorems (Underlying Theory)
**Lower Bound:** `A strong lower bound is implied on the query/update time trade-off for dynamic data structures with **non-adaptive query algorithms**.`
**Contribution:** Provides a formal analysis of Pătraşcu's AB communication model (where one player gets private advice) and shows that **advice can cause exponential complexity reductions** for certain problems. This refutes Pătraşcu's original conjecture that hard problems remain hard in this model.
- **Complexity Separation:** Demonstrates that the randomized and deterministic complexities of problems in the AB model differ by no more than a logarithmic factor.
- **Result:** This clarified the limitations of the AB model for proving the desired super-polylogarithmic dynamic data structure lower bounds.

---

## **Crossing the logarithmic barrier for dynamic Boolean data structure lower bounds** (None)
**Authors:** ** Kasper Green Larsen, Omri Weinstein, Huacheng Yu
**Model:** ** Cell-Probe (Dynamic)
**Problem Studied:** ** Dynamic Boolean data structure problems; particularly 2D Range Parity (Range Counting over $\mathbb{F}_2$).
**Techniques:** Weak Simulation via One-Way Communication (New Framework); Cell Sampling (Algorithmic Angle); Peak-to-Average Lemma (Chebyshev Polynomials)
**Lower Bound:** `**Dynamic 2D Range Parity:** $\Omega(\log^{1.5} n)$ on query time.`
**Contribution:** Proves the **first super-logarithmic ($\Omega(\log^{1.5} n)$) lower bounds** for **dynamic *boolean*** (decision) data structure problems.
- **Barrier Broken:** Overcame the requirement of prior techniques that needed queries to output many bits of information. This problem is hard because the query reveals only a single bit (parity).
- **Methodology:** Introduces a new **Weak Simulation** method that uses a low-degree polynomial (Chebyshev) approach—the **Peak-to-Average Lemma**—to quantify the required complexity, even for low-entropy query outputs.

---

## **Yes, There is an Oblivious RAM Lower Bound!** (None)
**Authors:** ** Kasper Green Larsen, Jesper Buus Nielsen
**Model:** ** Oblivious Cell-Probe (ORAM)
**Problem Studied:** ** Oblivious RAM (ORAM) Bandwidth Overhead.
**Techniques:** Information Transfer (Adapted for Obliviousness); Entropy Argument / Computational Indistinguishability
**Lower Bound:** `$\Omega(\log n)$ amortized bandwidth overhead.`
**Contribution:** Proves a **tight $\Omega(\log n)$ lower bound** on the amortized bandwidth overhead for Oblivious RAM (ORAM) in the general **online setting**.
- **Strength:** This result is stronger than the original lower bound (Goldreich and Ostrovsky, 1996) because it holds without assumptions about the underlying model (like "balls-in-bins") and uses the **Oblivious Cell-Probe Model**.
- **Methodology:** The proof adapts the **Information Transfer** method by using the ORAM's **computational indistinguishability** property to force a high memory cost that must hold for all operation sequences.

---

## **A lower bound for finding predecessors in Yao's cell probe model** (1988)
**Authors:** M. Ajtai
**Model:** Cell-Probe (Static, Deterministic)
**Problem Studied:** Predecessor Search.
**Techniques:** Recursive Reduction on the Number of Probes (Novel Proof Strategy); Probabilistic Method
**Lower Bound:** `**Predecessor Search:** $\Omega(\log\log q)$ probes (where $q$ is the universe size).`
**Contribution:** Provides the **first super-constant lower bound** for the static **Predecessor Search** problem, proving the optimality of Willard's $O(\log\log q)$ algorithm.
- **Methodology:** The result is achieved via a novel proof technique based on **recursive reduction** on the number of probes, demonstrating an inherent information-theoretic bottleneck in representing the predecessors.
**Dependencies & Technique Lineage:**
- *Predecessor Search Upper Bound* (from **Willard (1983)**) — The lower bound is cited as matching the upper bound achieved by Willard's algorithm.
- *Cell-Probe Model* (from **Yao (1981)**) — The complexity is analyzed in the fundamental cell-probe model, independent of specific computations.

---

## **Tight Bounds for the Partial-Sums Problem** (None)
**Authors:** ** M. Pătraşcu, E. D. Demaine
**Model:** ** Cell-Probe (Dynamic)
**Problem Studied:** ** Dynamic Partial Sums Problem.
**Techniques:** Information Transfer (Chronogram refinement); Kolmogorov Complexity (Formal Argument); Tree Decomposition of Time (Framework)
**Lower Bound:** `**Dynamic Partial Sums:** $\Omega(1 + \log n / \log(b/\delta))$ expected time per operation.`
**Contribution:** Develops a general framework for proving cell-probe lower bounds on dynamic problems by rigorously applying **Kolmogorov Complexity** to measure the minimum **"information transfer"** required between different time intervals (epochs).
- **Methodology:** The work refines the Chronogram method by analyzing the total amount of information that must be communicated across partitions of the operation timeline, leading to tight bounds for the Partial Sums problem.

---

## **The bit probe complexity measure revisited** (None)
**Authors:** ** Peter Bro Miltersen
**Model:** ** Bit-Probe (Cell-Probe with $w=1$)
**Problem Studied:** ** General static data structure problems.
**Techniques:** Reduction from Communication Complexity; Rank Lower Bound on Communication Matrix
**Lower Bound:** `$C^b(f) \ge C_2(f) / (\lfloor\log b\rfloor + 1)$.`
**Contribution:** Formalizes a generic **reduction from two-way communication complexity lower bounds to bit-probe lower bounds**.
- **Result:** Provides a formal inequality showing that the bit-probe complexity $C^b(f)$ is lower bounded by the two-way communication complexity $C_2(f)$ scaled by the word size $b$.

---

## **Super-Logarithmic Lower Bounds for Dynamic Graph Problems** (None)
**Authors:** ** Kasper Green Larsen, Huacheng Yu
**Model:** ** Cell-Probe (Dynamic)
**Problem Studied:** ** Dynamic Reachability in directed acyclic graphs (DAGs) under edge insertions.
**Techniques:** Chronogram-based Reduction to Communication Game; Handling Biased Queries (New Technical Tool)
**Lower Bound:** `**Dynamic DAG Reachability (Edge Insertions):** $t_q = \Omega( (\log^{3/2} n) / (\log^2(t_u \cdot w)) )$.`
**Contribution:** Provides the **first super-logarithmic unconditional lower bound** ($\Omega(\log^{3/2} n)$) for a natural dynamic graph problem (**Dynamic DAG Reachability**).
- **Hardness Barrier:** Achieves a factor greater than the long-standing logarithmic barrier for dynamic problems with boolean outputs.
- **Methodology:** Adapts a chronogram-based framework to handle problems with **non-uniform (biased) query answers**, which was a major obstacle for graph reachability.

---

## **Randomization does not help searching predecessors** (None)
**Authors:** ** Mihai Pătraşcu, Mikkel Thorup
**Model:** ** Cell-Probe (Static, Randomized)
**Problem Studied:** ** Static Predecessor Search; 2D Range Queries.
**Techniques:** Randomized Cell-Probe Elimination (Extension of STOC '06); Information Theory / Encoding Argument
**Lower Bound:** `**Predecessor Search (Near-Linear Space, Randomized):** $\Omega(\log\log U)$ query time, matching the deterministic van Emde Boas upper bound.`
**Contribution:** Extends the deterministic "Cell-Probe Elimination" technique (from Pătraşcu and Thorup 2006) to work against **randomized query algorithms** with constant error probability.
- **Conclusion:** Proves that for the **Predecessor problem** with near-linear space, the randomized lower bound **matches the deterministic bound**. This confirms that randomization offers no asymptotic advantage in this specific, crucial setting.

---

## **Mihai Pătraşcu: obituary and open problems** (None)
**Authors:** ** Mikkel Thorup
**Model:** ** Cell-Probe
**Problem Studied:** ** Survey of Mihai Pătraşcu's core contributions (dynamic prefix sums; succinct data structures; 2D range counting; etc.) and open problems.
**Techniques:** Information Transfer; Multiphase Problem Framework; Novel Combinatorial Arguments
**Lower Bound:** `Reports the $\Omega(\log n)$ bound for dynamic prefix sums (achieved by Pătraşcu and Demaine, 2004).`
**Contribution:** This paper is a **survey and tribute** that contextualizes Pătraşcu's profound contributions to data structure lower bounds, including his breakthroughs that surpassed the classical $\Omega(\log n / \log \log n)$ barrier.
- **Key Focus:** Highlights Pătraşcu's work that achieved the tight $\Omega(\log n)$ bound for dynamic prefix sums (with Demaine) and the unproven **Multiphase Conjecture**, which remains a primary open problem.

---

## **Static data structure lower bounds imply rigidity** (None)
**Authors:** ** Zeev Dvir, Alexander Golovnev, Omri Weinstein
**Model:** ** Cell-Probe (Linear/Group Model), Circuit Complexity
**Problem Studied:** ** Connection between static data structure lower bounds and matrix rigidity.
**Techniques:** Reduction using Locally Decodable Codes (LDCs); Geometric Interpretation (Inner/Outer Dimensions) (Context)
**Lower Bound:** `**Conditional:** A query time $t \ge \omega(\log^2 n)$ for linear data structures against near-linear space implies semi-explicit rigid matrix constructions with improved parameters.`
**Contribution:** Establishes a rigorous **connection** showing that sufficiently strong lower bounds ($\omega(\log^2 n)$) for static linear data structures in the cell-probe model **imply new, semi-explicit bounds on matrix rigidity**.
- **Impact:** This provides a new avenue of attack against the difficult problem of constructing rigid matrices, which is a major long-standing open question in complexity theory related to proving circuit lower bounds.

---

## **Tight cell probe bounds for succinct Boolean matrix-vector multiplication** (None)
**Authors:** ** Diptarka Chakraborty, Lior Kamma, Kasper Green Larsen
**Model:** ** Cell-Probe (Static, Succinct)
**Problem Studied:** ** Succinct Boolean Matrix-Vector Multiplication (BMV).
**Techniques:** Information Transfer (Encoding Argument Refinement); Succinct Data Structure Lower Bound Framework
**Lower Bound:** `**Succinct BMV:** $t \cdot r = \Omega(n^3)$ for redundancy $r$ between $n$ and $n^2/4$.
**Dense Matrix BMV:** $t = \Omega(n^2)$ for redundancy $r \le n$.`
**Contribution:** Essentially settles the **cell-probe complexity of succinct Boolean Matrix-Vector Multiplication** by presenting a new algorithm and a matching lower bound.
- **Upper Bound:** Achieves $O(n^{3/2})$ query time using $O(n^{3/2})$ bits of auxiliary space, an improvement over prior work.
- **Lower Bound:** Achieves a near-tight lower bound of $\Omega(n^3)$ on the time-redundancy product ($t \cdot r$), significantly strengthening the standard $\Omega(n)$ bound for succinct problems.
- **Methodology:** The proof develops a novel **encoding argument** that strengthens the standard Information Transfer framework specifically for succinct Boolean problems, achieving a polynomial lower bound magnitude for this complexity measure.

---

## **Local decodability of the Burrows-Wheeler transform** (None)
**Authors:** ** Sandip Sinha, Omri Weinstein
**Model:** ** Word-RAM, Cell-Probe
**Problem Studied:** ** Succinct local decoding of BWT-compressed text and compressed pattern matching.
**Techniques:** Reduction from Lopsided Set Disjointness (LSD); Three-Way Trade-off Analysis
**Lower Bound:** `$S \ge n^{1+\Omega(1/(t \cdot \alpha))}$ (where $\alpha$ is the stretch factor).`
**Contribution:** Provides a new cell-probe lower bound for **Approximate Distance Oracles (ADO)** that holds for **sparse graphs** (polylog($n$)-degree), an improvement over prior bounds that only applied to dense graphs.
- **Result:** Establishes a **three-way trade-off** between space ($S$), stretch ($\alpha$), and query time ($t$), showing $S \approx n^{1+\Omega(1/(t \cdot \alpha))}$.
- **Methodology:** The lower bound is achieved by reduction from the canonical hard problem, **Lopsided Set Disjointness (LSD)**, directly leveraging the Pătraşcu unification framework.

---

## **A lower bound on the complexity of approximate nearest-neighbor searching on the hamming cube** (1999)
**Authors:** Amit Chakrabarti, Bernard Chazelle, Benjamin Gum, Alexey Lvov
**Model:** Cell-Probe (Static, Deterministic)
**Problem Studied:** Approximate Nearest-Neighbor (ANN) Searching on the Hamming Cube.
**Techniques:** Reduction to Asymmetric Communication Complexity; Round Elimination Lemma
**Lower Bound:** `**ANN on Hamming Cube (Deterministic):** $\Omega(\log\log d / \log\log\log d)$ worst-case query time.`
**Contribution:** Establishes an $\Omega(\log\log d / \log\log\log d)$ lower bound on the worst-case query time for the deterministic Approximate Nearest-Neighbor (ANN) problem in the cell probe model.
- **Hardness Proof Strategy:** The proof relies on a sophisticated adversarial strategy in a communication game context that forces the number of communication rounds (which corresponds to cell probes) to be large. This established a major logarithmic complexity barrier for this problem.
**Dependencies & Technique Lineage:**
- *Reduction to Asymmetric Communication Complexity* (from **Miltersen et al.**) — The complexity model for the adversarial argument is rooted in the asymmetric communication framework.
- *Round Elimination* (from **Miltersen et al.**) — The adversarial strategy is essentially a constructive application of the round elimination principle to force many query rounds.

---

## **A Cell Probe Lower Bound for the Predecessor Search Problem in PRAM** (2025)
**Authors:** Peyman Afshani, Nodari Sitchinava
**Model:** CRCW PRAM (Concurrent-Read, Concurrent-Write Parallel RAM) / Cell-Probe
**Problem Studied:** Static Predecessor Search on $l$-bit integers in a parallel computation model.
**Techniques:** Probe Elimination (Parallel Adaptation); Information Theory (Conditional Entropy Argument)
**Lower Bound:** `**CRCW PRAM Predecessor Search:** $\Omega(\log_K \log n)$ worst-case time under near-linear space.`
**Contribution:** Presents the **first non-trivial lower bound** for the static **Predecessor Search** problem in any **PRAM model with concurrent read capabilities**.
- **Methodology:** The proof adapts the deterministic **Probe Elimination technique** (from Pătraşcu and Thorup) to the parallel CRCW PRAM setting to account for multiple entangled memory accesses in the same time step.
- **Result:** Demonstrates a fundamental limit on the achievable speedup using $K$ processors, showing that query time still requires $\Omega(\log_K \log n)$ worst-case time under near-linear space.
**Dependencies & Technique Lineage:**
- *Probe Elimination / Time-Space Trade-offs for Predecessor Search* (from **Pătraşcu and Thorup (2006)**) — Provides the core sequential lower bound framework that this paper extends to the parallel domain.
- *PRAM Upper Bounds* (from **Implied by prior PRAM work**) — The result is contrasted with existing PRAM upper bounds (like $O(\log_K n)$ for CREW PRAM) to show the necessity of the time cost.

---

## **Cell-probe lower bounds from online communication complexity** (2018)
**Authors:** Josh Alman, Joshua R. Wang, Huacheng Yu
**Model:** Cell-Probe (Dynamic) / Online Communication Complexity (New Model)
**Problem Studied:** Dynamic Connectivity in Forests; Group Range Problem; Online Set Intersection.
**Techniques:** Online Communication Complexity (New Model); Reduction from Online Communication to Dynamic Data Structures
**Lower Bound:** `**Dynamic Connectivity in Forests / Group Range Problem:** $\Omega(\log n)$ amortized time per operation.`
**Contribution:** Introduces **Online Communication Complexity**, a new model with a more natural correspondence to dynamic data structures than classic models.
- **Model Link:** The model presents input piecewise (like updates), preventing the "batching trick" that weakens lower bounds in traditional communication models.
- **Result:** Proves a **tight $\Omega(\log n)$ cell-probe lower bound** for fully dynamic, amortized algorithms for **Dynamic Connectivity in Forests** and the **Group Range Problem**. This confirms that spending $o(\log n)$ time per operation results in an exponentially small probability of correctness.
**Dependencies & Technique Lineage:**
- *Dynamic Cell-Probe Lower Bounds (General)* (from **Fredman and Saks**) — The work is contrasted with prior bounds (like the $\Omega(\log n)$ bounds) to show the utility of the new model for proving tight bounds.

---

## **Dynamic Parameterized Problems and Algorithms** (2020)
**Authors:** Josh Alman, Matthias Mnich, Virginia Vassilevska Williams
**Model:** Word-RAM / Cell-Probe (Lower Bounds); Fixed-Parameter Tractability (FPT)
**Problem Studied:** Dynamic versions of NP-hard parameterized problems; including k-PATH; DIRECTED FEEDBACK VERTEX SET (FVS); and VERTEX COVER.
**Techniques:** Conditional Lower Bounds (LRO/RO Hypotheses); Dynamic Kernelization (Upper Bound); Unconditional Lower Bound (Separation)
**Lower Bound:** `**Union-Find (Worst-Case):** $\Theta(\log n / \log \log n)$ per operation.
**Union-Find (Amortized):** $\Theta(\alpha(n))$ per operation.`
**Contribution:** Initiates the study of **Dynamic Parameterized Complexity**.
- **Hardness:** Provides the **first conditional lower bounds** for dynamic parameterized problems, showing that **Directed k-PATH** and **Directed FVS** are likely _not_ in FPD (Fixed-Parameter Dynamic) by reducing them from conjectured-hard problems like **Layered Reachability Oracles (LRO)**.
- **Unconditional Result:** Gives an **unconditional proof** in the cell-probe model that **Directed FVS** cannot be solved with an update time that is purely a function of the parameter $k$.
**Dependencies & Technique Lineage:**
- *Conditional Lower Bounds Framework* (from **Abboud and V.V. Williams**) — The entire conditional hardness framework is built on the conjectured difficulty of Reachability Oracles.

---

## **Coarse-Grained Complexity for Dynamic Algorithms** (None)
**Authors:** ** Sayan Bhattacharya, Danupon Nanongkai, Thatchaphol Saranurak
**Model:** ** Word RAM / Cell-Probe (Coarse-Grained Reductions)
**Problem Studied:** ** Dynamic Orthogonal Vector (OV); $k$-Edge Connectivity; Approximate Mincut; Subgraph Connectivity.
**Techniques:** Semi-Direct Sum Theorem (New Framework); Information Complexity (Lower Bound Tool); Reduction to Asymmetric Communication Complexity
**Lower Bound:** `**ANN in $l_{\infty}$ (Randomized):** Proves the optimality of the existing space/approximation trade-off for decision trees and constant-probe cell-probe data structures, demonstrating that randomization provides no asymptotic speedup.`
**Contribution:** Introduces the **Semi-Direct Sum Theorem** as a new formal framework for proving randomized asymmetric communication lower bounds, particularly for functions structured as a disjunction (OR) over independent instances.
- **Simplification:** Shows that to prove a strong lower bound for the combined problem, it suffices to prove a lower bound for a single component.
- **Application:** Proves an information lower bound on the $l_{\infty}$ ANN problem, confirming that the randomized complexity matches the best known deterministic result, thus proving **randomization does not help** in this setting.

---

## **An Optimal Randomized Cell Probe Lower Bound for Approximate Nearest Neighbor Searching** (None)
**Authors:** ** Amit Chakrabarti, Oded Regev
**Model:** ** Cell-Probe (Static, Randomized, Two-Sided Error)
**Problem Studied:** ** Approximate Nearest Neighbor (ANN) Search on the Hamming Cube.
**Techniques:** Round Elimination Lemma (Information-Theoretic Adaptation); Reduction from Cell-Probe to Asymmetric Communication Complexity; Adversary Argument / Communication Game
**Lower Bound:** `**ANN on Hamming Cube (Randomized):** $\Omega(\log\log d / \log\log\log d)$ worst-case query time for polynomial space data structures (where $d$ is the dimension).`
**Contribution:** Provides the **first optimal randomized cell-probe lower bound** for Approximate Nearest Neighbor (ANN) search on the Hamming cube, closing a major open problem by matching known upper bounds.
- **Methodology:** The proof employs a powerful adaptation of the **Round Elimination Lemma** using information theory to effectively analyze randomized, multi-round communication protocols. This established a robust separation between the approximate and exact versions of the problem.

---

## **Lower Bounds for Online Integer Multiplication and Convolution in the Cell-Probe Model** (None)
**Authors:** ** Raphaël Clifford, Markus Jalsenius
**Model:** ** Cell-Probe (Online/Streaming)
**Problem Studied:** ** Online Integer Multiplication; Online Convolution.
**Techniques:** Information Transfer Method; Probabilistic Method / Hard Input Distribution
**Lower Bound:** `**Online Integer Multiplication/Convolution:** Specific time-space trade-offs were established (quantitative bounds depend on parameters $n$, $w$, and $m$).`
**Contribution:** Provides lower bounds for the time complexity of the **Online Integer Multiplication** and **Online Convolution** problems in the cell-probe model, independent of the word size $w$.
- **Relevance:** This is one of the earliest results addressing the time complexity of streaming algorithms in a purely combinatorial model, showing that basic linear algebra and signal processing functions remain hard even when computation is free.

---

## **Tight Cell-Probe Bounds for Online Hamming Distance Computation** (None)
**Authors:** ** Raphaël Clifford, Markus Jalsenius, Benjamin Sach
**Model:** ** Cell-Probe (Online/Streaming)
**Problem Studied:** ** Online Hamming Distance Computation.
**Techniques:** Lop-Sided Information Transfer (New Adaptation); Asymmetric Input Distribution / Encoding Scheme
**Lower Bound:** `**Online Edit Distance / LCS ($w=1$):** $\Omega(\log^2 n / \log\log n)$ per output.`
**Contribution:** Provides the first non-trivial cell-probe lower bounds for fundamental dynamic string problems like **Online Edit Distance** and **LCS** for small alphabets (bit streams).
- **Methodology:** Achieves the result by using a **new encoding scheme** and adapting the Information Transfer technique into a **"lop-sided" variant**, necessary to handle the specific constraints of streaming computation and constant-sized alphabets.
- **Separation:** The paper contrasts its lower bound with an upper bound, highlighting an exponential gap between cell-probe and RAM complexities for online edit distance.

---

## **A little advice can be very helpful** (None)
**Authors:** ** Arkadev Chattopadhyay, Jeff Edmonds, Faith Ellen, Toniann Pitassi
**Model:** ** Communication Complexity (AB Model with Advice)
**Problem Studied:** ** Pătraşcu’s communication model for dynamic data structure lower bounds.
**Techniques:** Formal Analysis of Asymmetric Communication with Advice; Min-Max Principle / Direct Product Theorems (Underlying Theory)
**Lower Bound:** `**Communication Complexity (Refutation):** Shows deterministic protocols can be exponentially smaller than randomized protocols with a small amount of advice.`
**Contribution:** Provides a formal analysis of Pătraşcu's AB communication model (where one player gets private advice) and shows that **advice can cause exponential complexity reductions** for certain problems. This result formally **refutes Pătraşcu's conjecture** that hard problems remain hard in this model.
- **Separation:** Demonstrates that the randomized and deterministic complexities of problems in the AB model differ by no more than a logarithmic factor.

---

## **The cell probe complexity of dynamic data structures** (None)
**Authors:** ** M. Fredman, M. Saks
**Model:** ** Cell-Probe (Dynamic)
**Problem Studied:** ** Dynamic List Representation; Subset Rank; Partial Sums; Set Union.
**Techniques:** Chronogram Method (Time Stamps); Adversary Argument; Amortization Argument
**Lower Bound:** `**List Representation / Subset Rank:** $\Omega(\log n / \log\log n)$ amortized time per operation.
**Set Union (Union-Find, $b=\log n$):** $\Omega(m\alpha(m, n))$ total time for $m$ finds and $n-1$ unions.`
**Contribution:** A **seminal paper** that formally introduced the **Cell-Probe Model** as a general, unrestrictive complexity model for proving lower bounds on dynamic data structures.
- **The Technique:** Introduced the highly influential **Chronogram Method** (or time-stamp argument), which tracks the last modification time of memory cells to prove amortized and worst-case lower bounds.
- **Result:** Established the long-standing initial lower bounds of $\Omega(\log n / \log\log n)$ for core dynamic problems like List Representation and Subset Rank. It also affirmed Tarjan's $\Omega(m\alpha(m, n))$ conjecture for Set Union in the cell-probe model.

---

## **Cell Probe Lower Bounds For Succinct Data Structures** (None)
**Authors:** ** Alexander Golynski
**Model:** ** Cell-Probe (Static, Deterministic, Succinct)
**Problem Studied:** ** Succinct data structures for Substring Search; Permutation representation ($\pi(i)$ and $\pi^{-1}(i)$); and Binary Matrix representation.
**Techniques:** Information Theory (Encoding Argument); Cell Elimination (Iterative Refinement)
**Lower Bound:** `**Substring Search:** First non-trivial lower bound established.
**Permutation Representation:** Lower bound established matching the lower-order term complexity.`
**Contribution:** Develops a **new general technique** for proving lower bounds specifically tailored for **succinct data structures** ($r \ll n$) that aims to match the *lower order terms* of the space-time trade-off.
- **Methodology:** The proof uses an iterative encoding/information argument called **Cell Elimination**. It argues that if the query time is low, the ability to "eliminate" required memory access must lead to a contradiction with the minimal space requirement.
- **Result:** Provides the **first lower bound** for the problem of **substring search and retrieval**. It also achieves matching lower bounds for the lower-order term complexity of reciprocal operations like permutation inversion.

---

## **Cell probe lower bounds and approximations for range mode** (None)
**Authors:** ** M. Greve, A. G. Jørgensen, K. D. Larsen, J. Truelsen
**Model:** ** Cell-Probe (Static)
**Problem Studied:** ** Range Mode; Range $k$-Frequency; Approximate Range Mode.
**Techniques:** Reduction from 2D Rectangle Stabbing; Reduction from 4-Sided 3D Orthogonal Range Emptiness
**Lower Bound:** `**Range $k$-Frequency / Range Mode:** Lower bounds established via reduction to geometric hardness.`
**Contribution:** Presents the **first known lower bounds** for the **Range Mode** data structure problem and the **Range $k$-Frequency** problem.
- **Hardness:** The lower bounds are established through a chain of **reductions** from known hard geometric problems (2D Rectangle Stabbing and 4-Sided 3D Orthogonal Range Emptiness), transferring the established complexity barrier of orthogonal range queries to the Range Mode problem.

---

## **Towards Tight Lower Bounds for Range Reporting on the RAM** (None)
**Authors:** ** Allan Grønlund, Kasper Green Larsen
**Model:** ** Word-RAM / Cell-Probe
**Problem Studied:** ** Orthogonal Range Reporting; Lower bounds for the intermediate **Ball-Inheritance Problem (BIP)**.
**Techniques:** Reduction from Range Reporting to Ball-Inheritance Problem (Context); Cell-Probe Lower Bounds; Information Theory (Encoding/Contradiction Argument)
**Lower Bound:** `**Ball-Inheritance Problem:** Achieves a tight lower bound on the space-time trade-off for a large range of parameters.`
**Contribution:** Provides **tight cell-probe lower bounds for the Ball-Inheritance Problem (BIP)**, a generic subproblem that encapsulated all prior algorithmic approaches for **Orthogonal Range Reporting**.
- **Impact:** By proving BIP itself is tight across a large parameter range, this result effectively **rules out** any further progress for Range Reporting algorithms that rely on the BIP reduction, necessitating new high-level algorithmic ideas.

---

## **Optimal Non-Adaptive Cell Probe Dictionaries and Hashing** (None)
**Authors:** ** Kasper Green Larsen, Rasmus Pagh, Giuseppe Persiano, Toniann Pitassi, Kevin Yeo, Or Zamir
**Model:** ** Cell-Probe (Static, Non-Adaptive)
**Problem Studied:** ** Static Dictionary Problem; Static Membership Problem.
**Techniques:** Hall's Marriage Theorem (Upper Bound Context); Reduction to Communication Complexity (Lower Bound); Cell Sampling (Incompressibility) (Implied)
**Lower Bound:** `**Static Non-Adaptive Dictionary:** $t=\Omega(\log(u/n)/\log(s/n))$ probes (tight).`
**Contribution:** Provides **provably optimal upper and lower bounds** for the **non-adaptive** data structure model solving the **Dictionary/Membership problem**.
- **Optimality:** The lower bound mathematically proves that their presented data structure (which generalizes a solution by Buhrman et al.) is optimal, establishing an inherent complexity gap between non-adaptive (multi-probe) and 1-round adaptive (constant-time) algorithms.

---

## **Higher Cell Probe Lower Bounds for Evaluating Polynomials (Thesis Overview)** (None)
**Authors:** ** Kasper Green Larsen
**Model:** ** Cell-Probe (Static and Dynamic); Group Model; Pointer Machine
**Problem Studied:** ** Polynomial Evaluation; Dynamic Range Counting; Range Searching (Halfspace; Orthogonal); Dynamic Group Model problems.
**Techniques:** Techniques from Local Pseudo-Random Generators (PRGs); Semirandom CSP Refutation
**Lower Bound:** `Quantitatively stronger lower bounds on the space-time product for static problems.`
**Contribution:** Achieves a **quadratic improvement** to the best known **static data structure lower bounds**, breaking a long-standing barrier set by Siegel (1989).
- **Hardness Link:** Establishes a tight correspondence between static data structure hardness and the cryptanalysis of **Local Pseudo-Random Generators (PRGs)**.
- **Result:** For explicit problems, proves a quadratically stronger lower bound.

---

## **Tight Cell-Probe Lower Bounds for Dynamic Succinct Dictionaries** (None)
**Authors:** ** Tianxiao Li, Jingxun Liang, Huacheng Yu, Renfei Zhou
**Model:** ** Cell-Probe (Dynamic, Succinct)
**Problem Studied:** ** Dynamic Succinct Dictionaries (key-only and key-value variants).
**Techniques:** Information Transfer Tree Argument (Space-Time Adaptation); Communication Game (Outer Game / Information-Theoretic Contradiction)
**Lower Bound:** `**Dynamic Succinct Dictionary:** Expected operational time $\Omega(k)$ for redundancy $R=O(n\log^{(k)}n)$.
**Dynamic Key-Value Dictionary (Update-Only):** Expected update time $\Omega(k)$ regardless of query time.`
**Contribution:** Proves a **matching cell-probe lower bound** for the time-space trade-off achieved by the state-of-the-art succinct dictionary (Bender et al.), showing it is **optimal**.
- **Methodology:** Introduces a **novel argument to the Information Transfer Tree framework** that explicitly links time complexity ($t$) to **space constraints (redundancy $R$)**.
- **Result:** Achieves the **first cell-probe lower bound on the trade-off between space and update time** for general data structures, demonstrating that update time is bounded even when query time is unconstrained.

---

## **A strong lower bound for approximate nearest neighbor searching** (None)
**Authors:** ** Ding Liu
**Model:** ** Cell-Probe (Static, Deterministic)
**Problem Studied:** ** Approximate Nearest Neighbor (ANN) Searching.
**Techniques:** Combinatorial Adversary Construction; Communication Complexity (Implicit)
**Lower Bound:** `**ANN (Deterministic, Polynomial Space):** $\Omega(d^{1-o(1)})$ query time.`
**Contribution:** Provides a significant improvement to the deterministic lower bound for Approximate Nearest Neighbor (ANN) searching against polynomial space data structures.
- **Result:** Achieves an $d^{1-o(1)}$ lower bound on the query time, an **exponential leap** from the prior polylogarithmic bounds, via a substantially simpler proof.

---

## **On data structures and asymmetric communication complexity** (None)
**Authors:** ** Peter Bro Miltersen, Noam Nisan, Shmuel Safra, Avi Wigderson
**Model:** ** Cell-Probe (Static) / Asymmetric Communication Complexity
**Problem Studied:** ** General Static Data Structure Problems.
**Techniques:** Reduction from Cell-Probe to Asymmetric Communication Complexity; Richness Lemma (Rectangle Method); Round Elimination Lemma
**Lower Bound:** `General trade-offs derived by relating the time-space product to the bounds on the size of monochromatic rectangles in the communication matrix.`
**Contribution:** A **seminal paper** that **established the modern formal framework** for proving lower bounds on static data structures.
- **Model Link:** Explicitly links a cell-probing scheme to an **asymmetric communication protocol**.
- **Techniques:** Introduced the highly influential **Richness Lemma** and the **Round Elimination Lemma** for analyzing communication matrices, which are foundational tools for all subsequent static cell-probe lower bounds.

---

## **A Geometric Approach to Lower Bounds for Approximate Near-Neighbor Search and Partial Match** (None)
**Authors:** ** Rina Panigrahy, Kunal Talwar, Udi Wieder
**Model:** ** Cell-Probe (Static, Randomized)
**Problem Studied:** ** Approximate Near-Neighbor (ANN) Search on the Boolean Hypercube; Partial Match Problem.
**Techniques:** Geometric Argument (Isoperimetric Inequalities); Cell Sampling / Incompressibility (Novel Application); Reduction to Asymmetric Communication Complexity (Context)
**Lower Bound:** `**ANN (Near-Linear Space):** $\Omega(\log n / \log\log n)$ query time for constant approximation.
**Partial Match:** Space $S \ge n^{1 + \Omega(1/t)}$ for $t$ probes.`
**Contribution:** Introduces a powerful **geometric approach** to prove static data structure lower bounds, relying on properties of the underlying metric space.
- Technique: Formalizes an argument using **Isoperimetric Inequalities** (Metric Expansion) combined with a novel application of the **Cell Sampling** paradigm.
- **Result:** Provides the **first super-logarithmic unconditional lower bound** ($\Omega(\log n / \log\log n)$) for ANN searching against general data structures (for near-linear space), significantly improving prior communication complexity bounds.

---

## **Lower Bounds for Encrypted Multi-Maps and Searchable Encryption in the Leakage Cell Probe Model** (None)
**Authors:** ** Sarvar Patel, Giuseppe Persiano, Kevin Yeo
**Model:** ** Leakage Cell-Probe Model (Cryptographic)
**Problem Studied:** ** Encrypted Multi-Maps (EMMs); Searchable Encryption.
**Techniques:** Information Transfer (Adapted for Leakage); Adversary Argument (Leveraging Leakage for Indistinguishability)
**Lower Bound:** `**EMM/Searchable Encryption (Trade-offs):** Lower bounds established on the relationship between leakage, query time, and space.`
**Contribution:** Provides the first lower bounds for **Encrypted Multi-Maps (EMMs)** and **Searchable Encryption** in a model designed to capture information leakage.
- **Model:** The **Leakage Cell-Probe Model** explicitly charges costs based on the information revealed by the memory access pattern, going beyond standard time/space metrics.
- **Result:** Establishes necessary trade-offs between leakage, query time, and space for these cryptographic primitives.

---

## **Logarithmic Lower Bounds in the Cell-Probe Model** (None)
**Authors:** ** Mihai Pătraşcu, Erik D. Demaine
**Model:** ** Cell-Probe (Static and Dynamic)
**Problem Studied:** ** Unification of lower bounds via Lopsided Set Disjointness (LSD); examples include Dynamic Connectivity; 4D Range Reporting; Partial Match; Reachability Oracles.
**Techniques:** Reduction from Lopsided Set Disjointness (LSD) (Unification Primitive); Information Transfer / Epoch-based argument (Context)
**Lower Bound:** `**Dynamic Connectivity (Amortized):** $\Omega(\log n)$ per operation.
**4D Range Reporting (Near-Linear Space):** $\Omega(\log n / \log\log n)$ query time.
**Partial Match:** Tight space lower bound for constant query time.`
**Contribution:** A landmark paper showing that a large fraction of known static and dynamic cell-probe lower bounds **can be derived by reduction from a single communication complexity problem: Lopsided Set Disjointness (LSD)**.
- **Impact:** This unified existing results, greatly simplifying proofs and yielding **new lower bounds** for previously unaddressed problems like **Reachability Oracles** and **4D Range Reporting**.
- **Optimality:** Achieved a rigorous $\Omega(\log n)$ bound for Dynamic Connectivity, breaking the $\Omega(\log n / \log\log n)$ barrier established by the Chronogram method.

---

## **Time-space trade-offs for predecessor search** (None)
**Authors:** ** Mihai Pătraşcu, Mikkel Thorup
**Model:** ** Cell-Probe (Static, Deterministic)
**Problem Studied:** ** Static Predecessor Search.
**Techniques:** Many Probes per Epoch (Chronogram refinement); Reduction to Communication Games
**Lower Bound:** `**Dynamic (Group Model):** $\Omega((\log n \log\log n)^2)$ time per operation.
**Static (Cell-Probe, Near-Linear Space):** $\Omega(\log n / \log\log n)$ time per query.`
**Contribution:** Achieves **almost optimal bounds** for 2D orthogonal range counting in the Group Model and Cell-Probe Model, substantially improving previous bounds.
- **Dynamic Breakthrough:** The $\Omega((\log n \log\log n)^2)$ bound broke the long-standing dynamic barrier in the Group Model. This relied on forcing the algorithm to probe **many cells within a single time epoch**.
- **Static Breakthrough:** Achieved $\Omega(\log n / \log\log n)$ in the general cell-probe model for near-linear space, matching known upper bounds.

---

## **Limits of Preprocessing for Single-Server PIR** (None)
**Authors:** ** Giuseppe Persiano, Kevin Yeo
**Model:** ** Cell-Probe (Static, Cryptographic)
**Problem Studied:** ** Single-Server Private Information Retrieval (PIR) with Preprocessing.
**Techniques:** Cell Sampling / Incompressibility (Cryptographic Adaptation); Information Theory / Entropy Argument
**Lower Bound:** `**Computational PIR with Preprocessing:** $t \cdot r = \Omega(n \log n)$ when redundancy $r = \Omega(\log n)$.
**Information-Theoretic PIR with Preprocessing:** $t + r = \Omega(n)$.`
**Contribution:** Proves a significantly stronger lower bound for **Single-Server PIR with Preprocessing** than prior work, achieving a computational lower bound of $tr = \Omega(n \log n)$.
- **Methodology:** The core technical advance is a **novel fusion of the Cell Sampling/Incompressibility technique with cryptographic privacy guarantees**. This is used to construct a powerful polynomial-time adversary that can violate privacy unless the time-space trade-off is sufficiently high, leading to a contradiction via an impossible encoding argument.

---

## **A Lower Bound for Succinct Rank Queries** (None)
**Authors:** ** Mihai Pătraşcu
**Model:** ** Cell-Probe (Static, Succinct)
**Problem Studied:** ** Succinct Rank Queries.
**Techniques:** Information Theory / Encoding Argument (Succinct Regime); Time-Redundancy Trade-off Analysis
**Lower Bound:** `Shows an exponential dependence between query time and redundancy (details match bounds in Pătraşcu and Viola 2010).`
**Contribution:** Proves a lower bound for **succinct rank queries** that shows the resulting redundancy/query trade-off is **essentially optimal**.
- **Result:** This work provided a **qualitative improvement** to previous bounds by showing an exponential dependence between query time and redundancy. This type of lower bound is crucial for verifying the optimality of space-efficient data structures.

---

## **Similarity search and locality sensitive hashing using ternary content addressable memories** (None)
**Authors:** ** Rajendra Shinde, Ashish Goel, Pankaj Gupta, Debojyoti Dutta
**Model:** ** Ternary Content Addressable Memory (TCAM)
**Problem Studied:** ** Approximate Nearest Neighbor Search (ANN) in Euclidean space.
**Techniques:** Ternary Locality Sensitive Hashing (TLSH) (Algorithmic Construction); Algorithmic Use of TCAM Hardware (Upper Bound); Cell-Probe Lower Bounds (Contextual Benchmarking)
**Lower Bound:** `**ANN (Contextual):** Cited that existing cell-probe lower bounds prevent achieving $O(1)$ query time with near-linear space in a general model.`
**Contribution:** Presents a new algorithmic approach, **Ternary Locality Sensitive Hashing (TLSH)**, that solves the Approximate Nearest Neighbor Search (ANN) problem in Euclidean space with **$O(1)$ query time and near-linear space**.
- **Hardware Leverage:** This result works around the best known cell-probe lower bounds by utilizing specialized hardware: the **Ternary Content Addressable Memory (TCAM)**.

---

## **A lower bound for the dictionary problem under a hashing model** (None)
**Authors:** ** R. Sundar
**Model:** ** Multilevel Hashing Model (based on Cell-Probe)
**Problem Studied:** ** Dictionary Problem.
**Techniques:** Multilevel Hashing Model Analysis (New Model); Amortized Lower Bound Argument
**Lower Bound:** `$\Omega(\log n)$ amortized time per operation.`
**Contribution:** Provides a non-trivial **lower bound for the Dictionary Problem** under a **Multilevel Hashing Model** designed to be more realistic than prior models.
- **Significance:** The paper proves that dictionary operations require $\Omega(\log n)$ amortized time in this specific model. This was the first non-trivial lower bound for the Dictionary problem in a general model that accounts for limited word size and realistically measures the cost of updates.
- **Separation:** The result also separates the deterministic and randomized complexities of the problem within this model.

---

## **New Sampling Lower Bounds via the Separator** (None)
**Authors:** ** Emanuele Viola
**Model:** ** Cell-Probe / Decision Forest
**Problem Studied:** ** Sampling complexity of Rank and Predecessor distributions.
**Techniques:** Cell-Probe Sampling Separator (The Separator) (New Framework); Comet Combinatorial Structure; Reduction from Sampling to Data Structure Lower Bounds
**Lower Bound:** `Used to confirm the established lower bound for Rank.`
**Contribution:** Introduces the **Cell-Probe Sampling Separator**, a new technique used to obtain new separations within complexity classes (like $\text{AC}^0$) and a hierarchy theorem for sampling complexity.
- **Unification:** The Separator tool is used to give a new proof for the Pătraşcu-Viola data-structure lower bound for Rank, effectively **unifying sampling and data-structure lower bounds**.

---

## **Certificates in Data Structures** (None)
**Authors:** ** Yaoyu Wang, Yitong Yin
**Model:** ** Cell-Probe (Static, Deterministic/Nondeterministic)
**Problem Studied:** ** Approximate Near Neighbor (ANN); Partial Match; Reachability; Range Counting.
**Techniques:** Richness Method (for Certificates); Direct-Sum Richness Lemma (for Certificates)
**Lower Bound:** `$\Omega(d)$ for ANN when space is strictly linear.`
**Contribution:** Introduces the notion of **certificates** (nondeterministic cell probes).
- **Technique Amplification:** The core innovation is proving that the classic **Richness Lemma** and the **Direct-Sum Richness Lemma** hold for this stronger, nondeterministic model, and yield **better parameters**.
- **Result:** Used to achieve the highest known cell-probe lower bounds for several problems, including a groundbreaking $\Omega(d)$ bound for ANN in the strictly linear space regime.

---

## **On the Cell Probe Complexity of Dynamic Membership** (None)
**Authors:** ** Ke Yi, Qin Zhang
**Model:** ** Cell-Probe (Dynamic, with Cache/Large Word Size)
**Problem Studied:** ** Dynamic Membership Problem.
**Techniques:** Yao's Minimax Principle (Randomized to Deterministic Conversion); Information Theory (Entropy Argument); Cache Model Analysis
**Lower Bound:** `$\Omega(1)$ expected amortized update cost, provided expected query cost is $1+\delta$.`
**Contribution:** Shows that even if a dynamic data structure has a constant-size **cache** and large word size ($w$), the **expected amortized update cost** for the Dynamic Membership Problem must remain $\Omega(1)$, provided the query time is fast.
- **Separation:** This proves that Membership is inherently hard and does not benefit from hardware features like large block writes/cache access, separating it from other dynamic problems.

---

## **Cell-Probe Proofs** (None)
**Authors:** ** Yitong Yin
**Model:** ** Cell-Probe
**Problem Studied:** ** Survey of data structure lower bound techniques.
**Techniques:** Richness Lemma (Stronger Version); Cell-Sampling; Isoperimetric Inequalities (Metric Expansion)
**Lower Bound:** `$\Omega(d/\log s)$ (matching prior worst-case bounds in specific regimes).`
**Contribution:** Proves a strong **average-case lower bound** for ANN search, matching the highest known *worst-case* bounds at the time.
- **Methodology:** Achieves this by developing a **stronger version of the Richness Lemma** using **Cell-Sampling**. This establishes a tighter connection between cell-probe complexity and the geometric properties of the metric space (Isoperimetric Inequalities/Metric Expansion).

---
