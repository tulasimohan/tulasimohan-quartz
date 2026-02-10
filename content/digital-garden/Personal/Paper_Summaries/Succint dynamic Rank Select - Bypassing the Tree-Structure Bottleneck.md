# Succint dynamic Rank Select - Bypassing the Tree-Structure Bottleneck

SODA review

- Treap 
- Tabulation weighted Treap 


Redundancy vs History independence


## Introduction 

- We are after a dynamic Data strucutre for ordered Dictionaries.  
- This is previously achieved using searh trees. But the problem with esarch tress is that they are history dependent. History dependence implies that there would be redundancy.
- In order to reduce the redundancy, this paper modifies an existing DS called Treap and introduces a new data structure called the compressed tabulation weighted treap. 
  A treap comes with a weight function h on the universe U. 
  Then it essentially builds a search tree based on the weights of the keys rathers than the order that comes with the keys.
- This somehow makes the treap strongly history independence.
- Treap itself is strongly history independent. 


**Observation** : A Treap has the properties of both a search Tree and a Heap. 
It looks like a BST according the ordering on the keys and it looks like a heap according to the weight function. 
These two properties together ensure that the strong history independence. 

- The choice of weight function is very clever. Especially chooising a pairwise independent hash fucntion.

- Our weight function borrows the idea of using part of the key to index into an array, but uses the rest of the key (along
with a pairwise-independent hash function f ) to determine which array. 

Tabulation hash fucntion. 

  
### Problem statement 

Dynamic Ordered Dictionary which supports insert, delete, rank , select that achieves 


### Results 
- optimal amortized expected time complexity of $O(1+ \log n/ \log \log U)$
- space consumption: $\log {U \choose n} + n/2^{(\log n/\log \log U)^{\Omega(1)}} + poly \log U$ bits 
- resolves and open question by Pibiri and Venturini
	- is o(n) redundancy possible 
	- first dynamic DS to solve the tree structure bottle neck. 



