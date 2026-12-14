TOPIC: Frameworks for Building RAG Applications
SUB_TOPIC: Choosing LangChain
CONCEPT: identifying_rag_frameworks
QUESTION_ID: 4a4c9906-f139-4112-b6d2-bb4afaf3c9c8
QUESTION_KEY: rag_framework_choice_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why is LangChain specifically chosen for building the DocuChat RAG application over other RAG frameworks?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_rag_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 92da5858-9c91-43b5-8703-97c68384d38a
OPTION_1: It provides a modular, standardized way to connect LLMs with external data sources
OPTION_2_ID: a7a802fa-f052-468a-9e29-35a9d8f1db07
OPTION_2: It removes the need to split documents before indexing them
OPTION_3_ID: 768d69e3-fbc9-43be-a85f-e3b55f566de0
OPTION_3: It is the only framework capable of loading PDF files
OPTION_4_ID: ac415ce8-6643-478f-b269-00c1cdb31a9d
OPTION_4: It directly increases the LLM's context window size
CORRECT_OPTION: OPTION_1
EXPLANATION: LangChain is used because it simplifies development by offering a modular, standardized way to connect LLMs with external data sources, not because it removes splitting, uniquely loads PDFs, or expands context windows.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: RAG Indexing
CONCEPT: understanding_rag_indexing_steps
QUESTION_ID: 6a74f96b-63e4-4649-89a4-f1dd7ea391ec
QUESTION_KEY: rag_indexing_embed_store_02
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: How does the `Embed` step differ from the `Store` step during RAG indexing?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_embed_store_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 3fa1fd07-155c-4b0d-b3c4-0bedec4e91fd
OPTION_1: Embed retrieves relevant paragraphs for a query, while Store augments the query with document content
OPTION_2_ID: 4c481e76-b735-46a6-8077-69940dbb4d88
OPTION_2: Embed converts document sections into embeddings, while Store places those embeddings into a searchable index for retrieval
OPTION_3_ID: 2541eecd-3595-4c6c-ad70-7d3ec011e232
OPTION_3: Embed breaks documents into smaller structured sections, while Store ingests documents from their source
OPTION_4_ID: 60b3fd86-ef04-4557-8bfa-331a4c8274c5
OPTION_4: Embed generates the final answer, while Store organizes documents by subject on shelves
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because embedding converts document sections into vector representations, while storing saves those embeddings in a searchable index so they can be retrieved efficiently later; the other options describe the Split, Load, or Generation steps instead.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Document Splitting
CONCEPT: advantages_of_document_splitting
QUESTION_ID: d2bbf879-e912-4597-bfc5-394fb18ccd69
QUESTION_KEY: splitting_retrieval_accuracy_05
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why does splitting large documents into smaller chunks improve retrieval accuracy in a RAG pipeline?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_splitting_retrieval_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c373a568-a7aa-4b56-9adc-63eaddc48756
OPTION_1: Smaller chunks reduce the size of the searchable index
OPTION_2_ID: 223bc536-33d3-4093-8fbe-3cb0b12ca53c
OPTION_2: Smaller chunks help the retriever match focused, coherent sections
OPTION_3_ID: b73eb597-ecff-45f1-b69e-e8dd61c4a765
OPTION_3: Smaller chunks let the LLM skip embedding each section
OPTION_4_ID: 4515ad2e-841a-4217-8ab8-55dcb57cbb21
OPTION_4: Smaller chunks make the document loader read pages faster
CORRECT_OPTION: OPTION_2
EXPLANATION: Option 2 is correct because splitting improves retrieval accuracy by producing focused, semantically coherent sections that the retriever can match against a query more precisely than long multi-topic pages; the other options describe unrelated effects on storage, embedding, or loading.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Configuring Text Splitters
CONCEPT: configuring_chunk_size_overlap
QUESTION_ID: f0bb4e98-5e90-4354-ab98-d6898c3a5596
QUESTION_KEY: chunk_overlap_purpose_08
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In the configuration below, what is the purpose of setting `chunk_overlap=200` alongside `chunk_size=1000`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_chunk_overlap_purpose
CODE: text_splitter = RecursiveCharacterTextSplitter(
  chunk_size=1000,
  chunk_overlap=200,
)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: bd7361f8-cb27-43c5-8fdb-6aac1b0bb1b5
OPTION_1: It restricts every chunk to a maximum of 200 characters
OPTION_2_ID: b896598b-4895-42e3-9a67-cd293196b10b
OPTION_2: It defines how many pages merge into a single chunk
OPTION_3_ID: 524c8d96-d5cb-4a30-bf9e-34669f75a931
OPTION_3: It reduces total chunk count by merging shorter chunks
OPTION_4_ID: 2df4b443-a6f4-4204-ba66-bec57be11f25
OPTION_4: It makes adjacent chunks share 200 overlapping characters
CORRECT_OPTION: OPTION_4
EXPLANATION: Option 4 is correct because chunk_overlap=200 makes consecutive 1000-character chunks share 200 characters at their boundaries so context is not lost between splits, rather than limiting chunk size, merging pages, or reducing the chunk count.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Frameworks for Building RAG Applications
SUB_TOPIC: Choosing LangChain
CONCEPT: identifying_rag_frameworks
QUESTION_ID: 665a9608-e722-40f5-9fe9-5a9284c8c445
QUESTION_KEY: rag_framework_choice_01_v2
BASE_QUESTION_KEYS: rag_framework_choice_01
QUESTION_TEXT: What benefit of LangChain led to its selection for building the DocuChat application?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_rag_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 991e3ac5-fec3-41ee-a44b-983f55486d52
OPTION_1: A modular, standardized way to connect LLMs with data sources
OPTION_2_ID: b2de0a4b-ed58-4a80-a8f6-363c32bc6382
OPTION_2: Faster embedding generation than other RAG frameworks
OPTION_3_ID: 29f7ee16-f564-45be-a8a0-d651febc7f2c
OPTION_3: Exclusive support for loading PDF documents
OPTION_4_ID: 0642a3fd-5d23-403a-82bf-801ede5ef979
OPTION_4: Automatic expansion of the LLM's context window
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct because LangChain simplifies development by offering a modular, standardized way to connect LLMs with external data sources; the other options describe capabilities not attributed to LangChain in the material.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Frameworks for Building RAG Applications
SUB_TOPIC: Choosing LangChain
CONCEPT: identifying_rag_frameworks
QUESTION_ID: 14c1a8f7-d9c3-4629-bb78-23abc79c7c2f
QUESTION_KEY: rag_framework_choice_01_fill
BASE_QUESTION_KEYS: rag_framework_choice_01
QUESTION_TEXT: LangChain was chosen for DocuChat because it offers a \_\_\_\_\_\_\_ way to connect LLMs with external data sources.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_rag_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 45a3e1f2-d261-4c27-a3b4-11d708cc26dd
OPTION_1: modular, standardized
OPTION_2_ID: 90f7fa73-6d82-4778-86f1-1e2e3b29eac0
OPTION_2: unstructured, adhoc
OPTION_3_ID: 67c6b80b-83be-400a-89c3-1bc70e937483
OPTION_3: proprietary, closed
OPTION_4_ID: 3a9931d0-205f-4b4f-8063-d246a28bc945
OPTION_4: manual, sequential
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct fill-in is "modular, standardized" since LangChain provides a modular, standardized way to connect LLMs with external data sources, which is why it was chosen.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Frameworks for Building RAG Applications
SUB_TOPIC: Choosing LangChain
CONCEPT: identifying_rag_frameworks
QUESTION_ID: 939cc1c3-b923-4394-84a0-c5652c5ece6b
QUESTION_KEY: rag_framework_choice_01_tf_true
BASE_QUESTION_KEYS: rag_framework_choice_01
QUESTION_TEXT: LangChain simplifies RAG development by providing a modular, standardized way to connect LLMs with external data sources.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_rag_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b4cfa8ec-6bf4-404e-bf79-3461df6424e6
OPTION_1: True
OPTION_2_ID: beeaf46d-1cd1-4587-a31c-1f135af33c06
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is True because the material states LangChain simplifies development by providing a modular, standardized way to connect LLMs with external data sources.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Frameworks for Building RAG Applications
SUB_TOPIC: Choosing LangChain
CONCEPT: identifying_rag_frameworks
QUESTION_ID: 232d6ca6-054a-41b4-9598-8eccaf4fd9d4
QUESTION_KEY: rag_framework_choice_01_tf_false
BASE_QUESTION_KEYS: rag_framework_choice_01
QUESTION_TEXT: LangChain was chosen for DocuChat because it is the only framework capable of loading PDF files.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_rag_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f9cc11d3-c7ca-4ce5-9575-74bc1f1a60b0
OPTION_1: True
OPTION_2_ID: 144a336c-06dc-40fe-8b26-7f8d017306fd
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is False because LangChain was chosen for offering a modular, standardized way to connect LLMs with data sources, not for exclusive PDF-loading ability.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Frameworks for Building RAG Applications
SUB_TOPIC: Choosing LangChain
CONCEPT: identifying_rag_frameworks
QUESTION_ID: 8d68294a-40ba-4c75-aded-8aff8e763175
QUESTION_KEY: rag_framework_choice_01_sb_two
BASE_QUESTION_KEYS: rag_framework_choice_01
QUESTION_TEXT: Statement I: LangChain provides a modular, standardized way to connect LLMs with external data sources. Statement II: LangChain was chosen because it eliminates the need to split documents. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_rag_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8eb02740-945d-4e15-9aec-161638a5d8b1
OPTION_1: Only Statement I
OPTION_2_ID: 82012b5a-d5b6-4ac0-a235-1ffa0cd4bcfe
OPTION_2: Only Statement II
OPTION_3_ID: 68542d53-a580-4444-ab86-f70d304acaa4
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 5d45ec57-3dc5-4fb9-b0e7-457c27be412a
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because LangChain's modular, standardized data-connection ability is the stated reason for its choice; splitting is a separate indexing step, not a LangChain selection reason.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Frameworks for Building RAG Applications
SUB_TOPIC: Choosing LangChain
CONCEPT: identifying_rag_frameworks
QUESTION_ID: f006c593-e4be-4ee2-94a6-e47fa4c19a4f
QUESTION_KEY: rag_framework_choice_01_multi
BASE_QUESTION_KEYS: rag_framework_choice_01
QUESTION_TEXT: Which frameworks are mentioned in the material for building RAG applications?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_rag_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 8c59eb61-c1d6-404d-a12c-c3e50f87871e
OPTION_1: LangChain
OPTION_2_ID: b0ba7c2e-cba0-421b-99d7-761895e8ab65
OPTION_2: LlamaIndex
OPTION_3_ID: ff95203d-65aa-4079-b9c3-aa078fba34e8
OPTION_3: Haystack
OPTION_4_ID: 580b6c69-b9a1-45d3-ac37-d377d54981c7
OPTION_4: PyTorch
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: LangChain, LlamaIndex, and Haystack are all listed as frameworks for building RAG applications; PyTorch is not mentioned as one of these frameworks.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Frameworks for Building RAG Applications
SUB_TOPIC: Choosing LangChain
CONCEPT: identifying_rag_frameworks
QUESTION_ID: f7d1c5f3-c154-426f-a394-f79a71dbdef8
QUESTION_KEY: rag_framework_choice_01_all
BASE_QUESTION_KEYS: rag_framework_choice_01
QUESTION_TEXT: Which of the following statements about LangChain are true per the material?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_rag_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: bf1d40ba-79ca-4f11-8c52-6f1afd96d042
OPTION_1: It provides a modular, standardized way to connect LLMs with data sources
OPTION_2_ID: 1bdd0249-d3b9-423f-b274-546ce612c1d7
OPTION_2: It offers over 100 Document Loaders for various file formats and sources
OPTION_3_ID: 90a32ad6-55b3-4800-a594-9a4c36c59870
OPTION_3: It provides Text Splitters such as RecursiveCharacterTextSplitter
OPTION_4_ID: 467db16c-6c38-466c-a33a-d1823b252f41
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct since LangChain provides a modular, standardized connection method, over 100 Document Loaders, and Text Splitters like RecursiveCharacterTextSplitter.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Frameworks for Building RAG Applications
SUB_TOPIC: Choosing LangChain
CONCEPT: identifying_rag_frameworks
QUESTION_ID: dba14d27-3605-4cc0-b94d-c465a50af995
QUESTION_KEY: rag_framework_choice_01_none
BASE_QUESTION_KEYS: rag_framework_choice_01
QUESTION_TEXT: Which of the following correctly explains why LangChain was chosen for DocuChat?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identifying_rag_frameworks
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 41c0ec80-eac1-49f4-8b3c-65fa89c6fbce
OPTION_1: It removes the need to split documents before indexing them
OPTION_2_ID: fefd6d14-9d85-40c5-b346-fef0776ec89e
OPTION_2: It is the only framework capable of loading PDF files
OPTION_3_ID: 23acfb96-130a-4948-8f94-fd98bc89c840
OPTION_3: It directly increases the LLM's context window size
OPTION_4_ID: a8ca2acb-fd69-47fb-b203-f41bcb60b83a
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the options are correct because LangChain was actually chosen for providing a modular, standardized way to connect LLMs with external data sources, not for these reasons.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: RAG Indexing
CONCEPT: understanding_rag_indexing_steps
QUESTION_ID: f485a0ae-3f88-411e-ba6f-2f406b31419a
QUESTION_KEY: rag_indexing_embed_store_02_v2
BASE_QUESTION_KEYS: rag_indexing_embed_store_02
QUESTION_TEXT: Which statement correctly contrasts the `Embed` step with the `Store` step in RAG indexing?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_embed_store_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 73845aeb-7648-44dc-bedb-718fa2e88cc1
OPTION_1: Embed creates embeddings, Store places them in a searchable index
OPTION_2_ID: cc50ecef-690e-485e-adc6-29878d9934b9
OPTION_2: Embed organizes documents by subject, Store loads them from source
OPTION_3_ID: e5aa1575-8141-4e8d-a0c0-9ac5329767d8
OPTION_3: Embed retrieves relevant paragraphs, Store generates final answers
OPTION_4_ID: 8bd01783-1ded-4130-9295-69dd5bb5fbcd
OPTION_4: Embed splits documents into sections, Store converts them to embeddings
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because the Embed step converts document sections into embeddings, while the Store step places those embeddings into a searchable index for retrieval; the other options mix in the Load, Split, or Generation steps instead.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: RAG Indexing
CONCEPT: understanding_rag_indexing_steps
QUESTION_ID: 79b9b401-14ad-48cf-8ad2-7471aa4615dc
QUESTION_KEY: rag_indexing_embed_store_02_fill
BASE_QUESTION_KEYS: rag_indexing_embed_store_02
QUESTION_TEXT: During RAG indexing, the \_\_\_\_\_\_\_ step converts document sections into embeddings, before the Store step saves them in a searchable index.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_embed_store_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: df6362ef-4224-4244-9e00-3299cb868df4
OPTION_1: Load
OPTION_2_ID: ec4207b8-f1e1-4e37-bb56-b66cc035dddf
OPTION_2: Split
OPTION_3_ID: f9b8c8e9-f547-457a-86cb-c64a048058ab
OPTION_3: Embed
OPTION_4_ID: ecd18722-538b-455d-bebe-6a1396a859d6
OPTION_4: Retrieval and Generation
CORRECT_OPTION: OPTION_3
EXPLANATION: Embed is correct because it is the step that converts document sections into embeddings, which are then handed to the Store step for indexing.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: RAG Indexing
CONCEPT: understanding_rag_indexing_steps
QUESTION_ID: 399c9e57-bf49-4056-8051-9607213bf67e
QUESTION_KEY: rag_indexing_embed_store_02_tf_true
BASE_QUESTION_KEYS: rag_indexing_embed_store_02
QUESTION_TEXT: The Store step saves embeddings in a searchable index for efficient retrieval.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_embed_store_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 208761e4-453f-489c-860d-0a46d862f3f7
OPTION_1: True
OPTION_2_ID: 5ac17117-e9c6-4299-b08f-23a0a5d36554
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is True because the Store step stores embeddings in a searchable index so relevant information can be retrieved efficiently.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: RAG Indexing
CONCEPT: understanding_rag_indexing_steps
QUESTION_ID: bd2e1b8b-523b-4d53-852a-17ab02ea3fdd
QUESTION_KEY: rag_indexing_embed_store_02_tf_false
BASE_QUESTION_KEYS: rag_indexing_embed_store_02
QUESTION_TEXT: The Embed step places document embeddings into a searchable index for retrieval.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_embed_store_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ca76eb9f-0852-4abe-bb1b-ba87fa4c017a
OPTION_1: True
OPTION_2_ID: 12dee01a-a408-4e9c-b17c-1a88ac07826f
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is False because placing embeddings into a searchable index is the job of the Store step, while Embed only converts sections into embeddings.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: RAG Indexing
CONCEPT: understanding_rag_indexing_steps
QUESTION_ID: 4e64a97e-f9d9-4121-895d-c086e9e385c6
QUESTION_KEY: rag_indexing_embed_store_02_sb_two
BASE_QUESTION_KEYS: rag_indexing_embed_store_02
QUESTION_TEXT: Statement I: The Embed step converts document sections into embeddings. Statement II: The Store step converts document sections into embeddings. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_embed_store_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f45d74cb-7fe1-4071-8e71-941f07c0ff7d
OPTION_1: Only Statement I
OPTION_2_ID: 8e875a04-ce3a-42ad-a9db-f78115927680
OPTION_2: Only Statement II
OPTION_3_ID: 72fe8610-8970-4156-9f23-d1f8403ec38f
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 402d9e75-156c-461d-b334-9669369c55c6
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because converting document sections into embeddings is the Embed step's role, while the Store step places already-created embeddings into a searchable index.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: RAG Indexing
CONCEPT: understanding_rag_indexing_steps
QUESTION_ID: 21d70c5b-621a-4715-b168-12edb79c9c77
QUESTION_KEY: rag_indexing_embed_store_02_multi
BASE_QUESTION_KEYS: rag_indexing_embed_store_02
QUESTION_TEXT: Which of the following statements about the Embed and Store steps in RAG indexing are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_embed_store_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 1c89df5e-cadd-4a4f-96f6-335be4e2e67d
OPTION_1: The Embed step converts document sections into embeddings
OPTION_2_ID: 7e247367-7712-4bc9-b9c8-d84f8b6b1cfb
OPTION_2: The Store step places embeddings into a searchable index
OPTION_3_ID: 58095a8e-b402-4a91-9870-a0e87e4956c8
OPTION_3: The Embed step ingests documents from various sources
OPTION_4_ID: 845a6ab9-dc02-4262-a64c-681b196f8a57
OPTION_4: The Store step breaks documents into smaller structured sections
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Options 1 and 2 are correct because Embed converts sections into embeddings and Store places those embeddings into a searchable index; ingesting documents describes Load and breaking documents into sections describes Split.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: RAG Indexing
CONCEPT: understanding_rag_indexing_steps
QUESTION_ID: b109032b-9aa1-44ca-b42d-ca6713573580
QUESTION_KEY: rag_indexing_embed_store_02_all
BASE_QUESTION_KEYS: rag_indexing_embed_store_02
QUESTION_TEXT: Which of the following statements about the Embed and Store steps in RAG indexing are true?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_embed_store_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7eb69f0b-1e68-45b8-84ed-9957365c2222
OPTION_1: Embed step converts document sections into embeddings
OPTION_2_ID: 68b1d7e6-6253-4f34-a45c-95a368578a20
OPTION_2: Store step places embeddings into a searchable index
OPTION_3_ID: 0f396c3a-b079-4070-b574-7e8afaa2d42c
OPTION_3: Store step allows indexed data to be retrieved efficiently
OPTION_4_ID: a1f7c328-06d9-477f-ac79-371680d919a9
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because Embed converts sections into embeddings, and Store both places embeddings into a searchable index and enables efficient retrieval of that indexed data.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: RAG Indexing
CONCEPT: understanding_rag_indexing_steps
QUESTION_ID: 154d944f-b81a-4525-a133-b1f8f795d31a
QUESTION_KEY: rag_indexing_embed_store_02_none
BASE_QUESTION_KEYS: rag_indexing_embed_store_02
QUESTION_TEXT: Which of the following correctly describes the Embed or Store step in RAG indexing?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_embed_store_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 51b1f8ea-fce8-4448-a9db-168e71d87537
OPTION_1: Embed step ingests documents from various sources
OPTION_2_ID: 5f82d2c7-1f48-41aa-b308-fbd5b422fbe4
OPTION_2: Store step breaks documents into structured sections
OPTION_3_ID: 5c8d8289-1f9b-478b-b609-82cd0e39b2de
OPTION_3: Embed step generates the final answer to a query
OPTION_4_ID: 05ce5c37-7176-417c-87fc-b3d75e98a552
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because ingesting documents describes Load, breaking documents into sections describes Split, and generating the final answer describes the Retrieval and Generation stage, not Embed or Store.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: RAG Indexing
CONCEPT: understanding_rag_indexing_steps
QUESTION_ID: 0c415566-1d62-41e5-b0bb-c1a7c2e3355e
QUESTION_KEY: rag_indexing_embed_store_02_match
BASE_QUESTION_KEYS: rag_indexing_embed_store_02
QUESTION_TEXT: Match the indexing step in List I with its correct action in List II. List I: A. Load, B. Split, C. Embed, D. Store. List II: 1. Ingest documents from various sources, 2. Break documents into smaller structured sections, 3. Convert document sections into embeddings, 4. Place embeddings into a searchable index for retrieval.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: distinguish_embed_store_steps
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ee0f3ae8-9bf6-478f-aa02-05aea85325cd
OPTION_1: A-1, B-2, C-3, D-4
OPTION_2_ID: 2f7ef254-2a7a-4af2-94be-139096a04b5a
OPTION_2: A-2, B-1, C-4, D-3
OPTION_3_ID: 23a947d1-0f05-4835-adfd-b1da2d62d962
OPTION_3: A-3, B-4, C-1, D-2
OPTION_4_ID: 0ae558cf-01b0-4565-9b6b-21018cd516e7
OPTION_4: A-4, B-3, C-2, D-1
CORRECT_OPTION: OPTION_1
EXPLANATION: A-1, B-2, C-3, D-4 is correct because Load ingests documents, Split breaks them into structured sections, Embed converts sections into embeddings, and Store places embeddings into a searchable index.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Document Splitting
CONCEPT: advantages_of_document_splitting
QUESTION_ID: 7a542f00-7029-4de9-9760-47a0bee16e50
QUESTION_KEY: splitting_retrieval_accuracy_05_v2
BASE_QUESTION_KEYS: splitting_retrieval_accuracy_05
QUESTION_TEXT: What characteristic of a split chunk helps a RAG retriever match it precisely to a query?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_splitting_retrieval_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 36b804b7-0597-4d25-8bab-694da980174b
OPTION_1: Being a focused, semantically coherent unit of text
OPTION_2_ID: 6d36d407-a246-4a33-b1eb-379f50947f60
OPTION_2: Being automatically translated into another language
OPTION_3_ID: 2e344d50-36a5-41ea-9e9c-8437a76f3a5b
OPTION_3: Being stored on a separate physical server
OPTION_4_ID: 273ab1aa-a033-4533-a139-baf5f3dd8645
OPTION_4: Skipping the embedding step entirely
CORRECT_OPTION: OPTION_1
EXPLANATION: Option 1 is correct because a split chunk that is a focused, semantically coherent unit of text is easier for the retriever to match against a query, which is how splitting improves retrieval accuracy; the other options describe unrelated or unmentioned effects.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Document Splitting
CONCEPT: advantages_of_document_splitting
QUESTION_ID: 4ec4b02a-4539-45a1-8e6c-1ee280335de5
QUESTION_KEY: splitting_retrieval_accuracy_05_fill
BASE_QUESTION_KEYS: splitting_retrieval_accuracy_05
QUESTION_TEXT: Splitting documents into smaller chunks improves retrieval accuracy because it produces \_\_\_\_\_\_\_ sections that a retriever can match more precisely to a query.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_splitting_retrieval_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0504756a-5de4-4626-9e4d-36ebeed22a96
OPTION_1: focused and coherent
OPTION_2_ID: 5ee3f592-77b6-4ae0-87f7-458f102509a3
OPTION_2: longer and unrelated
OPTION_3_ID: 914c049f-29e6-4d6a-88c5-e4d371bc6a16
OPTION_3: randomly ordered
OPTION_4_ID: a582b96b-b069-4da6-9b97-51dc63c02b23
OPTION_4: encrypted and hidden
CORRECT_OPTION: OPTION_1
EXPLANATION: The blank should read "focused and coherent" because splitting produces smaller, semantically coherent sections that the retriever can match precisely against a query, which is exactly why retrieval accuracy improves.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Document Splitting
CONCEPT: advantages_of_document_splitting
QUESTION_ID: c062ff90-fb4e-4144-8675-e0e959d7fd11
QUESTION_KEY: splitting_retrieval_accuracy_05_tf_true
BASE_QUESTION_KEYS: splitting_retrieval_accuracy_05
QUESTION_TEXT: Splitting documents into smaller, coherent chunks improves retrieval accuracy by letting the retriever match focused sections to a query.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_splitting_retrieval_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f9fb8ce0-2630-45ce-8c37-e10c8b0bbc22
OPTION_1: True
OPTION_2_ID: f1af69c4-1f84-4a8a-90ab-ea71b37d7dfb
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because splitting breaks large documents into smaller, focused pieces so the retriever can effectively find relevant information, which directly improves retrieval accuracy.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Document Splitting
CONCEPT: advantages_of_document_splitting
QUESTION_ID: 81edcfb0-c850-4534-aa76-8f729fb1521b
QUESTION_KEY: splitting_retrieval_accuracy_05_tf_false
BASE_QUESTION_KEYS: splitting_retrieval_accuracy_05
QUESTION_TEXT: Splitting documents into smaller chunks improves retrieval accuracy because it makes the document loader read PDF pages faster.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_splitting_retrieval_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 873bbd6d-cd4e-49ad-b0c6-fae1a98c1765
OPTION_1: True
OPTION_2_ID: af501068-b95a-4ca1-b1d9-a5bf3f09bb71
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because retrieval accuracy improves due to smaller chunks being focused, semantically coherent sections that match queries precisely, not because the loader reads pages faster, which is an unrelated loading step.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Document Splitting
CONCEPT: advantages_of_document_splitting
QUESTION_ID: 0c935d2d-964a-4bfb-a738-57f1b0748893
QUESTION_KEY: splitting_retrieval_accuracy_05_sb_two
BASE_QUESTION_KEYS: splitting_retrieval_accuracy_05
QUESTION_TEXT: Statement I: Splitting produces focused, semantically coherent chunks that a retriever can match precisely to a query. Statement II: Splitting improves retrieval accuracy by reducing the size of the searchable index. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_splitting_retrieval_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 99a95aff-5616-4a86-9786-0a0dec6fdc5f
OPTION_1: Only Statement I
OPTION_2_ID: cd9f61ea-c489-401d-94ad-eab0f77ca4bc
OPTION_2: Only Statement II
OPTION_3_ID: 4dfc16af-7c4f-4c96-a762-9634c4a1baf1
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: df813864-ead9-44aa-bb21-24fed756b486
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because retrieval accuracy improves through focused, coherent chunks that match queries precisely; index size reduction is not the stated reason for improved retrieval accuracy.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Document Splitting
CONCEPT: advantages_of_document_splitting
QUESTION_ID: 019149fb-bde2-4557-8422-c5c9b5066f26
QUESTION_KEY: splitting_retrieval_accuracy_05_multi
BASE_QUESTION_KEYS: splitting_retrieval_accuracy_05
QUESTION_TEXT: Which of the following help explain why splitting improves retrieval accuracy in a RAG pipeline?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_splitting_retrieval_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 47922a8e-40e2-4da2-a294-b0784d50c469
OPTION_1: Smaller chunks help the retriever match focused, coherent sections
OPTION_2_ID: 3709138b-ea61-4ab8-a64c-5530670d1cac
OPTION_2: Splitting preserves semantic coherence by respecting natural text boundaries
OPTION_3_ID: d9f583d2-cb80-404f-9688-f6888e445acc
OPTION_3: Splitting reduces the size of the searchable index
OPTION_4_ID: d724ce5f-0816-4c2a-9c11-37e7a36ca47c
OPTION_4: Splitting lets the LLM skip embedding each section
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: Options 1 and 2 are correct because focused, coherent sections and preserved semantic coherence from respecting natural boundaries both help the retriever match relevant chunks precisely; index size and skipping embedding are not stated reasons.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Document Splitting
CONCEPT: advantages_of_document_splitting
QUESTION_ID: 41abb3c4-f546-474c-9741-335c2279c6d1
QUESTION_KEY: splitting_retrieval_accuracy_05_all
BASE_QUESTION_KEYS: splitting_retrieval_accuracy_05
QUESTION_TEXT: Which of the following is an advantage of splitting large documents into smaller chunks?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_splitting_retrieval_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 85ed1c7d-5471-4f41-bb33-a1155ed2f408
OPTION_1: It helps respect the LLM's limited context window size
OPTION_2_ID: 1555a0ac-6536-410b-bcd4-e58f6fb60105
OPTION_2: It helps preserve semantic coherence by following natural text boundaries
OPTION_3_ID: c164bbdc-a05d-4082-ba8e-67ab050f4a0d
OPTION_3: It improves retrieval accuracy through focused, coherent sections
OPTION_4_ID: c3bf6717-d963-4f19-b5d1-45f245c35658
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because splitting respects context window limits, preserves semantic coherence, and improves retrieval accuracy, all of which are stated advantages of splitting documents.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Document Splitting
CONCEPT: advantages_of_document_splitting
QUESTION_ID: 1e92ac84-b1da-4791-84e0-8bfb9566d591
QUESTION_KEY: splitting_retrieval_accuracy_05_none
BASE_QUESTION_KEYS: splitting_retrieval_accuracy_05
QUESTION_TEXT: Which of the following explains why splitting documents into chunks improves retrieval accuracy?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_splitting_retrieval_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e3ca3694-1774-4155-859e-b5ec63e00c23
OPTION_1: It reduces the size of the searchable index
OPTION_2_ID: a08d9660-4a50-4a1a-a852-3c8304dff857
OPTION_2: It lets the LLM skip embedding each section
OPTION_3_ID: f46a987c-b0aa-4a42-8bb6-7b9be861bc3a
OPTION_3: It makes the document loader read pages faster
OPTION_4_ID: 2fada3f9-d34c-4587-ad90-dc89434ab525
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because retrieval accuracy actually improves through focused, semantically coherent chunks that match queries precisely, not through index size, skipped embedding, or faster loading.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Document Splitting
CONCEPT: advantages_of_document_splitting
QUESTION_ID: e683dbb2-8f39-42c4-9c45-8657be61ec64
QUESTION_KEY: splitting_retrieval_accuracy_05_match
BASE_QUESTION_KEYS: splitting_retrieval_accuracy_05
QUESTION_TEXT: Match each advantage of splitting in List I with its description in List II.\n\nList I\nA. Efficient Retrieval\nB. Semantic Coherence\nC. LLM Context Window Limits\n\nList II\n1. Smaller chunks respect the LLM's limited context window\n2. Splitting preserves meaning by respecting natural text boundaries\n3. Focused chunks let the retriever find relevant information quickly
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_splitting_retrieval_benefit
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: ff60884f-44b0-4864-9eda-3102b730b8dc
OPTION_1: A-3, B-2, C-1
OPTION_2_ID: 75f82d4e-efad-41c9-a675-46c42e739f9b
OPTION_2: A-1, B-3, C-2
OPTION_3_ID: 88f9d884-4e61-4138-aec4-8b357ba3f09c
OPTION_3: A-2, B-1, C-3
OPTION_4_ID: b80b9b3b-bfe2-48ef-95af-22c72af91256
OPTION_4: A-3, B-1, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: A-3, B-2, C-1 is correct because Efficient Retrieval means focused chunks let the retriever find information quickly, Semantic Coherence means splitting preserves meaning via natural boundaries, and LLM Context Window Limits means chunks respect the LLM's limited context window.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Configuring Text Splitters
CONCEPT: configuring_chunk_size_overlap
QUESTION_ID: b4427f28-63e2-46d0-865c-b329efc7f436
QUESTION_KEY: chunk_overlap_purpose_08_co
BASE_QUESTION_KEYS: chunk_overlap_purpose_08
QUESTION_TEXT: The given code simulates splitting a string into chunks using chunk_size and chunk_overlap values. What does it print?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_chunk_overlap_purpose
CODE: def split_into_chunks(text, chunk_size, chunk_overlap):
    chunks = []
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start = end - chunk_overlap
    return chunks
