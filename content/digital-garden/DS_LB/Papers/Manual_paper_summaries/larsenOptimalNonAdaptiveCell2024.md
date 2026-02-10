---
title: Optimal Non-Adaptive Cell Probe Dictionaries and Hashing
authors: [Kasper Green Larsen, Rasmus Pagh, Giuseppe Persiano, Toniann Pitassi, Kevin Yeo, Or Zamir]
year: 2024
publisher: 
keywords: [cell probe, data structure, dictionary, hashing, lower bound, non-adaptive, query, static, Theory of computation → Data structures design and analysis]
status: 
zotero_key: larsenOptimalNonAdaptiveCell2024
---

# Optimal Non-Adaptive Cell Probe Dictionaries and Hashing


> [!NOTE]


> **Meta: Abstract**
We present a simple and provably optimal non-adaptive cell probe data structure for the static [[Problems/Data_Structures/Static/Dictionary|Dictionary]] problem.
Our data structure supports storing a set of $n$ key-value pairs from $[u] \times [u]$ using $s$ words of space and answering key lookup queries in $t = O(\log(u/n)/ \log(s/n))$ non-adaptive probes. 
This generalizes a solution to the membership problem (i.e., where no values are associated with keys) due to Buhrman et al. 
We also present matching lower bounds for the non-adaptive static membership problem in the deterministic setting. 
Our lower bound implies that both our dictionary algorithm and the preceding membership algorithm are optimal, and in particular that there is an inherent complexity gap in these problems between no adaptivity and one round of adaptivity (with which hashing-based algorithms solve these problems in constant time).

> [!NOTE]

> **Meta: Metadata**
> zotero_link:: [PDF](zotero://select/groups/5902932/items/6IYFUZUK)
> Authors:: [[people/Kasper Green Larsen|Kasper Green Larsen]], [[people/Rasmus Pagh|Rasmus Pagh]], [[people/Giuseppe Persiano|Giuseppe Persiano]], [[people/Toniann Pitassi|Toniann Pitassi]], [[people/Kevin Yeo|Kevin Yeo]], [[people/Or Zamir|Or Zamir]], 
> Related:: 
> url:: https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ICALP.2024.104
> doi:: 
> bibliography:: Larsen, Kasper Green, Rasmus Pagh, Giuseppe Persiano, Toniann Pitassi, Kevin Yeo, and Or Zamir. 2024. ‘Optimal Non-Adaptive Cell Probe Dictionaries and Hashing’. Application/pdf. In _LIPIcs, Volume 297, ICALP 2024_, edited by Karl Bringmann, Martin Grohe, Gabriele Puppis, and Ola Svensson, 297:104:1-104:12. Schloss Dagstuhl – Leibniz-Zentrum für Informatik. [https://doi.org/10.4230/LIPICS.ICALP.2024.104](https://doi.org/10.4230/LIPICS.ICALP.2024.104).

---
## My Notes
%% begin notes %%

model::Static, non-adaptive
techniques:: [[Techniques/Static/Cell Sampling|Cell Sampling]]
problems:: [[Problems/Data_Structures/Static/Dictionary|Dictionary]] , [[Membership|Membership]]
lbs:: 
notes:: non-adaptive lower bound
%% end notes %%

%% Import Date: 2025-05-25T01:31:05.090+01:00 %%
