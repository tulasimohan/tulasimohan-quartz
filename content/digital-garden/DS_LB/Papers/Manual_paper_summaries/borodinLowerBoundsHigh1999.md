---
title: Lower bounds for high dimensional nearest neighbor search and related problems
authors: [Allan Borodin, Rafail Ostrovsky, Yuval Rabani]
year: 1999
publisher: 
keywords: [data structure, lower bound, communication]
status: 
zotero_key: borodinLowerBoundsHigh1999
---

# Lower bounds for high dimensional nearest neighbor search and related problems

> [!NOTE]

> **Meta: Abstract**
The curse of dimensionality describes the phenomenon  whereby (in spite of extensive and continuing research)  for various geometric search problems we only have algorithms with performance that grows exponentially in  the dimension. 
Recent results [31, 30, 33] show that in  some sense it is possible to avoid the curse of dimensionality for the approximate nearest neighbor search  problem. 
But must the exact nearest neighbor search  problem suffer this curse? 
We provide some evidence  in support of the curse. Specifically we investigate the  exact nearest neighbor search problem and the related  problem of exact partial match within the asymmetric communication model first used by Miltersen [36] to  study data structure problems. We derive non-trivial  asymptotic lower bounds for the exact problem that  stand in contrast to known algorithms for approximate  nearest neighbor search.

> [!NOTE]

> **Meta: Metadata**
> zotero_link:: [Full Text PDF](zotero://select/groups/5902932/items/MBMTU649)
> Authors:: [[people/Allan Borodin|Allan Borodin]], [[people/Rafail Ostrovsky|Rafail Ostrovsky]], [[people/Yuval Rabani|Yuval Rabani]], 
> Related:: 
> url:: https://dl.acm.org/doi/10.1145/301250.301330
> doi:: 
> bibliography:: Borodin, Allan, Rafail Ostrovsky, and Yuval Rabani. 1999. ‘Lower Bounds for High Dimensional Nearest Neighbor Search and Related Problems’. In _Proceedings of the Thirty-First Annual ACM Symposium on Theory of Computing_, 312–21. STOC ’99. New York, NY, USA: Association for Computing Machinery. [https://doi.org/10.1145/301250.301330](https://doi.org/10.1145/301250.301330).

---
## My Notes
%% begin notes %%

Model:: Static
problems:: [[Problems/Data_Structures/Both/Nearest Neighbour/Nearest Neighbour|Nearest Neighbour]] , [[Problems/Data_Structures/Static/Partial Match|Partial Match]]   
techniques:: generalized [[Techniques/Static/Richness|Richness]] method 
lbs:: $\Omega(d)$

reduction from from Exact Partial match to $\lambda$- Nearest Neighbour search


%% end notes %%

%% Import Date: 2025-03-26T16:54:33.332+00:00 %%
