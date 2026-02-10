# Compilation — Distinct Problems (extracted from full_summary.json)

## Static / Non-adaptive problems
- Nearest-neighbor / Approximate nearest neighbor (ANN) (Hamming, L_∞, Bregman, etc.)
- Partial match
- Predecessor search (static predecessor)
- Range queries: range mode, range selection, range median, range counting
- Succinct rank / select / partial sums
- Dictionary / membership / exact lookup
- Boolean matrix-vector multiplication (succinct version)
- Polynomial evaluation (static)
- Inner-product / vector-matrix-vector / VMV problems
- Distance oracles (sparse graphs)
- Sampling / rank / predecessor (decision-forest style)
- Certificates / nondeterministic static probes (nondeterministic/static variants)
- NC0 range-avoidance / related static cryptographic-like problems

## Dynamic / Adaptive problems
- Dynamic connectivity (forest/graph)
- Incremental connectivity / union-find
- Dynamic integer sets (insert/delete/predecessor/successor/rank/select)
- Dynamic range counting (weighted orthogonal range counting)
- Dynamic nearest-neighbour searching
- Dynamic polynomial evaluation
- Dynamic online matrix-vector multiplication
- Dynamic bitvectors (adaptive dynamic bitvectors)
- Dynamic interval union / batch partial sum
- Fully dynamic cycle-equivalence, k-edge/k-vertex connectivity, planarity tests
- Dynamic parameterized (FPT-style) problems (dynamic Vertex Cover, k-Path, Directed FVS, etc.)
- Encrypted multi-maps / searchable symmetric encryption / ORAM (leakage/crypto-aware dynamic problems)
- Oblivious dynamic ANN (oblivious cell-probe variants)

## Streaming / Online / Bit-stream problems
- Online edit distance, Hamming distance, convolution, LCS
- Online L2-rearrangement distance in bit streams
- Online set intersection (online communication variants)

## Problems from coding / algebraic / linear settings
- Matrix rigidity / connections to data structures
- Locally decodable codes (LDC)-based reductions
- Succinct Boolean matrix-vector multiplication
- Polynomial evaluation (finite field)

## Fine-grained / conditional / hardness-reduction problems
- Problems reduced from 3SUM/Triangle/Boolean matrix multiplication (range mode, others)
- Multiphase problem / dynamic set-disjointness (multiphase conjecture)
- Problems used as gadgets in reductions (lopsided set-disjointness, LSD, set-disjointness variants)

---

(This list is the union of the “problem_studied” fields across entries in `full_summary.json`.) :contentReference[oaicite:1]{index=1}
