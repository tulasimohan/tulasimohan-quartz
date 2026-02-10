---
title: "Higher Lower Bounds for Near-Neighbor and Further Rich Problems"
authors: ['Mihai Patrascu', 'Mikkel Thorup']
year: 2006
techniques: ['richness method', 'direct-sum theorem for richness']
problems: ['near-neighbor search', 'partial match']
---

## Higher Lower Bounds for Near-Neighbor and Further Rich Problems

**Authors:**
- Mihai Patrascu
- Mikkel Thorup

**Year:** 2006

**Model:** cell-probe

**Problems Studied:**
- near-neighbor search
- partial match
sf
**Techniques Used:**
- richness method
- direct-sum theorem for richness

**New Contribution:**
Introduces a general method to amplify existing cell-probe lower bounds (proven via the richness method) from the polynomial-space regime to the near-linear space regime. This is achieved by proving a new direct-sum theorem for the richness measure in asymmetric communication complexity, allowing k queries to be simulated in parallel to achieve a stronger bound.

**Dependencies:**.   
    - **Technique:** richness method  
	    - **Origin paper:** Miltersen et al., 'On data structures and asymmetric communication complexity' (1995).    
	    - **Named in:** Miltersen et al., 'On data structures and asymmetric communication complexity' (1995).    
	    - **How used:** The paper's core technique is a black-box amplifier for any lower bound derived using the richness method.   
    - **Technique:** Lower bound for randomized exact near-neighbor search.   
	    - **Origin paper:** Barkol and Rabani (2002).    
	    - **Named in:** Barkol and Rabani (2002).     
	    - **How used:** The paper's framework is applied to boost the specific lower bound from this paper.  
    - **Technique:** Lower bound for deterministic approximate near-neighbor search.   
	    - **Origin paper:** Ding Liu (2004).     
	    - **Named in:** Ding Liu (2004).     
	    - **How used:** The paper's framework is applied to boost the specific lower bound from this paper.   
    - **Technique:** Lower bound for randomized partial match.  
	    - **Origin paper:** Jayram et al. (2003).  
	    - **Named in:** Jayram et al. (2003).  
	    - **How used:** The paper's framework is applied to boost the specific lower bound from this paper.   

**Lower Bound:**
$\Omega(d/\log d)$ for near-linear space data structures, which is $\Omega(\log n / \log \log n)$ for d=$\Theta(\log n)$.