- **Treap** [AS'89, MR'95] (Aragon, Siedel) , (Motwani, Raghavan)  
- Weighted tabulation Treap
- Compressed Tabulation Weighted Treap
- Tabulation hashing [PT'12]

### Weight function 

**Weight function**: $h : U \to [W]$ .
- Pivot = median weight, 
- Split to Left and Right
- Recursively construct the Treap using the same weight function. 

superchunk , subchunk

$\def\poly{\mathrm{poly}}\def\xmid{x_{\mathrm{mid}}} \def\xhigh{x_{\mathrm{high}}}\def\xlow{x_{\mathrm{low}}}$
**Tabulation Weighted Treap**: the weight function has some structure. The Universe U has order, seem a $\log U$ bit sting. 
- for $x \in U$, 
	$x = \xhigh W^4 + \xmid W + \xlow$ 

- Choose a $\poly(n)$ many arrays of size $W^4$, where each array $A$ looks like concatenation of $W^3$ permutations of $[W]$. 
- Choose a pair-wise independent hash function $f: [U/W^4] \to [\poly(W)]$.   
$$h(x) = A_{f(\xhigh)}[x_{\rm mid-low}]$$
##### Core properties of the weight function
- Ability to store lower order bits implicitly
- A small number of options for how small intervals behave. 
- Near unifromity of $x_{\rm high-mid}|h(x)$


> [!NOTE] **Lemma** Lemma 3.1
> when we construct a tabulation-weighted treap on a key set $S$, all of the keys in $S$ will have unique weights with high probability in $n_\max$.

## Section 4: Space Efficient encoding in the Information Model


Before analysing the encoding length of the data structure so that it supports the queries and the updates, section 4 studies just the infomation theoretically what is needed to store the data without even bothering about queries and updates. 
#### Information Model

- The data structure is represented using a sequence of $k$ random variables $X_1, \dots , X_k$. 
- Each $X_i$ is drawn from a distribution $D_i$ which depends on $X_1, \dots X_{i-1}$, $n$, $n_\max$ $U$. 
- Size of the data structure = $\sum_{i} \log ({1/D(X_i))}$ 
- Should also define a failure event $E$. 


Efficient encodability and Decodability of the Distribution. 
- Each distribution $D_i$ either comes from a small collection of small support ($\poly(n_\max)$) distributions or is uniform over some range. 

Large universe case: 
Recursive construction. 

small universes case: 
Dynamic hash table. 



## Section 5 

Virtual Memory : An abstraction of the physical memory where we can assume the words in the memory to be a contiguous block. 
The words of the virtual memory are translated to words in the Physical memory using adapters. 

Address translation sub-routines: 
- Adapter
- Entropy encoder

#### Adapter (two-way) 
[LLYZ'23] , [LLYZ'24]
T Li, J Liang, H Yu, R Zhou

- Use spill over representations to encode random variables describe in section 4. 
- technique for encoding such variables into spill over representations is first used by Patrascu [Pat'08] and later extended to the dynamic setting by [LLYZ'23] 
- his encoding process incurs almost no space overhead while supporting efficient access and modification operations.

#### Entropy Encoders

# Review

### Paper summary

This paper addresses a long-standing open problem in data structures: creating a dynamic, retrieval data structure. The problem, originally posed by Demaine et al. [DMPP'06], aimed to see if the space complexity of a data structure could be parameterized by the actual size of the key set, n, rather than a predefined upper bound, N. While previous work by Pibiri and Venturini [PV'19, PV'20] achieved optimal time bounds of O(1+logn/loglogU), they did so with a redundancy of O(n), which was a significant barrier.

This work provides an affirmative answer to this open question. The authors show that redundancy can be brought down to n/2(logn)Ω(1), thereby surpassing a crucial barrier known as the **Tree structure barrier**. This barrier exists because most time-optimal solutions rely on dynamic trees, which are history-dependent and introduce significant redundancy. The paper's core insight is to address this history dependence by using a Treap, a data structure that is provably **strongly history independent**.

The paper's main contribution is the design of a clever, pseudorandom weight function for the Treap, which allows it to be encoded succinctly. They provide matching lower bounds, confirming that their space bounds are necessary.

---

### Technical Contributions

The paper's technical approach is a masterful blend of several advanced concepts. The fundamental idea is to use a **Treap** as the core data structure. A Treap's structure is a combination of a binary search tree (based on key order) and a heap (based on random weights), which together ensure its strong history independence.

The primary technical innovation is the design of a **pseudorandom weight function** using **Pairwise independent hash functions** and ideas from **tabulation hashing** [PT'12]. This function allows the Treap to be both well-balanced and have a highly compressible encoding.

The overall solution is presented in two main steps:

1. **Space-Efficient Encoding (Section 4):** This section focuses on the information-theoretic space required to encode the Treap, irrespective of query or update times. Because a Treap is a recursive structure, its encoding consists of encoding a pivot, its rank, and the encodings of its left and right subtrees. A large portion of this section is dedicated to proving the efficiency of this encoding, leveraging the properties of the pseudorandom weight function.
    
2. **Dynamic Operations (Section 5):** This section builds on the encoding from Section 4 and shows how to support efficient queries and updates. The authors achieve this through a sophisticated system of bookkeeping, employing the following concepts:
    
    - **Virtual Memory (VM):** An abstraction that allows the memory words to be treated as a contiguous block, even if they are physically fragmented.
        
    - **Entropy Encoders:** Used to compress the encodings of the random variables (e.g., the pivot's rank) to near their information-theoretic limit.
        
    - **Adapters:** Objects that recursively combine the virtual memories of two child nodes into the VM of their parent node. These adapters translate addresses, acting as pointers that can be followed to perform operations.
        
    - **Spillover Representation [Pat'08]:** A method for handling variable-length encodings, which is crucial for efficiency.
        

By carefully integrating these components, the paper shows that the space-efficient encoding can be dynamically maintained to support all required operations in the optimal time bound.

---

#### Strengths

- The main novelty and genius of the paper lie in defining a clever weight function for the Treap using pairwise independent hash functions and ideas from tabulation hashing.
    
- The framework using the Virtual Memory model, Adapters, and Entropy Encoders is powerful and has the potential to inspire significant future work.
    
- The paper's overall approach of addressing history dependence  and the tree structure barrier demonstrates how to tackle these barriers potentially in other settings. 


#### Weaknesses

- The notation, especially in Sections 4 and 5, is slightly cumbersome. While this may be difficult to avoid given the technical nature of the subject, an effort to improve clarity would be beneficial.
     

---

#### Target Audience

The primary target audience for this papers is researchers in algorithms and data structures, particularly those focused on randomized algorithms, succint data structures and space-efficient computing. Given the use of pseudorandomness, it will also be of interest to those in other areas of theoretical computer science.

---

#### Typos and Grammatical Fixes

- Page 2: `supporing` insertions → `supporting` insertions
    
- Page 2: `satisifes` → `satisfies`
    
- Page 4: `that has modified in order to enable` → `that has been modified in order to enable` (missing "been").
    
- Page 34: `concatentation` → `concatenation`
    
- Page 35: `dynamic funsion tree` → `dynamic fusion tree`


### Summary

This paper introduces a new Dynamic Data Structure for implementing Ordered Dictionaries which supports insert, delete, rank , select on a set of n elements from a universe U.
Information theoretically, the space required is at least $\log \binom{U}{n}$. A solution that uses $\log \binom{U}{n} + R$ is said to have redundancy $R$.
Pibiri and Venturini [PV'19][PV'20] , [PV'20] have shown that there exists a solution that achieves that performs the insert, delete and rank operations in  $O(1+ \log n / \log \log U)$ with a redundancy of $R = O(n)$.

In fact it can be shown that $O(1 + \log n/\log \log U)$ time bound on the update and query operations is needed due a lower bound of [FS'89]. The glaring open question is to bring down the redundancy $R$ as much as possible keeping while still achieving the optimal time bound on the operations.

  

This work shows that the redundancy can be brought down to $n / 2^{(\log n)^{\Omega(1)} }$. In bringing down the redundancy below $O(n)$, the authors surpass a significant barrier called the Tree structure barrier.

  

Every known time-optimal solution relies on some sort of dynamic tree structure to store a large portion of the keys which in itself takes $\tilde\Omega(n)$ space. A more conceptual explanation for why any using such trees does not help bring down the redundancy much is because the previous search tree based approaches were all history dependent. That means, a lot of tree representations correspond to the same ordered dictionary (set of keys). This is addressed using a data structure called Treap. A Treap is a data structure [AS89] which comes equipped with a weight function for the keys. It looks like a Heap wrt the weights and it looks like a search tree wrt the order on the keys. This makes it strongly history independent.

  

Technical Contributions:

 The main technical contribution of the papers is to come up with a weight function for the Treap which enables the Treap to be efficeintly encoded while still being able to perform the insert, delete, rank, select operations. A pivot is a key which has the maximum weight among the keys of interest.  Based on the Pivot the remaining keys are split into left and right based on  those which are smaller than the pivot and those which are larger. We resursively construct the Traps for the  left and right to get the overall  Treap thsi way. 
 A random weight functions while it satisfies our requirements to make the Treap balanced, it is bad wrt the encoding length.

  

The main technical contribution of the paper is to come up with a very clever Pseudorandom weight function using Pairwise independent hash functions and tabulation hashing from [PT12]. This is the main technical contribution of the paper.

The rest of the paper shows that w.r.t this weight function, the Treaps constructed have smaller encoding length and the queries and updates can be performed efficiently.

  

Section 4 is dedicated to encoding the Treaps in a Space efficient manner in model called the Information model. This model focusses exclusively on the space required with bothering too much about the queries and the updates. This where the properties of pairwaise independent hash function and the tabulation hashing ideas come in handy.

Since the Treap is a recursive structure, its encoding consists of encoding the pivot, its rank the left subtree and the right subtree. A lot technical effort goes into showing that the pivot can be encoded efficiently and recusring over two subtrees to get the overall encoding.

  

In Section 5  they show that the encoding from section 4 can be done such that the insertions and deletion can be done in $\log ^3n$ time and the rank queries can be done in $\log ^2n$ time. To bring the insert, delete and rank operation to $O(1+\log n/\log \log U)$, they use a standard trick of partitioning the Universe into reversal small universes and applying using Compressed Weighted tabulation Treap data structure.

  

  

In order to implement the encoding like the one from section 4 in a manner such that insert, delete and rank operations can be done efficiently, they have to do some clever book keeping of the addresses where the encodings are stored in the memory. This is achieved using the concepts like Virtual memory, spillover representation [Pat'08], Adapters [LLYZ'23][LLYZ'24](objects which combine two virtual memories to give a new virtual memory) and Entropy encoders. A lot of effort in section 5 went into introducing these concepts , bounding the recursively defined encoding length similar to section 4 and using the adapters which tranlate the addresses in the VM child nodes to the addresses in the VM of their parent for each node in the Treap and giving a recursive encoding. 
These translations act like pointers which we can chase and perform the insert, delete and rank operation on the encoding.

  

Strengths:

The main novelty and the genius of the paper is in defining the weight function fro the Treap using the Pairwise independetn hash fucntions and ideas from Tabulation hashing.

  
The frame work using Virtual memory, Adapters and Entropy Encoders used in the paper seems very powerful and could inspire more futrure work along these lines.

  

Weakness:

The notation is slightly cumbersome expecially in section 4 and 5 and makes it . Although it is not clear how to avoid this. I would be nice to improve the notation.

  

Comments and suggestions 
- The paper uses U for the Universe and the size of the universe aswell.   

Typos:

Page 35 : dynamic funsion tree” → “dynamic fusion tree

Page 34 : concatentation” → “concatenation”

Page 2: supporing insertions” → “supporting insertions

Page 2: satisifes” → “satisfies

Page 4: that has modified in order to enable” → “that has been modified in order to enable” (missing “been”).

  


Target Audience: This paper is an essential read for researchers in algorithms and data structures, particularly those focused on randomized algorithms and space-efficient computing. Given the weight function is Pseudorandom it might be of interest to people interested in Pseudorandomness and other areas of theoretical computer scince.



---

# Final Review

**Summary**

This paper introduces a new dynamic data structure for implementing ordered dictionaries, supporting insert, delete, rank, and select on a set of $n$ elements from a universe $U$.

From an information-theoretic perspective, the minimum required space is $\log \binom{U}{n}$. A data structure that uses $\log \binom{U}{n} +R$ bits of space is said to have redundancy $R$.

Pibiri and Venturini [PV’19, PV’20] showed that one can achieve update and rank operations in $O(1+ \log n /\log\log U$) time with redundancy$R=O(n)$. Moreover, by the lower bound of [FS’89], this time bound is necessary for these operations. A challenging open problem has been whether redundancy can be reduced below $O(n)$ while still maintaining the optimal time bound.

This work resolves that challenge: it achieves redundancy

$R = \frac{n}{2^{(\log n)^{\Omega(1)}}}$​,

surpassing the long-standing tree-structure barrier.

Every previously known time-optimal solution relied on a dynamic tree storing a large portion of the keys, which alone costs $\tilde\Omega(n)$ space. Conceptually, these tree-based approaches were history-dependent: many distinct trees represented the same ordered dictionary, wasting redundancy. This paper circumvents the barrier by using Treaps [AS’89], a randomized search tree where the key order defines a BST structure while random weights impose a heap structure. Treaps are history-independent, which makes them suitable for succinct encodings.

**Technical Contributions**

The main novelty is defining a pseudorandom weight function for the Treap that is both:

- sufficiently random to balance the tree, and
- structured enough to enable efficient encoding.

This is achieved using pairwise independent hash functions and tabulation hashing ideas[PT’12]. The Treap is recursively built: the pivot is the maximum-weight key, splitting the set into left/right subsets, which are recursively treaps themselves. A purely random weight function balances the tree but is inefficient to encode; the carefully designed pseudorandom weight function makes encoding succinct.

**Section 4 (Information-theoretic model)**  
Section 4 is dedicated to encoding the Treaps in a space-efficient manner in a model called the Information model. This model focuses exclusively on the space required, without worrying  about queries and updates. This is where the properties of pairwise independent hash functions and tabulation hashing ideas come in handy.

Since the Treap is a recursive structure, its encoding consists of encoding the pivot, its rank, the left subtree, and the right subtree. A lot of technical effort goes into showing that the pivot can be encoded efficiently, and then recursing over the two subtrees to obtain the overall encoding.

**Section 5 (Word-RAM model)**  


In order to implement the encoding like the one from section 4 in a manner such that insert, delete and rank operations can be done efficiently, they have to do some clever book keeping of the addresses where the encodings are stored in the memory. 

This is achieved using the concepts like Virtual memory, spillover representation [Pat'08], Adapters [LLYZ'23][LLYZ'24](objects which combine two virtual memories to give a new virtual memory) and Entropy encoders. 

A lot of effort in section 5 went into introducing these concepts , bounding the recursively defined encoding length similar to section 4 and using the adapters which tranlate the addresses in the VM child nodes to the addresses in the VM of their parent for each node in the Treap and giving a recursive encoding. 
These translations act like pointers which we can chase and perform the insert, delete and rank operation on the encoding.

Section 5 extends the encoding into an implementable dynamic structure, supporting:
- insertions and deletions in $O(\log^3 n)$,    
- rank queries in $O(\log^2 n)$.


By partitioning the universe into small sub-universes and applying the compressed weighted tabulation Treap, the final structure achieves the optimal $O ⁣(1+\log⁡ n/\log⁡\log ⁡U)$​ bound.

To implement the encodings dynamically, the paper introduces a bookkeeping framework:
- **Virtual memory**: an abstract memory model consisting of consecutive address locations which support  reads, writes and resizing the memory.
- **Spillover representation** [Pat’08]: separates the main memory part and a bounded “spill” to capture fractional entropy.
- **Adapters** [LLYZ’23, LLYZ’24]: compose multiple virtual memories into one using translations of the input memory locations.    
- **Entropy encoders**: give an  encoding of a random variable  of length equal to the entropy of the Random variable.

Using the adapters which translate the addresses in the VM of child nodes to the addresses in the VM of their parent for each node in the Treap they give its recursive encoding. 
These translations act like virtual pointers which we can chase and perform the insert, delete and rank operation on the encoding.
A lot of effort in section 5 did go into introducing these concepts, bounding the recursively defined encoding length of the Treap similar to section 4 and implementing the update and query operations. 

**Strengths**

- The weight function construction via pairwise independent hashing + tabulation is both clever and powerful.   
- The framework of virtual memory, adapters, spillover, and entropy encoders used in the paper is general and may inspire further work in succinct dynamic structures.
- It shows a way of handling history independence while building space efficient data strcutures.  

**Weaknesses**

- Notation is cumbersome, especially in Sections 4–5, making some arguments hard to follow. Improved notation or guiding examples would help.
     

**Comments & Suggestions**

- The paper uses $U$ both for the universe and its size.    

**Typos / Small Fixes**

- Page 35: “dynamic funsion tree” → “dynamic fusion tree”
- Page 34: “concatentation” → “concatenation”    
- Page 2: “supporing insertions” → “supporting insertions”
- Page 2: “satisifes” → “satisfies”
- Page 4: “that has modified…” → “that has been modified…”
