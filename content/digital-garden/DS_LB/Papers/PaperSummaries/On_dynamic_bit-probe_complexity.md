---
title: "On dynamic bit-probe complexity"
authors: ['Mihai Pătraşcu', 'Corina E. Tarniţă']
year: 2007
techniques: ['chronogram']
problems: ['dynamic language membership', 'partial sums', 'dynamic connectivity', 'greater-than problem', 'predecessor search', 'dynamic word problems']
---

## On dynamic bit-probe complexity

**Authors:**
- Mihai Pătraşcu
- Corina E. Tarniţă

**Year:** 2007

**Model:** bit-probe

**Problems Studied:**
- dynamic language membership
- partial sums
- dynamic connectivity
- greater-than problem
- predecessor search
- dynamic word problems

**Techniques Used:**
- chronogram

**New Contribution:**
Refines the chronogram technique by using a randomized epoch construction and analyzing cell reads instead of writes. This allows for proving super-logarithmic lower bounds, breaking a barrier of the classic method. Also provides tight upper bounds for several problems.

**Dependencies:**
    - **Technique:** chronogram
    - **Origin paper:** Fredman and Saks (1989)
    - **Named in:** Pătraşcu and Demaine (2004)
    - **How used:** The paper's main result is a direct and subtle improvement of the chronogram method, enabling stronger lower bounds.

**Lower Bound:**
$\Omega((\log n / \log \log n)$^2) for dynamic connectivity; $\Omega(\log_b n)$ for partial sums.

