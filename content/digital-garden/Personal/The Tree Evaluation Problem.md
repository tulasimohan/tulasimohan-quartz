# Tree Evaluation Problem

*talk by  Ian Mertz at IAS Princeton.*

$$\newcommand{\NC}{\mathrm{NC}}
\newcommand{\TEP}{\mathrm{TEP}}$$

$$\NC^1 \subseteq L \subseteq NL \subseteq \NC^2 \subseteq P$$
L = Log space
$\NC^1$ : Boolean formulae $\log$ depth
$\NC^2$ :  $\log^2$ depth

### Tree Evaluation $\TEP_{k,d,h}$

significance of the parameters

- k : alphabet size
- d : fan-in
- h : height of the tree.

- Each of the leaves are going to be labelled by $[k]$.
- Each internal nodes is labelled by a function from $[k]^d \to [k]$.

- Input size
$d^h$ nodes in the tree
specification of each function: $k^d \log k$
Input size: $d^h \cdot k^d \log k$

- **Iterated multiplexer**: fan-in $\TEP_{k,d,h}$ with $k=2$.  

### Known bounds

- $\TEP_{k,d,h} \in \NC^2 \subseteq P$

- $\NC^1 \leq \TEP_{2,2, \log n}$

> [!IMPORTANT] **Conjecture** [KRW'95]
>$$\TEP_{2,d,h} \not\in \NC^1$$

Upper bounds for TEP

- Barrington's theorem

> [!NOTE] >
