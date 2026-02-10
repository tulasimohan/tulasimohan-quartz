 # Compilation — Codified Techniques (small set of canonical "properties" / techniques)

Below I compress the many named proof ingredients from your JSON into a compact taxonomy (each entry = a *property/technique* in the Razborov–Rudich sense). For each I give a one-line definition, the kinds of problems/settings where it typically appears, and a short example pointer to entries in `full_summary.json`.

1. **Richness / Rectangle method (communication / richness property)**
   - *Definition:* Hardness shown by proving the communication matrix contains no large monochromatic rectangle (richness/rectangle lower bounds).
   - *When used:* Static high-dimensional problems (ANN, partial match, NNS).
   - *Example pointers:* Panigrahy/Talwar/Wieder, Barkol–Rabani, richness-boosting works in file. :contentReference[oaicite:2]{index=2}

2. **Asymmetric / Round-elimination communication reductions**
   - *Definition:* Reduce data-structure query to an asymmetric communication game; apply round elimination or strengthened information-theoretic round lemmas.
   - *When used:* Predecessor, limited-adaptivity ANN, many static lower bounds.
   - *Example pointers:* Miltersen et al., Sen/Sen-style strengthened round elimination, Chakrabarti–Regev style reductions. :contentReference[oaicite:3]{index=3}

3. **Metric / Expansion / Cell-sampling (graph/metric expansion property)**
   - *Definition:* Reduce to expansion parameters of an associated graph/metric; use cell-sampling to show a small cell-set resolves many queries.
   - *When used:* ANN, nearest-neighbor, many geometric or metric problems (static and some dynamic).
   - *Example pointers:* Panigrahy–Talwar–Wieder; Larsen’s cell-sampling refinements. :contentReference[oaicite:4]{index=4}

4. **Chronogram / Information transfer (epoch-based information property)**
   - *Definition:* Partition updates into epochs; show queries must read many cells written in earlier epochs (information transfer / chronogram).
   - *When used:* Core technique for virtually all dynamic lower bounds (connectivity, partial sums, dynamic range counting).
   - *Example pointers:* Fredman–Saks, Pătraşcu–Demaine, Larsen dynamic lower bounds. :contentReference[oaicite:5]{index=5}

5. **Encoding / Information-theoretic contradiction**
   - *Definition:* Show that a too-fast data structure would allow encoding the input into fewer bits than its entropy (publishing/cell-publishing iterative encodings).
   - *When used:* Succinct data-structure lower bounds, partial sums, rank/select, succinct MV-multiplication.
   - *Example pointers:* Pătraşcu–Viola, Gál–Miltersen, Chakraborty–Kamma–Larsen. :contentReference[oaicite:6]{index=6}

6. **Cell-sampling + Chronogram hybrids (peak-to-average / epoch sampling property)**
   - *Definition:* Combine sampling a small set of cells with epoch/chronogram structure to amplify static sampling into dynamic lower bounds.
   - *When used:* Dynamic polynomial evaluation, dynamic range counting, oblivious dynamic ANN.
   - *Example pointers:* Larsen (2012), Larsen + Weinstein–Yu combinations. :contentReference[oaicite:7]{index=7}

7. **Simulation / Lifting theorems (gadget-simulation property)**
   - *Definition:* Lift lower bounds from decision-tree / query complexity to communication or data-structure setting via gadget composition / simulation theorems.
   - *When used:* VMV, OVC, problems where a small gadget yields stronger asymmetric results.
   - *Example pointers:* Chattopadhyay–Koucký–Loff–Mukhopadhyay (simulation beats richness). :contentReference[oaicite:8]{index=8}

8. **Coding-theory & algebraic reductions (local-code / rigidity property)**
   - *Definition:* Reduce hardness to existence/non-existence of local codes, LDCs, or rigid matrices; equivalence between linear data-structures and code/matrix properties.
   - *When used:* Linear / algebraic data-structure lower bounds, reductions to matrix rigidity.
   - *Example pointers:* Ramamoorthy–Rashtchian, Paturi–Pudlák inspirations, recent rigidity/LDC connections. :contentReference[oaicite:9]{index=9}

9. **Combinatorial / Extremal (sunflowers, separators, isoperimetry)**
   - *Definition:* Use combinatorial theorems (Sunflower Lemma, separators, directed isoperimetric inequalities) to force structural bottlenecks in access patterns.
   - *When used:* Non-adaptive data structures, sunflower-based non-adaptive lower bounds, isoperimetric approaches for ANN.
   - *Example pointers:* Ramamoorthy–Rao–Servedio (sunflower), Abdullah–Venkatasubramanian (directed isoperimetry). :contentReference[oaicite:10]{index=10}

10. **Round-based / multi-party / information-complexity gadgets**
    - *Definition:* Use refined multi-party or information-complexity tools (cut-and-paste, generalized lemmas) for semi-adaptive or restricted adaptivity models.
    - *When used:* Multiphase conjecture, 3-/4-party reductions, semi-adaptive models.
    - *Example pointers:* Ko–Weinstein (adaptive step), generalized Cut-and-Paste lemmas. :contentReference[oaicite:11]{index=11}

11. **Lop-sided / asymmetric info-transfer and streaming variants**
    - *Definition:* Asymmetric choices of time windows or lop-sided epochs to deal with small alphabets or streaming constraints (e.g., bit-stream problems).
    - *When used:* Bit-stream online problems (online L2 rearrangement), streaming edit distance, low-alphabet settings.
    - *Example pointers:* Clifford–Jalsenius–Sach (lop-sided information transfer). :contentReference[oaicite:12]{index=12}

12. **Cryptographic / derandomization-inspired hardness (PRGs, CSP refutation)**
    - *Definition:* Import cryptographic or refutation barriers (local PRGs, semirandom CSP refutation techniques) to push past sampling-based barriers — and to reason about "natural proofs" barriers in data-structure lower bounds.
    - *When used:* Newer attempts to break cell-sampling barriers for static lower bounds; places where natural-proof-like obstructions are relevant.
    - *Example pointers:* Korten–Pitassi–Impagliazzo (Local PRGs / Kikuchi method), Razborov–Rudich context. :contentReference[oaicite:13]{index=13}

---

## How I mapped incremental / compound methods into this compact set
- If a paper used *chronogram + cell-sampling + a peak-to-average encoding*, I coded that as **(6) Cell-sampling + Chronogram hybrids** because the property that matters (from a Razborov–Rudich viewpoint) is “there exists an epoch-structured sampling argument that yields many queries recoverable from few cells.”
- Communication-reduction families (asymmetric, round-elimination, multi-party) are grouped into the **(2)** and **(10)** buckets depending on whether the key ingredient is simple two-party round elimination (2) or richer multi-party / information-complexity machinery (10).
- Algebraic/coding ideas (rigidity, LDC, tensor/nonnneg. decomposition) are grouped under **(8)** even when implemented via encoding arguments — because they assert a structural algebraic property of the problem instance that the proof treats as the *hardness property*.

(These codings and the problem list were extracted from `full_summary.json`.) :contentReference[oaicite:14]{index=14}