text = "ABCDEFGHIJKLMNOPQRST"
chunks = split_into_chunks(text, chunk_size=8, chunk_overlap=3)
print(chunks)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: e5a6f337-8082-4184-a8f4-9bde5c9f60e9
OPTION_1: ['ABCDEFGH', 'FGHIJKLM', 'KLMNOPQR', 'PQRST']
OPTION_2_ID: c722ce1d-7e45-479f-98cf-eb5714f86be9
OPTION_2: ['ABCDEFGH', 'IJKLMNOP', 'QRST']
OPTION_3_ID: 4fd81a14-7654-4642-a25d-ad1cbf4915cd
OPTION_3: ['ABCDEFGH', 'HIJKLMNO', 'OPQRST']
OPTION_4_ID: ee6e7ae8-f992-406e-b7b8-30d19d913d33
OPTION_4: ['ABCDEFG', 'GHIJKLM', 'LMNOPQR', 'PQRST']
CORRECT_OPTION: OPTION_1
EXPLANATION: Each new chunk starts 3 characters before the end of the previous 8-character chunk (start = end - chunk_overlap), so consecutive chunks share exactly 3 overlapping characters, producing ['ABCDEFGH', 'FGHIJKLM', 'KLMNOPQR', 'PQRST'].
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Configuring Text Splitters
CONCEPT: configuring_chunk_size_overlap
QUESTION_ID: ef64de9d-b3d2-4c76-83ab-86d387b05254
QUESTION_KEY: chunk_overlap_purpose_08_cotf
BASE_QUESTION_KEYS: chunk_overlap_purpose_08
QUESTION_TEXT: The given code produces exactly 4 chunks when executed. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_chunk_overlap_purpose
CODE: def split_into_chunks(text, chunk_size, chunk_overlap):
    chunks = []
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start = end - chunk_overlap
    return chunks
