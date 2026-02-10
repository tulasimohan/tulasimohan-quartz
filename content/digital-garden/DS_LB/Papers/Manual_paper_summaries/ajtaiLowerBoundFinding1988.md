---
title: A lower bound for finding predecessors in Yao's cell probe model
authors: [M. Ajtai]
year: 1988
publisher: Combinatorica
keywords: [cell probe, data structure, lower bound]
status: 
zotero_key: ajtaiLowerBoundFinding1988
---

# A lower bound for finding predecessors in Yao's cell probe model


> [!NOTE]


> **Meta: Abstract**
Let $L$ be the set consisting of the first $q$ positive integers. 
We prove in this paper that there does not exist a data structure for representing an arbitrary subset $A$ of $L$ which uses $poly (¦A¦)$ cells of memory (where each cell holds $c\log q$ bits of information) and which the predecessor in $A$ of an arbitrary $x≦q$ can be determined by probing only a constant (independent of $q$) number of cells. 
Actually our proof gives more: the theorem remains valid if this number is less than $ε \log \log q$, that is D. E. Willard's algorithm [2] for finding the predecessor in $O(\log \log q)$ time is optimal up to a constant factor.

> [!NOTE]

> **Meta: Metadata**
> zotero_link:: [Full Text PDF](zotero://select/groups/5902932/items/FPCJMIXD)
> Authors:: [[people/M. Ajtai|M. Ajtai]], 
> Related:: 
> url:: https://doi.org/10.1007/BF02126797
> doi:: 
> bibliography:: Ajtai, M. 1988. ‘A Lower Bound for Finding Predecessors in Yao’s Cell Probe Model’. _Combinatorica_ 8 (3): 235–47. [https://doi.org/10.1007/BF02126797](https://doi.org/10.1007/BF02126797).

---
## My Notes
%% begin notes %%
Model::Static  
Problems:: [[../../Problems/Data_Structures/Both/Predecessor|Predecessor]]  
Techniques::  Amplification in product spaces
lbs::$\Omega(\log \log q)$ query time lower bound for $poly(|A|)$-space structures
InorOut: In

%% end notes %%

%% Import Date: 2025-03-24T15:18:31.962+00:00 %%
