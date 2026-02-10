by *Ankur Moitra* and *Daniel Hsu* given at Simons Institute

# Large Language Models and Attention 

###  History and background 
##### 1950 : First model of natural language by *Claude Shannon*
	
- What is the entropy of a natural language? How much can we compress a natural language ? 
- [[n-gram model]]
- [[Deep Learning]]

What kind of Architectures
- promote long range dependencies. 
- without having difficult training dynamics. 

# Introduce the mechanics of transformers

- Transformers 
- 2017: [[Attention is all you need]].

### Transformer architecture

**Encoder**
- Input: a sequence of  Tokens / words
- output: a sequence of vectors
**Decoder**
- Input: a sequence of vectors
- Output: a sequence of  Tokens / words

The original [[Attention is all you need|paper]] used 6 layers. 

**Resources:**
- [[Formal algorithms for Transformers]] by Mary Phoung and Marcus Hutter.
- Jay Alammar's blog post [The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) 

### Attention 

- [[word embeddings]] 
- start with a naive word embedding 
- somehow process these vectors by interacting with each other. 

- [word embedding ] x  [query matrix] = [query vector]
- [word embedding ] x  [key matrix] = [key vector]
- [word embedding ] x  [value matrix] = [value vector]

- [[soft max]]

### Multi-headed Attention



# Musings on how to think about them conceptually 