text = "ABCDEFGHIJKLMNOPQRST"
chunks = split_into_chunks(text, chunk_size=10, chunk_overlap=4)
print(chunks)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 15fdbb26-289c-4165-bb5a-374f13d896ce
OPTION_1: True
OPTION_2_ID: eac679f8-19c7-4892-8a72-c3e9ccc6cef1
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: With chunk_size=10 and chunk_overlap=4, the start index advances by 6 each time (start = end - chunk_overlap), producing chunks 'ABCDEFGHIJ', 'GHIJKLMNOP', 'MNOPQRST', and 'ST' — a total of 4 chunks.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Configuring Text Splitters
CONCEPT: configuring_chunk_size_overlap
QUESTION_ID: f95f3e9e-860b-4e2c-98a8-88f53816e87d
QUESTION_KEY: chunk_overlap_purpose_08_cerr
BASE_QUESTION_KEYS: chunk_overlap_purpose_08
QUESTION_TEXT: The given code is intended to split text into overlapping chunks but contains an error in how chunk_size and chunk_overlap are configured. What is the error?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_chunk_overlap_purpose
CODE: def split_into_chunks(text, chunk_size, chunk_overlap):
    chunks = []
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start = end - chunk_overlap
    return chunks
text = "ABCDEFGHIJKLMNOPQRST"
chunks = split_into_chunks(text, chunk_size=5, chunk_overlap=5)
print(chunks)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: f8db6ecd-2634-4981-8e95-24a6ec68eee0
OPTION_1: chunk_overlap is set equal to chunk_size, so the start index never advances and the loop keeps producing the same chunk indefinitely
OPTION_2_ID: 10502bdb-eccb-475f-89d7-21d5bbdb1594
OPTION_2: chunk_size is set smaller than chunk_overlap, so chunks only overlap near the end of the text
OPTION_3_ID: 09aba26a-a325-49bf-8a41-a196d84d397a
OPTION_3: text contains fewer characters than chunk_size, so no chunks can be created
OPTION_4_ID: 5cd9404b-a8ca-4eed-bf3d-9868359507ba
OPTION_4: chunk_overlap is negative, so consecutive chunks skip characters instead of overlapping
CORRECT_OPTION: OPTION_1
EXPLANATION: Since start = end - chunk_overlap and chunk_overlap equals chunk_size, start stays the same value on every iteration, so the loop never progresses through the text and keeps generating the same chunk without end.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Configuring Text Splitters
CONCEPT: configuring_chunk_size_overlap
QUESTION_ID: 807237de-c52a-430f-8712-c734026f9a7b
QUESTION_KEY: chunk_overlap_purpose_08_cfix
BASE_QUESTION_KEYS: chunk_overlap_purpose_08
QUESTION_TEXT: The given code fails to progress through the text because of how chunk_size and chunk_overlap are configured. What is the minimal fix?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_chunk_overlap_purpose
CODE: def split_into_chunks(text, chunk_size, chunk_overlap):
    chunks = []
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start = end - chunk_overlap
    return chunks
