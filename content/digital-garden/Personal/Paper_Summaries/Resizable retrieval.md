
# Resizable retrieval 

SODA Review

Solve a problem posed by [DMPP06] on Effiecitnt Dynamic Resizeable retrieval.  

Give upper and lower bounds. 

- Trie 
- Section 2 and 3 give the upper bound 
	- Section 2 give an upper bound with caring about the runtime 
	- Section 3 remove this limitation
- Section 4 give two lower bounds. 


## Introduction 
### Problem Statement
- Dynamic Resizable Retrieval : problem posed by [DMPP'06]

**Prior work:**
Dynamic upper bound: DMPP'06 $N v + O(N \log \log(U/n))$ bits of space. 

**This paper:**
Resizable upper bound: $O(n \log \log(U/n) + n \log^{(k)} n) + nv + U^\epsilon$ bits of space $\forall k , \epsilon$
### Results 

**First LB:** $\Omega(n \log^{(k)} n)$
**Second LB:**  $\Omega (\log \log U/n)$

### Applications and Corollaries

Resizability of Dynamic filters with false positivity rate $\epsilon$. 

## Overview of Proofs
### Upper bound idea
####  Section 2: Time independent way
 **Idea:** space efficiently strore finger pritns of almost all of the keys.
**Challenge 1:** 
- the length of the fingerprint depends on the time when it is inserted. 
- keys which were inserted when the data structure was very small may have a high “collision
risk” with other keys once the data structure gets large

**Challegnge 2:** 
- supporting fingerprint-size reduction when the *filter* shrinks.  
#### Section 3: Time efficient solution
**Idea:** encode the query operations to the data structure as a combination of query operations
to hash tables, and query operations to predecessor/successor data structures.
- **Issue 1:** Predecessor might take $\omega(1)$ time to query and update.  
- **Solution**:
	-  the predecessor/successor data structures are (essentially) static for large swaths of time.
	- the predecessor/successor data structures are all in one of two regimes
		- very sparse regime (U = quasi-exponential in n) : use Fusion node techniques [FW'93]
		- very dense (U = O(n)) : Succinter [Pat'08]
		careful analysis and de-amortization gives O(1).
- Appendix A remove the uniform distribution assumption on keys. 

### Lower bounds

**Reductions :** Lower bounds follow from reductions from well studied problems. 
  [PSW'13] : How to approximate a set without knowing its size in advance.
  [LLYZ'23] : Tight cell-probe lower bounds for dynamic succinct dictionaries.


## Section 2 : Algorithm on Trie

- All different inserted/queried keys are uniformly random from the universe [U].  Not necessarily independent. 

- **Create a Trie** of depth $O(\log U)$.  We store the keys in a Trie and their fingerprints are market instead of the keys themselves. 
- **Invariant:**  In our algorithm, we will maintain the invariant that all the stored fingerprints on the Trie do not form ancestor-descendant relationships.
- A small fraction of the keys do not satisy this property and they are stored in the backyard. (they dont appear on the Trie). 
- **Future fingerprint** : fututre finger prints are stored with the assciated key value. 

##### Storage Structure
Thresholds:
- $\ell = \log n + 10 \log\log (U/n) + c$ 
- $\ell_f = 10 \log \log n (U/n) + c$
- rebuild the entire Data Structure after $n/100$ operations possibly changing $\ell$, $\ell_f$. 
- between two rebuilds, the values of $\ell$ and $ell_f$ might change by at most 1.

- **frontyard**: vertices on trie of depth $\le \ell$ : store $(\tilde{x}, x_f, value)$.
- **midyard**: vertices on trie of depth > $\ell$ : store $(\tilde{x},value)$.
- **backyard**: keys that we explicitly store. : explicitly store the entire key $x$ with the associated value.  

Mid yard comes in to the picture because of rebuilding. When you rebuild the DS, we no longer have access to the original keys but just the finger prints, ths is where the future finger prints from the midyard are useful. 

Correctness

Bound on the number of keys in midyard and  backyard. 

## Section 3: Improving Time complexity bounds

Use of Predecessor Data Strucutre and Hash tables. 


**Front yard:**
- Left Predecessor
- Right Predecessor
- Dynamically resizeable Hash table : Value Hash
- Hash table Delete Hash

Reason for O(1) query time. 
[Pat'08] Patrascu's Rank select data structure achieve O(1). 


This is surprsing. 


### Rebuilding 



# Typos

- Introduction v-bit instead of k-bit value. 
- Introduction: insert and delete , what is S here? Shouldn't this be $\mathcal{K}$? 
- Section 2: “fingerpting” → “fingerprinting”.
- Missing word: “it **is** known”
- Missing word: “we must **be** careful”


The 
- It seems like the they get an upper bound for every $k$ and $\epsilon$ , 

- The paper repeatedly uses the phrase ‘with high probability in nnn,’ but never formally defines it. While it can be inferred from context (e.g., Chernoff/Azuma bounds, prior work [BFCK+22]), it would help readers if the authors gave a precise definition (e.g., failure probability at most 1/nc1/n^c1/nc for some constant ccc) at the start. This is especially important for Theorem 1.1, since the guarantees hinge on this notion.

- Theorem 1.1 suggests that choosing smaller ε\varepsilonε or larger $k$ yields strictly better bounds. However, since both are constants, one cannot optimize over them asymptotically. It may be worth clarifying in the statement that these parameters are fixed in advance, and that pushing them arbitrarily does not yield stronger asymptotic bounds without hidden losses in constants or probability of success.

# Review



 ### Review of Paper: "Resizable Retrieval"

#### **Review of paper (visible to authors)**

**Paper Summary:** 
The paper addresses a significant open problem posed by Demaine et al. (DMPP'06) regarding the design of a dynamic retrieval data structure that is "resizable," meaning its space usage depends on the current number of keys, n, rather than a fixed upper bound, N. 
The authors provide a positive and complete solution, presenting a data structure with optimal space and time bounds. The main results are a data structure with a space complexity of O(nloglog(U/n)+nlog(k)n)+nv+Uϵ bits and O(1) time for all operations with high probability. This significantly improves upon prior work, which had a space complexity tied to N. The paper also provides two matching lower bounds, Ω(nlog(k)n) and Ω(loglogU/n), which establish the optimality of their construction. The technical approach is a two-step process: first, building a space-efficient but time-inefficient structure based on tries (Section 2), and then using advanced data structures like fusion trees and dynamic hash tables to make it time-efficient (Section 3).

---

**Evaluations:** **What is best about the paper:** 
- The paper's primary contribution is its solution to a long-standing open problem. It's a classic, elegant result in theoretical computer science that provides a complete picture, including both a tight upper bound and matching lower bounds. 
- The approach of first tackling space efficiency and then leveraging sophisticated data structures to achieve constant time is both novel and insightful. 
- This work is a significant contribution to the field of succinct and dynamic data structures and is likely to inspire further research.

**What are the paper's weaknesses:** 
- The main weakness is the presentation and clarity of key assumptions. The paper implicitly uses a conceptual binary trie and relies on a well-known definition of "with high probability" without explicitly stating either. 
- This could make the paper less accessible to readers outside this specific subfield. 
- The statement of Theorem 1.1 could also be clearer about the role of randomness and the nature of the constants k and ϵ.

**Target Audience:** This paper is highly relevant to researchers and students in algorithms and data structures, particularly those interested in succinct data structures, dynamic dictionaries, and hash tables.

---

**Summary of Recommendation:** **Accept.** The paper solves a major open problem with a technically sound and complete solution. The results are significant, and the techniques are novel. The minor issues with presentation and clarity can be addressed in a revised version.

---

**Other comments for authors:**

- **Clarification of Assumptions**: Please consider explicitly stating that the conceptual trie used in the analysis is a binary trie, as the notation implies.
    
- **Definition of "With High Probability"**: The phrase "with high probability" is used throughout the paper without a formal definition. It would be helpful to define this early on (e.g., as a failure probability of at most 1/nc).
    
- **Theorem 1.1 Statement**: The theorem statement could be clearer about the role of randomness. We suggest explicitly stating that the data structure is randomized and that both the space and time bounds hold with high probability over the choices made in its construction.
    
- **Constants**: The theorem suggests that choosing smaller ϵ and larger k yields better bounds. Please clarify that these are fixed constants, as pushing them to extreme values would lead to impractical hidden constants or a loss of the high-probability guarantee.
    
- **Typos and Grammar**: The paper contains several minor typos, such as "fingerpting" instead of "fingerprinting." A thorough proofreading pass is recommended.
    
- **Notational Consistency**: Please ensure consistent notation throughout the paper (e.g., the use of "S" vs "K" for the set of keys in the introduction).
    

---

**Questions for authors:**

1. Is it possible to provide a more explicit bound on the failure probability (e.g., $1/n^c$) that holds for the entire data structure, not just for individual claims?
    
2. Can you provide more detail on the practical trade-offs for choosing the constants k and ϵ? What are the hidden constants that are affected by these choices, and how does this impact the practicality of an implementation?
    

---



The paper addresses an open problem of creating a Dynamic resizable retrieval data structure, posed by Demaine et al. (DMPP'06). 
A retireval data strucutre stores a subset of keys $\mathcal{K}$ from a Universe $U$ of keys and their corresponding $v$-bit values subject to insertion and deletion of key-value pairs.

  

Given a uniform upper bounds on $|\mathcal{K} | \le N$, Demaine et al. [DMPP'06] show a data structure which performs the Insert, Delete and Query operations in $O(1)$ time and using space $N v + O(N \log \log(U/N))$ with high probability.

  

They leaves an open question, if instead of the absolute upper bound $N$ on the size of the keys stored in the data structure appearing the space used, if the $N$ can be replaced by the actual size of the key set $\mathcal{K}$. This is known as the resizable setting and this paper answers this question in affirmative. They also give a matching lower bound showing that each of the individual terms in the space bound are necessary.

  

The description of the data structure is craftily exposed by specifying the encoding in the section 2 which achieves the space requirement but the queries are not in O(1).

In section 3, they using Predecessor data structure and dynamically resizable Hash tables , they show that by storing a few more bits(quantify), the query time can be made O(1). This relies heavily on the construction of succint rank selection data structure of [Pat 08] and Fusion trees of [FW'93] both of which help bring down the query time to O(1).

As a corollary they give a $\epsilon$-Filter.   
  

Technical contribution:

The basic idea is to store store fingerprints of the keys, which are nothing but prefixes of the keys a bounded length ($\log n + \log \log (U/n)$) as trie ensuring that the fingerprints for an anti-chain(no ancestral relationship between any two fingerprints).

Through out the life of the DS, the maintain the invariant that these fingerprints form an anti-chain.

Since they aim is to construct a resizable DS, they rebuild the trie for every $n/100$ insert and delete operations they rebuild the data structure. The rebuild forces them to rehash the keys and since at this point they only have the fingerprints, if they needed to store a larger prefix for a key, they would be doomed. So they store a future fingerprint along with the value for addressing this issue. There how ever are some string which cannot be accommodated in the trie and those stored as seperately stored.

So overall the memory is divided into three parts , named frontyard consisting of the keys on the trie with bounded fingerprint length (fingerprint, future fingerprint, value) , two predecessor data structures, dynamically reszing a Hash table for keys in the front yard, a mid yard for which contains the future finger prints and a backyard which contains the hash table for the keys which are not covered by front yard and mid yard.

  
To make the queried O(1), they use Hash tables, ideas from succint rank select DS from [Pat'08] and fusion tress from [FW'93].
The rebuild carefully re-inserts all the existing fingerprints in a phased manner using a buffer. This gives an amortized query time of O(1) per operation and memory bound of $O(nv + O(n \log \log(U/n)))$ with high probability.

  
Strengths:  
- The idea to store fingerprints which are prefixes on a Trie is novel compared to the previous works of [DMPP'06]
- Use of future fingerprints and storing a bounded set of keys that do not fit in the Trie as backyard allows for rebuilding regularly for every $n/100$ operations. 
- The splitting of the Data structure in two steps first by giving the description which achieves the memory requirement and then modifying it being the queries to run in O(1) is a very good choice by the authors exposition.  

Weaknesses:
- The paper craftily and resourcefully combines a bunch of existing ideas like Tries, Fingerprints, Hashing and Succint Data structures, Predecessor data structure, rather than a coming with a significantly new technique. 

- The paper repeatedly uses the phrase ‘with high probability $n$,’ but never formally defines it. While it can be inferred from context (e.g., Chernoff), it would help readers if the authors gave a precise definition (e.g., failure probability at most $1/n^c$ for some constant $c$) at the start. This is especially important for Theorem 1.1, since the guarantees hinge on this notion.

  

- Theorem 1.1 suggests that choosing smaller $\varepsilon$ and $k$ yields strictly better bounds. 
  It may be worth clarifying in the statement that these parameters are fixed in advance, and that pushing them arbitrarily does not yield stronger asymptotic bounds without hidden losses in constants or probability of success.

  

- the error prob is not spelled out

  

Target Audience:

Given the amount of great ideas from literature it uses, it a great read for researchers in algorithms and data structures, especially those working on upper bounds on succinct data structures, dictionaries, and dynamic data structures.

  

Typos

- Introduction v-bit instead of k-bit value. 
- Introduction: insert and delete , what is S here? Shouldn't this be $\mathcal{K}$? 
- Section 2: “fingerpting” → “fingerprinting”.
- Missing word: “it **is** known”
- Missing word: “we must **be** careful

## Review

The paper addresses an open problem of creating a dynamic, resizable retrieval data structure, posed by Demaine et al. [DMPP'06]. A retrieval data structure stores a subset of keys $\mathcal{K}$ from a Universe $U$ and their corresponding $v$-bit values, supporting the insertion and deletion of key-value pairs.Given a uniform upper bound on $|\mathcal{K} \le N|$, Demaine et al. [DMPP'06] showed a data structure that performs the Insert, Delete, and Query operations in $O(1)$ time and uses space $Nv+O(N\log\log(U/N))$ with high probability.
They leave an open question: whether the space used could be parameterized by the actual size of the key set,
$n=|\mathcal{K}|$, instead of the absolute upper bound $N$. This is known as the resizable setting, and this paper answers the question in the affirmative. 
They give matching lower bounds, showing that each of the individual terms in the space bound is necessary. Their lower bounds follow as corollaries from  a resizable filter lower bound by [PSW'13] and a result of [LLYZ'23]. 

The description of the data structure is craftily exposed by specifying the encoding in Section 2, which achieves the space requirement but the queries are not in O(1). In Section 3, using a predecessor data structure and dynamically resizable hash tables, they show that by storing a few more bits, the query time can be made $O(1)$. 

This relies heavily on the construction of a succinct rank/select data structure from [Pat'08] and Fusion Trees from [FW'93], both of which help bring down the query time to $O(1)$. As a corollary, they provide a resizable ϵ-Filter.

---

#### Technical Contribution

The basic idea is to store fingerprints of the keys, which are prefixes of the keys of a bounded length ($\log n + \log \log (U/n)$), using a Trie, ensuring that the fingerprints form an anti-chain (no ancestral relationship between any two fingerprints).
Throughout the life of the data structure, they maintain the invariant that these fingerprints form an anti-chain. 

Since their aim is to construct a resizable data structure, they rebuild the trie for every $n/100$ operations. The rebuild forces them to rehash the keys, and since at this point they only have the fingerprints, they could be "doomed" if they needed to store a larger prefix for a key. 
To address this issue, they store a future fingerprint along with the value. There are, however, some strings which cannot be accommodated in the trie, and those are stored separately.

Overall, the memory is divided into three parts:
Frontyard: Consisting of the keys on the trie with a bounded fingerprint length (fingerprint, future fingerprint, value).
Midyard Which contains the future fingerprints.
Backyard: Which contains a hash table for the keys that are not covered by the frontyard and midyard.

To make the queries $O(1)$, they store some of the data using data structure Predecessor data structure, hash tables, ideas from succinct rank/select data structures from [Pat'08], and fusion trees from [FW'93]. 
The careful rebuild process re-inserts all existing fingerprints in a phased manner using a buffer. This gives an amortized query time of $O(1)$ per operation and a memory bound of $O(nv+O(n\log \log(U/n)))$ with high probability.

---

#### Strengths

- The idea of storing fingerprints that are prefixes on a trie is novel compared to previous works, such as [DMPP'06].
- The use of future fingerprints and storing a bounded set of keys that do not fit in the trie (the backyard) allows for regular rebuilding for every $n/100$ operations.
- The expositional choice to split the data structure description into two steps:  first achieving the memory requirement, then modifying it to make the queries run in $O(1)$ is very effective.

#### Weaknesses

- The paper resourcefully combines a number of existing ideas like Tries, Fingerprints, Hashing, and Succinct Data structures, rather than introducing a single, significantly new technique. 

- The paper repeatedly uses the phrase "with high probability" but never formally defines it. While it can be inferred from context (e.g., Chernoff), it would help readers if the authors gave a precise definition (e.g., failure probability at most $1/n^c$ for some constant c) at the start. 
  
- Theorem 1.1 suggests that choosing smaller ϵ and larger k yields strictly better bounds. It may be worth clarifying in the statement that these parameters are fixed in advance and that pushing them arbitrarily does not yield stronger asymptotic bounds without hidden losses in constants or probability of success.
---

#### Target Audience

Given the amount of great ideas from literature it uses, it is a great read for researchers in algorithms and data structures, especially those working on upper bounds on succinct data structures, dictionaries, and dynamic data structures.

---

#### Typos and Grammatical Fixes

page 19 : retreival -> retrieval
page 1:  (Introduction) 
	k-bit" -> v-bit
    while defining Insert and delete operations, what is S here? Shouldn't this be $\mathcal{K}$ instead? 
page 5: (Section 2) fingerpting -> fingerprinting”.
    

