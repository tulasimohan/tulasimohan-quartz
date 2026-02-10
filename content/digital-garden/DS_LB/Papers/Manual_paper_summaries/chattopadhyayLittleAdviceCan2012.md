---
title: A little advice can be very helpful
authors: [A. Chattopadhyay, J. Edmonds, Faith Ellen, T. Pitassi]
year: 2012
publisher: 
keywords: [communication complexity, data structure, dynamic, lower bound, reduction, cell probe, communication]
status: 
zotero_key: chattopadhyayLittleAdviceCan2012
---

# A little advice can be very helpful


> [!NOTE]


> **Meta: Abstract**
Proving super poly-logarithmic lower bounds for dynamic data structures has remained an open problem despite years of research. 
Recently, Patrascu proposed an exciting new approach for breaking this barrier via a two player communication model in which one player gets private advice at the beginning of the protocol. He gave reductions from the problem of solving an asymmetric version of set-disjointness in his model to a diverse collection of natural dynamic data structure problems in the cell probe model. 
He also conjectured that, for any hard problem in the standard two-party communication model, the asymmetric version of the problem is hard in his model, provided not too much advice is given. 
In this paper, we prove several surprising results about his model. We show that there exist Boolean functions requiring linear randomized communication complexity in the two-party model, for which the asymmetric versions in his model have deterministic protocols with exponentially smaller complexity. For set-disjointness, which also requires linear randomized communication complexity in the two-party model, we give a deterministic protocol for the asymmetric version in his model with a quadratic improvement in complexity. These results demonstrate that Patrascu's conjecture, as stated, is false. In addition, we show that the randomized and deterministic communication complexities of problems in his model differ by no more than a logarithmic multiplicative factor. We also prove lower bounds in some restricted versions of this model for natural functions such as set-disjointness and inner product. All of our upper bounds conform to these restrictions.

> [!NOTE]

> **Meta: Metadata**
> zotero_link:: [Full Text PDF](zotero://select/groups/5902932/items/I9FCX724)
> Authors:: [[people/A. Chattopadhyay|A. Chattopadhyay]], [[people/J. Edmonds|J. Edmonds]], [[people/Faith Ellen|Faith Ellen]], [[people/T. Pitassi|T. Pitassi]], 
> Related:: 
> url:: 
> doi:: 
> bibliography:: Chattopadhyay, A., J. Edmonds, Faith Ellen, and T. Pitassi. 2012. ‘A Little Advice Can Be Very Helpful’. [https://doi.org/10.1137/1.9781611973099.52](https://doi.org/10.1137/1.9781611973099.52).

---
## My Notes
%% begin notes %%

InorOut:: Out
Model:: Communication

Not a data structure lower bound. 

Comments about [[Problems/Data_Structures/Dynamic/Multiphase problem|Multiphase problem]] and related Non-deterministic model. 


- **The Method:** Pătrașcu proposed a new communication model called the $A \to (B \leftrightarrow C)$ model (where Alice gives "advice" to Bob).
    
- **The Reduction:** He showed that if a specific communication problem called $SEL_{DISJ}^{k \times 1}$ (asymmetric set-disjointness) is _hard_ in this model, then a large collection of dynamic data structure problems must also be _hard_ in the cell-probe model.
    
- **The Conjecture:** Pătrașcu conjectured that $SEL_{DISJ}^{k \times 1}$ _is_ hard. Proving this conjecture would have automatically proven polynomial lower bounds for many data structure problems6

%% end notes %%

%% Import Date: 2025-03-26T16:54:33.718+00:00 %%
