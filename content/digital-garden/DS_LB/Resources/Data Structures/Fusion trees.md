- B-ary tree 
- Each node maintains a sorted array of $B-1$ keys.
- **Invariant:** The children of a node with $k$ keys correspond to the $k+1$ children.
- **Insertions:** 
	- Go down the the tree and find a leaf node to insert.
	- If the leaf exceeds the capacity of $B$, push the median to its parent and  split the node into two.
	  If the parent also exceeds capacity, we wont be able to split the leaf. We push the median further up all the way to the root. If the root also exceeds capacity, create a new node with a single node which has the median of the current node as key. 

This minimizes the number of disk reads. As we only need to access the disk once for each node.  