text = "ABCDEFGHIJKLMNOPQRST"
chunks = split_into_chunks(text, chunk_size=5, chunk_overlap=5)
print(chunks)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: cb849a46-9e12-47f3-b48e-dd9f00eb1250
OPTION_1: Change chunk_overlap to a value smaller than chunk_size, such as 2, so the start index advances on each iteration
OPTION_2_ID: c9cf85ba-dbb3-411b-bc64-2da732c50d92
OPTION_2: Change chunk_size to a value larger than the length of text so only one chunk is produced
OPTION_3_ID: 522903f4-1ce0-4b33-b19e-7dfce0ec88d6
OPTION_3: Replace the while loop with a for loop that iterates over the text once
OPTION_4_ID: cdc6820a-84cc-477f-bb4a-9d1810247a02
OPTION_4: Set chunk_overlap to 0 while also reversing the text before splitting
CORRECT_OPTION: OPTION_1
EXPLANATION: Making chunk_overlap smaller than chunk_size ensures start = end - chunk_overlap always increases, letting the loop move forward through the text while still sharing a defined number of characters between consecutive chunks.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Configuring Text Splitters
CONCEPT: configuring_chunk_size_overlap
QUESTION_ID: c1f1572b-a37a-41e9-bb2e-2b5fa2459979
QUESTION_KEY: chunk_overlap_purpose_08_cfun
BASE_QUESTION_KEYS: chunk_overlap_purpose_08
QUESTION_TEXT: What does the given code snippet as a whole accomplish?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_chunk_overlap_purpose
CODE: def split_into_chunks(text, chunk_size, chunk_overlap):
    chunks = []
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start = end - chunk_overlap
    return chunks
