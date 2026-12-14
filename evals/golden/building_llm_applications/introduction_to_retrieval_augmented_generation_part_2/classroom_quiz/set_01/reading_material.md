**Setting Up Colab Notebook for the Project Discussed in the Session**

- Session Initial Code : <a href="https://colab.research.google.com/drive/11cVbU0fMEIVX_1wsLjerLg3vDSTdj0Yl#scrollTo=2q0NhFa7Hsf-"  target="_blank">Click to open</a>
- Open the Colab Notebook and start coding

#Introduction

In the previous unit, we covered LLM Limitations, Building a RAG Application, and RAG Indexing (loading and splitting documents). In this unit, we will focus on creating embeddings, storing them in a vector database, retrieving relevant chunks, and generating a final response using a Large Language Model (LLM).


## Introduction to RAG: Indexing

The first step is to **index** your documents for easy retrieval. This includes:

- **Loading the document**
- **Splitting** it into manageable chunks
- **Creating embeddings** that convert text into numerical representations
- **Storing** these embeddings in a vector store

##Create Embeddings
We have split our document into multiple chunks. Each split contains a portion of our document's information



**Challenge** -  How do we quickly find relevant chunks when a user asks a question?
**Solution** - We convert chunks into numbers (embeddings) that let us search by meaning instantly

### How it works

- Convert text into numbers (vectors)
- Compare vectors mathematically
- Vectors that are closer in value => Text that is closer in meaning

###What Are Embeddings
Embedding model converts text into numerical vectors (embeddings) that capture semantic meaning

**Similar meanings = Similar vectors**

###Embedding Models in LangChain

LangChain supports many embedding providers:

| Provider        | Model Examples           |
|-----------------|--------------------------|
| OpenAI          | text-embedding-3-small   |
| Cohere          | embed-english-v3.0       |
| HuggingFace     | all-mpnet-base-v2        |
| Google Vertex   | textembedding-gecko      |
| Ollama          | nomic-embed-text         |
| Voyage AI       | voyage-2                 |

###Why we Choose Hugging Face

- Completely free
- High quality
- Privacy

##Install Dependencies

```python
! pip install -qU langchain langchain-huggingface sentence_transformers

```
## Initialize Embeddings

```python
! pip install -qU  langchain langchain-huggingface sentence_transformers

from langchain_huggingface import HuggingFaceEmbeddings

embedding_model = HuggingFaceEmbeddings(
  model_name = "sentence-transformers/all-mpnet-base-v2"
)

```

##Why We Need a Vector Store

Now we need to create and store embeddings so that we can search later.

### Create Embeddings
- Convert each split into a vector.

For example, we split a document into smaller parts and create embeddings for each part. These embeddings are numerical vectors representing the semantic meaning of the content.

- Example vectors from splits:
  - `[0.3, 0.4, 0.1, 1.8, 1.1...]`
  - `[0.7, 1.4, 2.1, 4.8, 1.8...]`
  - `[1.2, 0.3, 1.2, 4.1, 1.8...]`

### Store Embeddings
- Save all vectors in a Vector Store (a database for embeddings).

Once the embeddings are created, they are stored in a vector database. The vectors can later be retrieved for similarity comparisons or answering queries.

- Example stored vectors:
  - `[0.3, 0.4, 0.1, 1.8, 1.1...]`
  - `[0.7, 1.4, 2.1, 4.8, 1.8...]`
  - `[1.2, 0.3, 1.2, 4.1, 1.8...]`

##What is Vector Store

A vector store is a specialized storage system

- Stores vectors along with their metadata
- Allows quick searching by similarity
- Returns results ranked by how similar they are

##Vector Store Providers

- ChromaDB
- FAISS
- Pinecone
- Weaviate
- Qdrant
- Milvus
- Astra DB

LangChain provides a unified interface for vector stores

- Add documents to the store
- Remove stored documents by ID
- Query for semantically similar documents

###Install Dependencies

```python
!pip install -qU langchain-chroma

```

###Initialize ChromaDB

```python
from langchain_chroma import Chroma

vector_store = Chroma(
  collection_name="research_collection",      
  embedding_function=embedding_model,            
  persist_directory="./chroma_langchain_db" 
)
document_ids = vector_store.add_documents(documents=all_splits)

sample = vector_store.get(limit=1, include=["embeddings", "documents"])
print(sample)
print(document_ids[:3])
```


### Save to Vector Store

#### What Gets Created

- **Your Project Folder/**
  - `chroma_langchain_db/`
    - chroma.sqlite3 – `Database file`
  - `attention_is_all_you_need.pdf` – `Collection data`

## RAG: Indexing

Now our document is indexed and stored !

- The actual RAG process, which takes the user query at run time and retrieves the relevant data from the index, then passes that to the model

Steps to be Followed

- Retrieve relevant Chunks
- Generate answers using LLM

