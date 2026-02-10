# Compilation of Major Proof Techniques (Canonicalized/Razborov-Rudich-Style Properties)

**(Note: These canonical techniques are codified to best capture and subsume the incremental/variant arguments in the literature. Each is referenced broadly across static and dynamic lower bounds.)**

- **Richness method:** Reduction of a problem's difficulty to the 'richness' (number of distinguishable queries/inputs); underpins the classical Razborov-Rudich property barrier.
- **Cell sampling**: Probabilistically selecting cells to argue that a small sample can reveal too much information, leading to contradictions (central to tight static and dynamic bounds).
- **Round elimination:** Recursive/iterative reduction in communication protocols to show information must be conveyed over several rounds (central to both static and dynamic settings).
- **Chronogram method:** Partitioning operations or updates into epochs and analyzing information transfer across epochs, especially for dynamic data structures.
- **Information transfer (encoding argument):** Quantifying lower bounds via information-theoretic analysis: how much information must be “transferred” (read or written) between updates and queries.
- **Reduction to communication complexity:** Canonical approach of modeling data structure problems as (often asymmetric) communication games, then leveraging lower bounds from communication complexity.
- **Sunflower Lemma & Extremal combinatorics:** Applying combinatorial principles to show certain sets/memory cells inevitably overlap in ways that violate efficiency, particularly in non-adaptive or succinct models.
- **Lopsided/LSD reductions:** Unified reductions from lopsided set disjointness or hard communication primitives, subsuming a large class of cell-probe lower bounds.
- **Direct sum/direct product/rectangle method:** Using structure/theorems from communication complexity and self-reducibility of problems to amplify or transfer hardness.
- **Metric/Robust Expansion (Geometric arguments):** Using graph or metric expansion properties (e.g., isoperimetric inequalities) to demonstrate inherent difficulty in query answering.
- **Encoding arguments (classic/shannon):** Arguments that any efficient scheme must encode too much information in too few bits/cells.
- **Simulation/lifting theorems:** Transferring decision-tree or communication complexity lower bounds to data structures via explicit simulation (e.g., parity decision-tree complexity, lifting arguments).
- **Reductions from Boolean matrix multiplication/multiphase problem:** For conditional lower bounds, reducing from problems believed to be hard (conjectures about matrix multiplication, etc.).
- **Coding-theoretic arguments:** (e.g., local codes, Reed-Solomon, tensor decompositions): reductions showing tight connection between data structures and the existence of codes with certain properties.
- **Weak simulation/peak-to-average lemmas:** Techniques combining simulation arguments with analytic inequalities (e.g., Chebyshev polynomials) to break prior output-information barriers.
- **Obliviousness/information leakage techniques:** For lower bounds in cryptographic or privacy-sensitive settings (e.g., ORAM), adapting information transfer or leakage-based arguments.
- **Amortization arguments:** Extending worst-case techniques to amortized settings with appropriate encoding tricks.
- **Branching program/tree/epoch-based variants:** Fine-grained partitioning of operation sequences or branching programs to exploit structure.
- **Dynamic kernelization/dynamic parameterized complexity frameworks:** For dynamic FPT problems, connecting kernelization to maintainability under updates.

*This list represents the canonical toolset for proving strong cell-probe lower bounds and essentially exhausts "major properties" in the Razborov-Rudich sense, as used (often together or in variants) to attack static and dynamic problems in the literature.*
