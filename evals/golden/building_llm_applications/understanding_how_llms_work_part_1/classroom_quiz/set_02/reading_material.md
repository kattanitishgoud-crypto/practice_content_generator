## Pre-processing Steps: Preparing Text for the LLM

LLMs don't directly understand text, they operate on numbers. Therefore, input text must be converted into a numerical format through a series of pre-processing steps:

1.  **Tokenization**
2.  **Embedding**
3.  **Positional Encoding**

### 1. Tokenization: Breaking Text into Chunks

**Tokenization** is the process of splitting a sentence into smaller parts called **tokens**. Tokens can be:

*   Entire words (e.g., "I", "love", "Tennis")
*   Parts of words (subwords, e.g., "Play" + "ing" for "Playing")
*   Even single characters (e.g., "?")

Think about how you remember a long phone number like "6640230120". Most people break it into smaller, easier-to-remember chunks (e.g., "66 402 301 20"). Similarly, LLMs break text into tokens for easier processing and pattern recognition.

A single word can sometimes be broken into multiple tokens.

**Example:**

*   "I love Tennis." → "I", "love", "Tennis", "."
*   "Playing" → "Play", "ing"

<details>
<summary><strong>Visualizing Tokenization</strong></summary>

You can explore how different models tokenize text using tools like the <a href="https://platform.openai.com/tokenizer" target="_blank">OpenAI Tokenizer</a>. 
</details>
<MultiLineNote>Note that different models use different tokenizers and techniques.
</MultiLineNote>
### 2. Embeddings: Converting Tokens to Numbers

After tokenization, each token is converted into a list of numbers called a **vector**. This numerical representation is known as an **embedding**.

*  Embeddings capture the meaning of a token in a numeric form. They are not random numbers.
*  Embeddings place words in a multi-dimensional space where similar relationships point in the same direction (e.g., the vector difference between "King" and "Queen" might be similar to "Man" and "Woman"). This allows the model to understand relationships between words.

<details>
<summary><strong>Visualizing Embeddings</strong></summary>

Tools like the <a href="https://projector.tensorflow.org/" target="_blank">TensorFlow Projector</a>. can help visualize word embeddings in a 2D or 3D space.
</details>

### 3. Positional Encoding: Adding Order to Parallel Processing

Since Transformers process the entire input simultaneously, it is important to understand the order of words in a sentence. This is where **positional encoding** comes in.

* Positional data is added to each embedding, informing the model about the word's position within the sentence.
* Without positional encodings, a Transformer would consider sentences like "The dog chased the ball" and "The ball chased the dog" to be identical, as it would only see the collection of words, not their sequence.

**Example:**
Input sentences:

*   “The dog chased the ball”
*   “The ball chased the dog”

Both sentences contain the same words, but the order of the words is different, which changes the meaning.Positional encodings, helps the Transformer to understand both the sentences are different.

---

## High-Level Transformer Architecture: Encoder and Decoder in Action

After pre-processing, the numerical representations (embeddings with positional encoding) are fed into the Transformer's core components:

*   **Encoders:** The encoder is responsible for reading and processing these contextual embeddings. It helps in understanding the meaning and the intent behind the input.
*   **Decoders:** The decoder uses the encoder's understanding to decide what token should be generated next, producing the output sequentially.

This encoder-decoder flow is what allows LLMs to both understand and generate language effectively.