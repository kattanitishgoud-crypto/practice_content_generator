## Retrieving Relevant Chunks

###The Goal

- Our vector store contains chunks from the research paper 

###The Challenge

- Which chunks contain the answer? We need to find the relevant chunks  to our question

###How Do We Find Relevant Chunk 

- User question converted to embedding
- Embedding compared with stored embeddings 
- Similar embeddings are identified
- Corresponding text chunks are returned

###What is Similarity Scoring

- The retriever uses cosine similarity a mathematical way to measure how close two vectors are in meaning-space

## Retrieve Relevant Chunks

### What is Similarity Scoring

**Imagine Two Arrows (Vectors):**

#### If they point the SAME direction  
Similarity = 1.0 (100% match)

#### If they point OPPOSITE directions  
Similarity = -1.0 (opposite meaning)

#### If they point somewhat the same way  
Similarity = 0.75 (75% match)

- The system now compares the question vector with all chunk vectors in the database

###Similarity Search Method

Similarity search method is a technique used to find and retrieve pieces of data that are semantically (by meaning) similar to a given query, rather than matching by exact keywords

<b> `vector_store.similarity_search(query, k=2) `</b>

k=2 Finds top 2 most similar chunks

####Building the Retrieval Function

```python
def retrieve_context(query: str, k: int = 2):
  retrieved_docs = vector_store.similarity_search(query, k=k)
```

####Extracting Document Content

```Python
def retrieve_context(query: str, k: int = 2):
  retrieved_docs = vector_store.similarity_search(query, k=k)

  docs_content = ""
  for doc in retrieved_docs:
    docs_content += f"Source: {doc.metadata}\n"
    docs_content += f"Content: {doc.page_content}\n\n"

  return docs_content, retrieved_docs
```

###Retrieved Chunks Alone Aren't Enough

- Raw text needs to be synthesized
- Information needs to be explained clearly
- Answer should be natural and conversational

##Generate answers using LLM

####The LLM’s Role

- Read the retrieved context
- Understand the user's question
- Generate accurate answer

###Installing Dependencies

<b>syntax</b>

```syntax
!pip install -U langchain-[provider-name]
```

```Python
!pip install -U langchain-google-genai

```

###Initializing The Model

```python 
from langchain.chat_models import init_chat_model
from google.colab import userdata

api_key = userdata.get('GEMINI_API_KEY')
model = init_chat_model(
   "google_genai:gemini-2.5-flash",
   api_key=api_key,
)
```

###Defining the Query function

```python
from langchain.chat_models import init_chat_model
from google.colab import userdata

api_key = userdata.get('GEMINI_API_KEY')
model = init_chat_model(
   "google_genai:gemini-2.5-flash",
   api_key=api_key,
)

def docu_chat(user_query):
  context, source_docs = retrieve_context(user_query, k=2)
```

###Setting Up the LLM Instructions 

```python
from langchain.chat_models import init_chat_model
from google.colab import userdata

api_key = userdata.get('GEMINI_API_KEY')
model = init_chat_model(
   "google_genai:gemini-2.5-flash",
   api_key=api_key,
)

def docu_chat(user_query):
  context, source_docs = retrieve_context(user_query, k=2)
  system_message = f"""You are a helpful chatbot.
                     Use only the following pieces of context to answer the 
                     question. Don't makeup any new information: {context} """

  messages = [
    {"role": "system", "content": system_message},
    {"role": "user", "content": user_query}
  ]
```

###Invoking LLM And Getting Results

```python
from langchain.chat_models import init_chat_model
from google.colab import userdata

api_key = userdata.get('GEMINI_API_KEY')
model = init_chat_model(
   "google_genai:gemini-2.5-flash",
   api_key=api_key,
)

def docu_chat(user_query):
  context, source_docs = retrieve_context(user_query, k=2)
  system_message = f"""You are a helpful chatbot.
                     Use only the following pieces of context to answer the 
                     question. Don't makeup any new information: {context} """

  messages = [
    {"role": "system", "content": system_message},
    {"role": "user", "content": user_query}
  ]
  response = model.invoke(messages)
     return {
  "answer": response.content,
  "source_documents": source_docs,
  "context_used": context
}
result = docu_chat( "Explain what is the use of decoders 
in transformers?")
print(result)
print(result["answer"])
```

##Complete DocuChat Flow

![DocuChat Overview](https://s3.ap-south-1.amazonaws.com/new-assets.ccbp.in/frontend/loading-data/niat-course-projects/docuchat.png)

## Try It Yourself

### Textbook Assistant
Any chapter from your textbook

- Explain binary search
- What are the types of joins in SQL?

### Notes Q&A Bot
Your own class notes

- What did we cover about arrays?
- Explain recursion from my notes

### Exam Question Bank Assistant
Previous year question papers

- What topics have most questions?
- Show questions on sorting algorithms

###Final code

```python
! pip install -qU  langchain langchain-huggingface sentence_transformers

from langchain_huggingface import HuggingFaceEmbeddings

# Initialize free, local embedding model
embeddings = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-mpnet-base-v2"
)

```

```python
!pip install -qU langchain-chroma

from langchain_chroma import Chroma

vector_store = Chroma(
    collection_name="example_collection",
    embedding_function=embeddings,
    persist_directory="./chroma_langchain_db",  # Where to save data locally, remove if not necessary
)
document_ids = vector_store.add_documents(documents=all_splits)
sample = vector_store.get(limit=1, include=["embeddings", "documents"])
print(f"Embedding dimensions: {len(sample['embeddings'][0])}")
print(sample)
print(document_ids[:3])
```

```python
from langchain.chat_models import init_chat_model
from google.colab import userdata

api_key = userdata.get('GEMINI_API_KEY')
model = init_chat_model(
   "google_genai:gemini-2.5-flash",
   api_key=api_key,
)

def docu_chat(user_query):
  context, source_docs = retrieve_context(user_query, k=2)
  system_message = f"""You are a helpful chatbot.
                     Use only the following pieces of context to answer the 
                     question. Don't makeup any new information: {context} """

  messages = [
    {"role": "system", "content": system_message},
    {"role": "user", "content": user_query}
  ]
  response = model.invoke(messages)
     return {
  "answer": response.content,
  "source_documents": source_docs,
  "context_used": context
}
result = docu_chat( "Explain what is the use of decoders in transformers?")
print(result)
print(result["answer"])
```