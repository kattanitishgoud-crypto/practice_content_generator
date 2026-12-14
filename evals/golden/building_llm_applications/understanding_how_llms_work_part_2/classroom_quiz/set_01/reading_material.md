# Understanding How LLMs Work | Part 2

## Introduction

In Part 1, we explored the foundational concepts of Large Language Models (LLMs), including their core function of next-word prediction, the necessity of the Transformer architecture, and the initial pre-processing steps (Tokenization, Embedding, and Positional Encoding). Now lets understand the internal workings of the Transformer's Encoder and Decoder components.

---

## Transformer Architecture: The Encoder

As discussed, the **Encoder** is responsible for reading and processing the input embeddings to understand the meaning and intent behind the text. Each encoder layer consists of several sub-layers:

1.  **Multi-Head Attention**
2.  **Add & Norm **
3.  **Feed-Forward Network**

### 1. Multi-Head Attention

Multi-Head Attention is crucial for capturing diverse relationships (syntactic, semantic, emotional) within the input sentence. It achieves this through multiple "heads," each focusing on a slightly different aspect of the relationships between words.

*   **Self-Attention:** The core mechanism within Multi-Head Attention is **Self-Attention**. For each word in a sentence, Self-Attention computes how much focus that word should give to every other word in the same sentence to understand its context.

    **Example:** In "She saw a bat."
    *   If the surrounding text is about cricket, "bat" will be strongly associated with a cricket bat.
    *   If the text is about nocturnal animals, "bat" will be strongly associated with the animal.

    This mechanism allows the model to capture complex relationships and disambiguate word meanings based on context.

### 2. Add & Norm

This sub-layer performs two critical functions:

*   **Add :** Adding outputs from multiple heads along with input to preserve 
original information. 
*   **Norm(Noramalizaton) :** Maintains the numbers within working range of [-1, 1]. 
Sets mean = 0 and standard deviation = 1

### 3. Feed-Forward Network (FFN)

* Further mix and transform the processed information from the attention layer.
* Expand the representation to capture richer and better features. 

    ** Example:** 
    
    - The word "bat" might be expanded into features like "cricket, game, sport" or "mammal, wings, night" depending on the context.

These layers are typically stacked multiple times to create a encoder. The final output of the encoder is a set of **contextual embeddings**, which represent each token's meaning shaped by its surrounding tokens.

---