text = "ABCDEFGHIJKLMNOPQRST"
chunks = split_into_chunks(text, chunk_size=8, chunk_overlap=3)
print(chunks)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 99d1a1d1-921f-49ad-9452-59a70aad93ea
OPTION_1: It breaks the input text into fixed-size chunks that share a defined number of overlapping characters at their boundaries, mirroring how chunk_size and chunk_overlap configure a text splitter
OPTION_2_ID: 1a702468-3d42-481f-9c49-87eacbd0f905
OPTION_2: It removes duplicate characters from the text before storing it in a searchable index
OPTION_3_ID: 39e0e2e7-1e89-47d2-aae1-649cdb7cfd47
OPTION_3: It merges the entire text into a single embedding vector for retrieval
OPTION_4_ID: 50e9c89b-49c6-46e7-a143-450983ab4151
OPTION_4: It counts how many times each character appears in the text and stores the frequencies
CORRECT_OPTION: OPTION_1
EXPLANATION: The function repeatedly slices text into chunk_size-length pieces while moving the start position back by chunk_overlap each time, which is exactly how chunk_size and chunk_overlap work together to create overlapping chunks for retrieval.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Building DocuChat Application
SUB_TOPIC: Configuring Text Splitters
CONCEPT: configuring_chunk_size_overlap
QUESTION_ID: d1a862a1-7b7f-4485-8fe6-a1033cf03a56
QUESTION_KEY: chunk_overlap_purpose_08_clogic
BASE_QUESTION_KEYS: chunk_overlap_purpose_08
QUESTION_TEXT: In the given code, what does the statement `start = end - chunk_overlap` inside the loop control?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: explain_chunk_overlap_purpose
CODE: def split_into_chunks(text, chunk_size, chunk_overlap):
    chunks = []
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start = end - chunk_overlap
    return chunks
text = "ABCDEFGHIJKLMNOPQRST"
chunks = split_into_chunks(text, chunk_size=8, chunk_overlap=3)
print(chunks)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 08cc09ed-3aac-4cd4-9f77-79a5a2f52cb9
OPTION_1: It moves the starting position of the next chunk backward from the end of the current chunk by chunk_overlap characters, so consecutive chunks share overlapping text
OPTION_2_ID: f670960f-ff92-423f-bfc5-396a363a94c3
OPTION_2: It moves the starting position of the next chunk forward past the end of the current chunk by chunk_overlap characters, so consecutive chunks skip text
OPTION_3_ID: 9b646ee2-fa48-4299-8883-c78a4eb6b2e8
OPTION_3: It resets the starting position to zero after every chunk, restarting the chunking from the beginning of the text
OPTION_4_ID: 05a3dcc4-98b6-4e9b-b85b-93c82dca4717
OPTION_4: It increases chunk_size for the next iteration by chunk_overlap characters, making later chunks longer
CORRECT_OPTION: OPTION_1
EXPLANATION: Subtracting chunk_overlap from end pulls the next start position back within the current chunk, causing the next chunk to begin chunk_overlap characters before the previous chunk ended, which is how overlap between chunks is created.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
