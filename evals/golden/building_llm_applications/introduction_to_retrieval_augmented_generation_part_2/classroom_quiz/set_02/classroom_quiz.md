TOPIC: Retrieving Relevant Chunks
SUB_TOPIC: How Do We Find Relevant Chunks
CONCEPT: understanding_chunk_retrieval_process
QUESTION_ID: 374b183d-88c7-4ab4-b9d4-c266f7010bec
QUESTION_KEY: chunk_retrieval_process_seq_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What is the correct sequence of steps when a user's question is used to retrieve relevant chunks from a vector store?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_chunk_retrieval_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: aadc047f-ceab-45d3-8fdf-56212c1c26da
OPTION_1: Question converted to embedding → text chunks returned → embeddings compared → similar chunks identified
OPTION_2_ID: b2c6024e-0869-4454-8eca-18c3dc40b22d
OPTION_2: Question converted to embedding → embedding compared with stored embeddings → similar embeddings identified → corresponding text chunks returned
OPTION_3_ID: 7fbf56a6-0db6-4a29-9570-b668918be1b4
OPTION_3: Text chunks retrieved → converted to embeddings → compared with question → answer generated
OPTION_4_ID: ee02dfcf-1fd3-490a-99c2-ced4ecba22b0
OPTION_4: Question compared with text chunks → embeddings generated → similar chunks identified → embeddings returned
CORRECT_OPTION: OPTION_2
EXPLANATION: The retrieval process converts the user question into an embedding, compares it against stored embeddings, identifies similar ones, and returns the corresponding text chunks.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Similarity Scoring
CONCEPT: explaining_cosine_similarity
QUESTION_ID: 01a4bbe8-bc1f-49c0-8ef1-e07714f33e0f
QUESTION_KEY: cosine_similarity_score_meaning_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: A retriever computes cosine similarity between a query vector and two chunk vectors: `0.85` for Chunk A and `-0.20` for Chunk B. Which chunk is more relevant to the query, and why?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpret_cosine_similarity_scores
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b77ecfcb-4cb3-4a61-864e-aa07fa14028e
OPTION_1: Chunk B, because negative scores indicate stronger semantic relevance
OPTION_2_ID: 5354bdf5-b62a-4d80-8640-2bacf35d646c
OPTION_2: Chunk A, because a score closer to `1.0` shows closer direction alignment
OPTION_3_ID: 78fad274-fa7b-4724-b28b-1bb05cc2dab2
OPTION_3: Chunk B, because negative scores always outrank positive scores
OPTION_4_ID: 6431c7ac-761e-4e5e-a337-bc9f522ef81b
OPTION_4: Neither, since cosine similarity cannot rank chunks by relevance
CORRECT_OPTION: OPTION_2
EXPLANATION: Chunk A is correct because a cosine similarity closer to `1.0` means its vector points in nearly the same direction as the query vector, indicating stronger semantic alignment, while a negative score like `-0.20` for Chunk B indicates an opposing meaning.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Retrieval Function
CONCEPT: using_similarity_search_method
QUESTION_ID: c89c3e4b-5a19-44d7-8836-90294fdb81ff
QUESTION_KEY: similarity_search_k_param_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In the function below, what does the parameter `k` control when calling `vector_store.similarity_search`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_similarity_search_k_parameter
CODE: def retrieve_context(query: str, k: int = 2):
  retrieved_docs = vector_store.similarity_search(query, k=k)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: a097e3fb-1a21-4898-8829-e71d0d0637ac
OPTION_1: The number of exact keyword matches required for a chunk to qualify
OPTION_2_ID: 52ddf554-e86c-4e8f-b822-7348222d8893
OPTION_2: The number of most similar chunks returned from the vector store
OPTION_3_ID: 00a60261-77d1-4497-aa60-ce85d0fe932f
OPTION_3: The minimum similarity score a chunk must reach to be considered
OPTION_4_ID: b7cf9728-840d-4369-984d-6c81a5e7278b
OPTION_4: The number of embeddings generated for the incoming query
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because passing `k=2` to `similarity_search` tells it to return the top 2 most similar chunks found in the vector store.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Generate answers using LLM
SUB_TOPIC: The LLM's Role
CONCEPT: understanding_llm_role_in_rag
QUESTION_ID: 610fa9f5-1780-48f1-a5c2-d26961aacc38
QUESTION_KEY: llm_role_synthesize_context_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Why are retrieved chunks alone not enough to answer a user's question, making the LLM's role necessary?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_llm_role_in_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 0bc08d0f-acdc-4737-82ba-d9b86f3145ba
OPTION_1: Because chunks are stored only as embeddings and cannot be displayed as text
OPTION_2_ID: 17da1bff-8194-4d0f-af00-bbae571ae5d8
OPTION_2: Because similarity scores must be recalculated before the answer is shown
OPTION_3_ID: f17b08bc-d6cb-4b40-85ab-8dba7e21f124
OPTION_3: Because raw retrieved text needs to be synthesized and explained in a natural, conversational way
OPTION_4_ID: 8dd49d29-1266-4c63-8198-05bfaf0fcf8d
OPTION_4: Because the vector store deletes chunks once they have been retrieved
CORRECT_OPTION: OPTION_3
EXPLANATION: Raw retrieved text needs to be synthesized, explained clearly, and made natural and conversational, which is why the LLM reads the context and question to generate the answer.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: LLM Response Generation
CONCEPT: invoking_llm_for_answers
QUESTION_ID: 258c1028-ba05-4822-a7c8-2b88668465d4
QUESTION_KEY: invoke_llm_grounded_context_01
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: In the function below, why does the `system_message` instruct the model to use only the provided context and not make up new information?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_grounded_response_generation
CODE: def docu_chat(user_query):
  context, source_docs = retrieve_context(user_query, k=2)
  system_message = f"""You are a helpful chatbot.
                     Use only the following pieces of context to answer the
                     question. Don't makeup any new information: {context} """
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 2ab4f020-af8e-4c67-9627-a8dcebf0a1b8
OPTION_1: To reduce the number of tokens sent to the embedding model
OPTION_2_ID: 83930fe8-5a53-4594-97d1-6d7fc640e086
OPTION_2: To increase the number of chunks the similarity search retrieves
OPTION_3_ID: d1721d36-478b-4565-964d-0e447f734afb
OPTION_3: To convert the retrieved chunks into new embeddings before invoking the model
OPTION_4_ID: d4def662-0e4e-40c5-a369-c26cfc7c581e
OPTION_4: To keep the model's answer grounded in the retrieved chunks rather than fabricated content
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 is correct because restricting the model to the retrieved `context` keeps its generated answer grounded in the actual chunks instead of inventing new information.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieving Relevant Chunks
SUB_TOPIC: How Do We Find Relevant Chunks
CONCEPT: understanding_chunk_retrieval_process
QUESTION_ID: 66d19b02-9d93-4d8e-9dfa-e2e2b737deea
QUESTION_KEY: chunk_retrieval_process_seq_01_v2
BASE_QUESTION_KEYS: chunk_retrieval_process_seq_01
QUESTION_TEXT: Which step directly follows comparing the question embedding with stored embeddings during chunk retrieval?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_chunk_retrieval_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b3cfe31f-7197-487f-9e72-b4e7dda59f60
OPTION_1: Similar embeddings are identified
OPTION_2_ID: 834b285f-13af-47a5-805d-f65049af382c
OPTION_2: Corresponding text chunks are returned
OPTION_3_ID: df3fcea3-e45f-48ea-adc4-5f7fa4557f38
OPTION_3: Question is converted to embedding
OPTION_4_ID: 5863de11-d3bb-40a1-a26b-96bc282b8339
OPTION_4: LLM generates an answer from context
CORRECT_OPTION: OPTION_1
EXPLANATION: After the embedding comparison step, similar embeddings are identified, which then leads to the corresponding text chunks being returned.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieving Relevant Chunks
SUB_TOPIC: How Do We Find Relevant Chunks
CONCEPT: understanding_chunk_retrieval_process
QUESTION_ID: f9950724-ae62-45f0-a3cb-76f2926dd0a5
QUESTION_KEY: chunk_retrieval_process_seq_01_fill
BASE_QUESTION_KEYS: chunk_retrieval_process_seq_01
QUESTION_TEXT: After similar embeddings are identified, the corresponding \_\_\_\_\_\_\_ are returned to the user.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_chunk_retrieval_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d30cc9f2-b1ea-4fbf-baa4-dec589ab042c
OPTION_1: text chunks
OPTION_2_ID: 59125812-3080-4699-a5d8-aafe360c1f21
OPTION_2: stored embeddings
OPTION_3_ID: bb7c1776-7fc1-4818-b915-0b7c2e5ae477
OPTION_3: similarity scores
OPTION_4_ID: 1628fb3b-cc53-4314-ba79-5711b0870a98
OPTION_4: LLM generated answers
CORRECT_OPTION: OPTION_1
EXPLANATION: Text chunks is correct because once similar embeddings are identified, their corresponding text chunks are returned as the retrieval result.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieving Relevant Chunks
SUB_TOPIC: How Do We Find Relevant Chunks
CONCEPT: understanding_chunk_retrieval_process
QUESTION_ID: dfcb6b82-84ce-44a4-ba6c-f570c5151300
QUESTION_KEY: chunk_retrieval_process_seq_01_tf_true
BASE_QUESTION_KEYS: chunk_retrieval_process_seq_01
QUESTION_TEXT: The user's question is converted into an embedding before it is compared with stored embeddings.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_chunk_retrieval_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f6f7ad44-a2a9-4cc4-8e67-df6adc9dd7a1
OPTION_1: True
OPTION_2_ID: faaa2449-18e0-45db-8b53-8b711eb57040
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because converting the question into an embedding happens first, followed by comparing it with stored embeddings.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieving Relevant Chunks
SUB_TOPIC: How Do We Find Relevant Chunks
CONCEPT: understanding_chunk_retrieval_process
QUESTION_ID: 43d65f70-04e2-41fa-b499-903f1fc4f499
QUESTION_KEY: chunk_retrieval_process_seq_01_tf_false
BASE_QUESTION_KEYS: chunk_retrieval_process_seq_01
QUESTION_TEXT: Text chunks are returned to the user before the question is converted into an embedding.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_chunk_retrieval_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 505b6a24-71ce-46fa-a0d9-f8fb71bf7280
OPTION_1: True
OPTION_2_ID: 5c4daf92-4bb3-4647-9f66-32decf0bd375
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because the question must first be converted into an embedding, and text chunks are only returned after similar embeddings are identified.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieving Relevant Chunks
SUB_TOPIC: How Do We Find Relevant Chunks
CONCEPT: understanding_chunk_retrieval_process
QUESTION_ID: cb7b5093-4e32-4650-961f-0c4a12a4a7a7
QUESTION_KEY: chunk_retrieval_process_seq_01_sb_two
BASE_QUESTION_KEYS: chunk_retrieval_process_seq_01
QUESTION_TEXT: Statement I: The user question is converted into an embedding before it is compared with stored embeddings. Statement II: Similar embeddings are identified before the corresponding text chunks are returned. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_chunk_retrieval_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 82dae6e5-aa67-4fbe-a9f5-b09acebad68f
OPTION_1: Only Statement I
OPTION_2_ID: 8301d7e7-be14-430c-8b32-529285ee64e4
OPTION_2: Only Statement II
OPTION_3_ID: 43803a7e-ec87-4c8c-bbc2-2124e060c6f5
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 69a8c1a9-2ac3-4f28-9b0f-af37bbba25b5
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_3
EXPLANATION: Both statements are correct since the process converts the question to an embedding, compares it, identifies similar embeddings, and then returns the corresponding text chunks.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieving Relevant Chunks
SUB_TOPIC: How Do We Find Relevant Chunks
CONCEPT: understanding_chunk_retrieval_process
QUESTION_ID: b7ade456-b1a5-45dc-9736-b8dd5a847cfe
QUESTION_KEY: chunk_retrieval_process_seq_01_multi
BASE_QUESTION_KEYS: chunk_retrieval_process_seq_01
QUESTION_TEXT: Which of the following are steps involved in retrieving relevant chunks from a vector store?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_chunk_retrieval_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 616524cf-d1bb-43e7-b62c-fb0e8b6f8b61
OPTION_1: The question is converted into an embedding
OPTION_2_ID: 8cfcb5d9-a9d1-4902-a1df-1d7f021d6d7d
OPTION_2: The embedding is compared with stored embeddings
OPTION_3_ID: 3b00f2a1-c861-47bf-82d8-9877c2bfa1cb
OPTION_3: Similar embeddings are identified
OPTION_4_ID: 8ddabd52-066d-4ccc-bb78-a08743ec93d3
OPTION_4: Text chunks are converted into embeddings before comparison
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Converting the question into an embedding, comparing it with stored embeddings, and identifying similar embeddings are all genuine steps, unlike converting text chunks into embeddings during comparison.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieving Relevant Chunks
SUB_TOPIC: How Do We Find Relevant Chunks
CONCEPT: understanding_chunk_retrieval_process
QUESTION_ID: 8996cd3f-e864-4359-95c7-b5c61f902421
QUESTION_KEY: chunk_retrieval_process_seq_01_all
BASE_QUESTION_KEYS: chunk_retrieval_process_seq_01
QUESTION_TEXT: Which of the following correctly describes a step in retrieving relevant chunks from a vector store?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_chunk_retrieval_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 032cea8d-fee8-4b2b-863f-409da64fa717
OPTION_1: The user question is converted into an embedding
OPTION_2_ID: 59915431-9737-4085-9b8e-c8c0ab3d1acc
OPTION_2: The embedding is compared with stored embeddings in the vector store
OPTION_3_ID: c49cfeb3-7616-45aa-913c-1dafda47c5e0
OPTION_3: Similar embeddings are identified before text chunks are returned
OPTION_4_ID: ed5a0f0a-515e-449e-a132-b200a5b4187c
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct since converting the question, comparing embeddings, and identifying similar embeddings before returning chunks are all genuine steps in the process.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieving Relevant Chunks
SUB_TOPIC: How Do We Find Relevant Chunks
CONCEPT: understanding_chunk_retrieval_process
QUESTION_ID: 1a7de9c9-e838-4536-a622-cb200dac7210
QUESTION_KEY: chunk_retrieval_process_seq_01_none
BASE_QUESTION_KEYS: chunk_retrieval_process_seq_01
QUESTION_TEXT: Which of the following correctly describes a step in retrieving relevant chunks from a vector store?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_chunk_retrieval_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 99711678-0ec9-4724-8b21-389737f04b1a
OPTION_1: Text chunks are converted into embeddings before being returned
OPTION_2_ID: 844ba668-91de-4309-a8c2-d044cfd7f561
OPTION_2: The LLM converts the user question into an embedding
OPTION_3_ID: 45e83ffc-cb56-4fbe-83f4-e1c460e4afac
OPTION_3: Similarity scores are calculated after text chunks are returned
OPTION_4_ID: 1653540b-3e34-499c-89b4-558cec34325b
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because embeddings are compared and scored before chunks are returned, and the retriever, not the LLM, handles the embedding comparison.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieving Relevant Chunks
SUB_TOPIC: How Do We Find Relevant Chunks
CONCEPT: understanding_chunk_retrieval_process
QUESTION_ID: cf76146f-2f60-4d8d-bcb2-b628cb4c26d4
QUESTION_KEY: chunk_retrieval_process_seq_01_match
BASE_QUESTION_KEYS: chunk_retrieval_process_seq_01
QUESTION_TEXT: Match each stage in List I with the correct action in List II.
List I
A. First stage
B. Second stage
C. Third stage
D. Fourth stage
List II
1. Corresponding text chunks are returned
2. Question is converted into an embedding
3. Similar embeddings are identified
4. Embedding is compared with stored embeddings
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_chunk_retrieval_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a16fbb8a-cece-46fc-80b0-4bdb4efc9ce3
OPTION_1: A-2, B-4, C-3, D-1
OPTION_2_ID: 2b7ff53b-8a57-4ab9-baa1-49fc0a2a2431
OPTION_2: A-2, B-3, C-4, D-1
OPTION_3_ID: b1b2b52c-250a-4a6d-b3ec-41ffabd8b0d4
OPTION_3: A-4, B-2, C-1, D-3
OPTION_4_ID: 2aacccd9-8d67-42e2-8c53-57c862779b7a
OPTION_4: A-1, B-3, C-2, D-4
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct order is question converted to embedding (A-2), embedding compared with stored embeddings (B-4), similar embeddings identified (C-3), and corresponding text chunks returned (D-1).
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Similarity Scoring
CONCEPT: explaining_cosine_similarity
QUESTION_ID: b48879c6-9302-42b5-a70f-794e3a590b1a
QUESTION_KEY: cosine_similarity_score_meaning_01_v2
BASE_QUESTION_KEYS: cosine_similarity_score_meaning_01
QUESTION_TEXT: A retriever computes cosine similarity scores of `0.92` for Chunk X and `0.30` for Chunk Y against a query vector. Which chunk is more relevant?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpret_cosine_similarity_scores
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 7b328aaa-39b9-41a1-90aa-baac8a678975
OPTION_1: Chunk X, because its score is closer to `1.0`, showing stronger direction alignment
OPTION_2_ID: 768b23fb-9fe3-47f5-bfd6-c327e58a87be
OPTION_2: Chunk Y, because its score is closer to `0`, showing neutral alignment
OPTION_3_ID: 4b7e547e-4f66-4f7a-a1e2-428043cec119
OPTION_3: Chunk X, because negative scores are excluded from ranking
OPTION_4_ID: 1a2417bb-21d3-4f49-b705-eab353d34c45
OPTION_4: Both chunks equally, since both scores are positive
CORRECT_OPTION: OPTION_1
EXPLANATION: Chunk X is correct because a cosine similarity score of `0.92` is much closer to `1.0` than `0.30`, showing that its vector points in a direction much closer to the query vector, indicating stronger semantic alignment.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Similarity Scoring
CONCEPT: explaining_cosine_similarity
QUESTION_ID: bed401df-8d6e-4edb-ad51-12f02f1a43aa
QUESTION_KEY: cosine_similarity_score_meaning_01_fill
BASE_QUESTION_KEYS: cosine_similarity_score_meaning_01
QUESTION_TEXT: A cosine similarity score of \_\_\_\_\_\_\_ indicates two vectors point in the same direction, showing a 100% match.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpret_cosine_similarity_scores
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 40da62b1-ddb6-4c4e-ad5c-5e61925e7037
OPTION_1: `1.0`
OPTION_2_ID: b0c82faa-4c22-46b3-ba90-9e3c6fd410e0
OPTION_2: `-1.0`
OPTION_3_ID: 11b131de-67ed-454c-bad8-017b121e9c5e
OPTION_3: `0.75`
OPTION_4_ID: 9572bf0e-bed4-44e1-91a2-51c9ff5a3637
OPTION_4: `0`
CORRECT_OPTION: OPTION_1
EXPLANATION: `1.0` is correct because a cosine similarity score of `1.0` means the two vectors point in exactly the same direction, representing a full 100% match.
BLOOM_LEVEL: REMEMBER
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Similarity Scoring
CONCEPT: explaining_cosine_similarity
QUESTION_ID: 381ee77c-e2c3-4ccb-8902-35ddb50804c6
QUESTION_KEY: cosine_similarity_score_meaning_01_tf_true
BASE_QUESTION_KEYS: cosine_similarity_score_meaning_01
QUESTION_TEXT: A cosine similarity score of `-1.0` means two vectors point in opposite directions, representing opposite meaning.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpret_cosine_similarity_scores
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6ba61cd8-0515-4292-9ce4-dfe951b9a0ae
OPTION_1: True
OPTION_2_ID: 9a6f3495-25da-4d3e-a02d-a69a4eb71673
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: True is correct because a cosine similarity score of `-1.0` occurs when two vectors point in opposite directions, which represents opposite meaning.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Similarity Scoring
CONCEPT: explaining_cosine_similarity
QUESTION_ID: 6a377d48-6100-4bf8-b354-1aa2545832a7
QUESTION_KEY: cosine_similarity_score_meaning_01_tf_false
BASE_QUESTION_KEYS: cosine_similarity_score_meaning_01
QUESTION_TEXT: A cosine similarity score of `-0.20` for a chunk indicates that the chunk is highly relevant to the query.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpret_cosine_similarity_scores
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4924b783-68a0-455d-b133-8f619cd34eab
OPTION_1: True
OPTION_2_ID: 91163759-f262-43aa-8b83-2800949275ca
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: False is correct because a negative cosine similarity score like `-0.20` shows the chunk vector points toward an opposing direction from the query vector, indicating low relevance rather than high relevance.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Similarity Scoring
CONCEPT: explaining_cosine_similarity
QUESTION_ID: e73c9150-ed54-403c-9f10-1cbfc25bbe04
QUESTION_KEY: cosine_similarity_score_meaning_01_sb_two
BASE_QUESTION_KEYS: cosine_similarity_score_meaning_01
QUESTION_TEXT: Statement I: A cosine similarity score closer to `1.0` indicates stronger semantic alignment between two vectors. Statement II: A cosine similarity score closer to `-1.0` indicates stronger semantic alignment between two vectors. Which statement is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpret_cosine_similarity_scores
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e33ed458-251a-40d8-8504-c6400b98162a
OPTION_1: Only Statement I
OPTION_2_ID: b7857837-1b5e-4f36-874a-01ac56c6fe53
OPTION_2: Only Statement II
OPTION_3_ID: adc434e4-3ac7-406c-aab6-accb66861e3c
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 49c013ed-ca64-4c8b-a117-2844b45ce9e6
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct because a score near `1.0` means the vectors point in nearly the same direction, showing strong alignment, while a score near `-1.0` means the vectors point in opposite directions, showing opposing meaning rather than alignment.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Similarity Scoring
CONCEPT: explaining_cosine_similarity
QUESTION_ID: 47e9c8ed-a497-4acc-bc64-e053d6836ff8
QUESTION_KEY: cosine_similarity_score_meaning_01_multi
BASE_QUESTION_KEYS: cosine_similarity_score_meaning_01
QUESTION_TEXT: Which of the following statements about cosine similarity scores are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: interpret_cosine_similarity_scores
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 33e1c854-ad76-4596-9b61-666a2ad0d138
OPTION_1: A score of `1.0` means the vectors point in the same direction
OPTION_2_ID: df93c391-50d4-4bcf-8d9f-83397d7fd534
OPTION_2: A score of `-1.0` means the vectors point in opposite directions
OPTION_3_ID: 7bf3a78f-3a1d-4566-abfd-c27975332503
OPTION_3: A score of `0.75` means the vectors point in a somewhat similar direction
OPTION_4_ID: 304db63a-af08-44d0-9c94-7ee08d7506a3
OPTION_4: A score of `-1.0` means the vectors point in the same direction
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: Options 1, 2 and 3 are correct because a score of `1.0` means the vectors align in the same direction, `-1.0` means they point in opposite directions, and `0.75` means they point in a somewhat similar direction; Option 4 wrongly pairs `-1.0` with same-direction vectors.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Similarity Scoring
CONCEPT: explaining_cosine_similarity
QUESTION_ID: 3e691cbd-76cf-41b1-a7d6-7c161d17b5d0
QUESTION_KEY: cosine_similarity_score_meaning_01_all
BASE_QUESTION_KEYS: cosine_similarity_score_meaning_01
QUESTION_TEXT: Which of the following statements about cosine similarity scores are correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpret_cosine_similarity_scores
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 75340ce9-c024-40be-803c-a02ef1ac8da4
OPTION_1: A score of `1.0` means two vectors point in the same direction
OPTION_2_ID: c4d7a8df-c645-4238-8c5f-37e5f640b436
OPTION_2: A score of `-1.0` means two vectors point in opposite directions
OPTION_3_ID: 9929cf55-3048-4a77-89b5-ee92bac19810
OPTION_3: A score of `0.75` means two vectors point in a somewhat similar direction
OPTION_4_ID: 5bcf5ee0-5fd4-4ecb-87ab-1ecfe82f54ce
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options is correct because a score of `1.0` shows same-direction vectors, `-1.0` shows opposite-direction vectors, and `0.75` shows vectors pointing in a somewhat similar direction, all of which are true.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Similarity Scoring
CONCEPT: explaining_cosine_similarity
QUESTION_ID: 247db6f7-5ac5-4332-99e1-923ac3b38a68
QUESTION_KEY: cosine_similarity_score_meaning_01_none
BASE_QUESTION_KEYS: cosine_similarity_score_meaning_01
QUESTION_TEXT: Which of the following statements about cosine similarity scores is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpret_cosine_similarity_scores
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dd0bfed2-67e5-40ee-886b-8dbd636a4953
OPTION_1: A score of `-1.0` indicates the strongest relevance to the query
OPTION_2_ID: ffe0abbe-4f10-463d-a531-7b802d1713e1
OPTION_2: A score closer to `0` indicates the highest semantic alignment
OPTION_3_ID: be835a30-fd08-4c5b-bfad-2a7d15fbe099
OPTION_3: Negative similarity scores always outrank positive similarity scores
OPTION_4_ID: 50b80a49-6fee-46c1-9555-fbf224ae2219
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options is correct because `-1.0` represents opposite meaning rather than strongest relevance, a score near `0` shows weak rather than high alignment, and negative scores do not outrank positive scores since a score closer to `1.0` always shows stronger alignment.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Similarity Scoring
CONCEPT: explaining_cosine_similarity
QUESTION_ID: 1643d006-8bb4-4c0f-92c9-17e1f7dee7d0
QUESTION_KEY: cosine_similarity_score_meaning_01_match
BASE_QUESTION_KEYS: cosine_similarity_score_meaning_01
QUESTION_TEXT: Match each cosine similarity score in List I with its meaning in List II.\n\nList I\nA. Score of `1.0`\nB. Score of `-1.0`\nC. Score of `0.75`\n\nList II\n1. Vectors point in opposite directions, showing opposite meaning\n2. Vectors point in the same direction, showing a 100% match\n3. Vectors point in a somewhat similar direction, showing a 75% match
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: interpret_cosine_similarity_scores
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 68e5d90d-15d4-4360-a47c-2b028819b7df
OPTION_1: A-2, B-1, C-3
OPTION_2_ID: 473ecc34-8d69-4cc9-86b3-bd8b1428582b
OPTION_2: A-1, B-2, C-3
OPTION_3_ID: 81f4d505-ef67-4371-a1d5-4724d9f27f4a
OPTION_3: A-2, B-3, C-1
OPTION_4_ID: 5a9c126b-0e82-4f9f-9d49-46ad29575c17
OPTION_4: A-3, B-1, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: A-2, B-1, C-3 is correct because a score of `1.0` means vectors point in the same direction (a 100% match), `-1.0` means they point in opposite directions (opposite meaning), and `0.75` means they point in a somewhat similar direction (a 75% match).
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Retrieval Function
CONCEPT: using_similarity_search_method
QUESTION_ID: 19460ba0-78a4-4994-ac08-81a4ce9a37f3
QUESTION_KEY: similarity_search_k_param_01_cerr
BASE_QUESTION_KEYS: similarity_search_k_param_01
QUESTION_TEXT: What is the error in the given code?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_similarity_search_k_parameter
CODE: class VectorStore:
    def __init__(self, docs):
        self.docs = docs
    def similarity_search(self, query, k=2):
        return self.docs[:k]
vector_store = VectorStore(["Chunk A", "Chunk B", "Chunk C"])
def retrieve_context(query, k=0.75):
    retrieved_docs = vector_store.similarity_search(query, k=k)
    return retrieved_docs
docs = retrieve_context("machine learning question")
print(docs)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: f1a30e7f-ec87-44c5-9a08-b7538b0f660b
OPTION_1: The k parameter is set to a similarity score value instead of the number of chunks to retrieve, which breaks similarity_search
OPTION_2_ID: ca0349b5-cb26-453a-8d81-32788148a309
OPTION_2: The vector_store object has no similarity_search method defined
OPTION_3_ID: e20d3a0d-2d4b-432d-aa8a-ee930534fedb
OPTION_3: The query string is missing quotation marks when passed to retrieve_context
OPTION_4_ID: 36ae4cd0-6d1d-45cb-bd5a-65d3c4c64d1b
OPTION_4: The retrieve_context function fails to return any value
CORRECT_OPTION: OPTION_1
EXPLANATION: k must be an integer specifying how many top chunks similarity_search should return; here k is set to 0.75, a similarity-score-like value, which similarity_search cannot use to select a count of chunks.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Retrieval Function
CONCEPT: using_similarity_search_method
QUESTION_ID: 359721e7-8a16-4724-a54a-6863caef1c21
QUESTION_KEY: similarity_search_k_param_01_cfix
BASE_QUESTION_KEYS: similarity_search_k_param_01
QUESTION_TEXT: What is the minimal fix needed to make the given code correctly retrieve a fixed number of top chunks?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_similarity_search_k_parameter
CODE: class VectorStore:
    def __init__(self, docs):
        self.docs = docs
    def similarity_search(self, query, k=2):
        return self.docs[:k]
vector_store = VectorStore(["Chunk A", "Chunk B", "Chunk C"])
def retrieve_context(query, k=0.75):
    retrieved_docs = vector_store.similarity_search(query, k=k)
    return retrieved_docs
docs = retrieve_context("machine learning question")
print(docs)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 4cac0af3-9685-4985-81d0-179ba3976ab2
OPTION_1: Change the default value of k from 0.75 to an integer such as 2, representing the number of chunks to return
OPTION_2_ID: f94d23b9-c687-44ca-a849-8978ae6e7116
OPTION_2: Rename the similarity_search method to search_similarity
OPTION_3_ID: 2254c911-a2ed-4029-b963-8800ed501ee8
OPTION_3: Change vector_store.docs from a list to a dictionary
OPTION_4_ID: 9c43b451-8b83-4f79-a681-5a8293e2e6c0
OPTION_4: Remove the k parameter entirely from retrieve_context
CORRECT_OPTION: OPTION_1
EXPLANATION: Because k controls how many top similar chunks are returned, it must be a whole number like 2, not a similarity-score-like value such as 0.75.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Retrieval Function
CONCEPT: using_similarity_search_method
QUESTION_ID: 3f22b57f-7795-41fc-b16d-50d53f404f65
QUESTION_KEY: similarity_search_k_param_01_cfun
BASE_QUESTION_KEYS: similarity_search_k_param_01
QUESTION_TEXT: What does the given code accomplish overall?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_similarity_search_k_parameter
CODE: class Doc:
    def __init__(self, metadata, page_content):
        self.metadata = metadata
        self.page_content = page_content
class VectorStore:
    def __init__(self, docs):
        self.docs = docs
    def similarity_search(self, query, k=2):
        return self.docs[:k]
vector_store = VectorStore([
    Doc({"page": 1}, "Chunk A"),
    Doc({"page": 2}, "Chunk B"),
])
def retrieve_context(query, k=2):
    retrieved_docs = vector_store.similarity_search(query, k=k)
    docs_content = ""
    for doc in retrieved_docs:
        docs_content += f"Source: {doc.metadata}\n"
        docs_content += f"Content: {doc.page_content}\n\n"
    return docs_content, retrieved_docs
context, docs = retrieve_context("What is cosine similarity?", k=2)
print(context)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 72a883e9-c822-4417-8cf3-e92405948758
OPTION_1: It retrieves the top k most similar chunks from the vector store and formats their metadata and text content into a single string
OPTION_2_ID: 2794fa22-4f8b-4558-9474-50d763bd77e9
OPTION_2: It calculates the cosine similarity score between the query and every chunk stored in the vector store
OPTION_3_ID: d7cb8506-9cc8-43eb-a6d2-cb886d279fc0
OPTION_3: It generates a new embedding for the query and stores it back into the vector store
OPTION_4_ID: 40292ba1-1a50-4200-8bf2-7cdd052eaaf9
OPTION_4: It sends the retrieved chunks directly to an LLM to generate a final answer
CORRECT_OPTION: OPTION_1
EXPLANATION: retrieve_context calls similarity_search with k to fetch the top k most similar chunks, then loops over them to build a formatted docs_content string with each chunk's metadata and text.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: Retrieval Function
CONCEPT: using_similarity_search_method
QUESTION_ID: 9e5b9cfa-6941-4b91-b802-9782c2f0faba
QUESTION_KEY: similarity_search_k_param_01_clogic
BASE_QUESTION_KEYS: similarity_search_k_param_01
QUESTION_TEXT: What does the for loop inside the given code do?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_similarity_search_k_parameter
CODE: class Doc:
    def __init__(self, metadata, page_content):
        self.metadata = metadata
        self.page_content = page_content
class VectorStore:
    def __init__(self, docs):
        self.docs = docs
    def similarity_search(self, query, k=2):
        return self.docs[:k]
vector_store = VectorStore([
    Doc({"page": 1}, "Chunk A"),
    Doc({"page": 2}, "Chunk B"),
])
def retrieve_context(query, k=2):
    retrieved_docs = vector_store.similarity_search(query, k=k)
    docs_content = ""
    for doc in retrieved_docs:
        docs_content += f"Source: {doc.metadata}\n"
        docs_content += f"Content: {doc.page_content}\n\n"
    return docs_content, retrieved_docs
context, docs = retrieve_context("What is cosine similarity?", k=2)
print(context)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: c0fa3b50-8f57-4d30-9c33-a60dc9a7e19c
OPTION_1: It iterates over each retrieved chunk and appends its metadata and text content to the docs_content string
OPTION_2_ID: 200fa07e-7814-4608-9db3-da7574c2faeb
OPTION_2: It iterates over every document in the vector store to compute similarity scores
OPTION_3_ID: e7342e47-33fa-4454-a51f-92289269efc7
OPTION_3: It removes duplicate chunks from retrieved_docs before returning them
OPTION_4_ID: d593959f-dd10-428e-90f9-30d63fd52bf6
OPTION_4: It sorts retrieved_docs by similarity score in descending order
CORRECT_OPTION: OPTION_1
EXPLANATION: The loop runs once per document already returned by similarity_search, adding each one's metadata (via doc.metadata) and text (via doc.page_content) into the docs_content string.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Generate answers using LLM
SUB_TOPIC: The LLM's Role
CONCEPT: understanding_llm_role_in_rag
QUESTION_ID: 7212b7ab-224e-49bc-9ba8-ab5dc52a38d5
QUESTION_KEY: llm_role_synthesize_context_01_v2
BASE_QUESTION_KEYS: llm_role_synthesize_context_01
QUESTION_TEXT: What are the three actions that define the LLM's role in generating an answer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_llm_role_in_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 31577679-077d-4847-8568-4884e76d5873
OPTION_1: Convert the query to an embedding, store it, and delete old chunks
OPTION_2_ID: 4597658b-e496-498d-bf38-e2e35e7d3838
OPTION_2: Read the retrieved context, understand the question, generate an accurate answer
OPTION_3_ID: 028ddc7b-edb9-4dca-9942-7e3d306a82e3
OPTION_3: Compare embeddings, calculate cosine similarity, rank the chunks
OPTION_4_ID: c147cc97-4eb3-4e7b-b882-c7cace21d6a7
OPTION_4: Split documents, create chunks, and save them to the vector store
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 is correct because the LLM's role is to read the retrieved context, understand the user's question, and generate an accurate answer
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Generate answers using LLM
SUB_TOPIC: The LLM's Role
CONCEPT: understanding_llm_role_in_rag
QUESTION_ID: 8d24aa2d-b92c-42da-9ec9-846e6c3b44ee
QUESTION_KEY: llm_role_synthesize_context_01_fill
BASE_QUESTION_KEYS: llm_role_synthesize_context_01
QUESTION_TEXT: Retrieved chunks alone are not enough because raw text needs to be \_\_\_\_\_\_\_ and explained clearly before it becomes a natural answer.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_llm_role_in_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 001c7055-e609-42ce-8502-b3c5bdae3560
OPTION_1: synthesized
OPTION_2_ID: 24f96a0f-5a19-4a1b-8b25-4efb084187e4
OPTION_2: deleted
OPTION_3_ID: 98bc7994-e2cd-407e-a3fd-d4ef05233ee7
OPTION_3: embedded
OPTION_4_ID: aff11f28-8580-4a0d-9846-f1a2759cde96
OPTION_4: duplicated
CORRECT_OPTION: OPTION_1
EXPLANATION: The correct word is synthesized, since raw retrieved text needs to be synthesized and explained clearly to form a natural answer
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Generate answers using LLM
SUB_TOPIC: The LLM's Role
CONCEPT: understanding_llm_role_in_rag
QUESTION_ID: 2897c4b1-8fbf-46cc-b163-a7faa57fa641
QUESTION_KEY: llm_role_synthesize_context_01_tf_true
BASE_QUESTION_KEYS: llm_role_synthesize_context_01
QUESTION_TEXT: The LLM reads the retrieved context and the user's question to generate an accurate answer.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_llm_role_in_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d7e45b18-e589-440f-905a-e4fb2c45b15f
OPTION_1: True
OPTION_2_ID: b34d0554-b68a-4e11-887e-a001d118acdb
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: This is True because the LLM's role is to read the retrieved context, understand the question, and generate an accurate answer
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Generate answers using LLM
SUB_TOPIC: The LLM's Role
CONCEPT: understanding_llm_role_in_rag
QUESTION_ID: 479834a7-6046-473a-8ae4-f784456e91d7
QUESTION_KEY: llm_role_synthesize_context_01_tf_false
BASE_QUESTION_KEYS: llm_role_synthesize_context_01
QUESTION_TEXT: The LLM's role is to recalculate the cosine similarity scores between chunk vectors before generating an answer.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_llm_role_in_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a441e501-f5d3-40a1-98ad-c2c8a9f442d3
OPTION_1: True
OPTION_2_ID: 222de1b3-2a6b-4fe5-a1d5-7120e358a294
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: This is False because the LLM's role is to read retrieved context, understand the question, and generate an accurate answer, not to calculate similarity scores
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Generate answers using LLM
SUB_TOPIC: The LLM's Role
CONCEPT: understanding_llm_role_in_rag
QUESTION_ID: 7273d65a-d1a0-491d-988c-964a230d2b35
QUESTION_KEY: llm_role_synthesize_context_01_sb_two
BASE_QUESTION_KEYS: llm_role_synthesize_context_01
QUESTION_TEXT: Statement I: The LLM reads the retrieved context to generate an accurate answer. Statement II: The LLM deletes chunks from the vector store once an answer is generated. Which is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_llm_role_in_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: c6079d3c-f32f-42d5-a70a-e205df086c3e
OPTION_1: Only Statement I
OPTION_2_ID: da67d283-a1d5-4747-a6cd-31ada43fa8ba
OPTION_2: Only Statement II
OPTION_3_ID: 35433a64-cc0a-42e5-bf58-b1d7dbfa2aae
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: b7ea0395-51a5-471e-bf83-e473716a8e99
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct since the LLM reads retrieved context and generates an accurate answer, and chunks are not deleted after retrieval
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Generate answers using LLM
SUB_TOPIC: The LLM's Role
CONCEPT: understanding_llm_role_in_rag
QUESTION_ID: 8ede0d6c-32d2-49f9-ad5f-1129eb28f0d5
QUESTION_KEY: llm_role_synthesize_context_01_multi
BASE_QUESTION_KEYS: llm_role_synthesize_context_01
QUESTION_TEXT: Which of the following are part of the LLM's role in generating an answer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_llm_role_in_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: d9ccd861-8e69-4bfa-bb81-d670a2f401af
OPTION_1: Read the retrieved context
OPTION_2_ID: 2cf9c7cc-894f-46d4-bb85-20233f6027dd
OPTION_2: Understand the user's question
OPTION_3_ID: ee434c88-bb41-4636-a2c9-b5497baea884
OPTION_3: Generate an accurate answer
OPTION_4_ID: 89c63957-3e2b-4868-bfe2-d199b032085f
OPTION_4: Recalculate cosine similarity between vectors
CORRECT_OPTION: OPTION_1, OPTION_2, OPTION_3
EXPLANATION: The LLM's role covers reading the retrieved context, understanding the user's question, and generating an accurate answer, not recalculating similarity scores
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Generate answers using LLM
SUB_TOPIC: The LLM's Role
CONCEPT: understanding_llm_role_in_rag
QUESTION_ID: 3b7bd761-f827-4a7e-917e-5b42bfd7231f
QUESTION_KEY: llm_role_synthesize_context_01_all
BASE_QUESTION_KEYS: llm_role_synthesize_context_01
QUESTION_TEXT: Which of the following correctly describes part of the LLM's role in generating an answer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_llm_role_in_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f268edcf-4f1f-4ef8-a07f-b1c09d04c76c
OPTION_1: The LLM reads the retrieved context
OPTION_2_ID: ce303138-0ed5-44d2-9259-c51df1d4a950
OPTION_2: The LLM understands the user's question
OPTION_3_ID: f41e0252-e1ee-47fc-b4b2-a78c29640d29
OPTION_3: The LLM generates an accurate answer
OPTION_4_ID: 22d82823-17f0-48c0-8c4b-9e6be715b7cc
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: All of the given options are correct since the LLM's role is to read the retrieved context, understand the user's question, and generate an accurate answer
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Generate answers using LLM
SUB_TOPIC: The LLM's Role
CONCEPT: understanding_llm_role_in_rag
QUESTION_ID: 165d3f59-eba0-4edb-9902-dbfd8a439da4
QUESTION_KEY: llm_role_synthesize_context_01_none
BASE_QUESTION_KEYS: llm_role_synthesize_context_01
QUESTION_TEXT: Which of the following is part of the LLM's role in generating an answer?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_llm_role_in_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: fc4337cc-9979-40cd-88ad-1950c21af861
OPTION_1: Deleting chunks from the vector store after retrieval
OPTION_2_ID: 4c70cb0f-6975-4802-8269-59d71fa746fe
OPTION_2: Recalculating cosine similarity scores for retrieved chunks
OPTION_3_ID: 4de9662a-88a1-40a0-9c2b-a1e481d4f8c3
OPTION_3: Converting stored chunks back into embeddings
OPTION_4_ID: 80a984a5-7a9c-47d3-9e3d-21460a1272ff
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: None of the given options are correct because the LLM's actual role is to read the retrieved context, understand the question, and generate an accurate answer
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Generate answers using LLM
SUB_TOPIC: The LLM's Role
CONCEPT: understanding_llm_role_in_rag
QUESTION_ID: 8e55521f-21e7-4319-b354-40e7ae2c0799
QUESTION_KEY: llm_role_synthesize_context_01_match
BASE_QUESTION_KEYS: llm_role_synthesize_context_01
QUESTION_TEXT: Match the LLM's actions in List I with what they act upon in List II.
List I
A. Read
B. Understand
C. Generate
List II
1. An accurate answer
2. The user's question
3. The retrieved context
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: understanding_llm_role_in_rag
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e4057c9b-633d-46e5-9fa1-20250c893b6f
OPTION_1: A-3, B-2, C-1
OPTION_2_ID: c5cb0fc1-c96a-4ff4-8265-378260ba961b
OPTION_2: A-1, B-3, C-2
OPTION_3_ID: 75460e48-47eb-460c-97c5-aceaa10587e5
OPTION_3: A-2, B-1, C-3
OPTION_4_ID: d16a2ba9-0743-4800-8bd4-bf721986a641
OPTION_4: A-3, B-1, C-2
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct since the LLM reads the retrieved context, understands the user's question, and generates an accurate answer
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: EASY
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: LLM Response Generation
CONCEPT: invoking_llm_for_answers
QUESTION_ID: 520ee14b-db80-414d-a84c-c3835d705b12
QUESTION_KEY: invoke_llm_grounded_context_01_co
BASE_QUESTION_KEYS: invoke_llm_grounded_context_01
QUESTION_TEXT: What does the given code print to the console?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_grounded_response_generation
CODE: def build_system_message(context):
    system_message = f"""You are a helpful chatbot.
                     Use only the following pieces of context to answer the
                     question. Don't makeup any new information: {context} """
    return system_message
context = "Cosine similarity measures how close two vectors are in meaning-space."
system_message = build_system_message(context)
print("Cosine similarity" in system_message)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 7725ce15-8b66-4c0d-84a8-5d6409fdf08b
OPTION_1: True
OPTION_2_ID: b77cc47a-7b08-40cb-8129-d9b75d37b081
OPTION_2: False
OPTION_3_ID: 8df04273-468d-48eb-ab88-c96102df07bf
OPTION_3: None
OPTION_4_ID: f8567c29-9bab-468f-b786-5c9182e95687
OPTION_4: An error is raised
CORRECT_OPTION: OPTION_1
EXPLANATION: The context string is interpolated directly into the system_message, so the substring "Cosine similarity" is present inside it, making the membership check return True.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: LLM Response Generation
CONCEPT: invoking_llm_for_answers
QUESTION_ID: f3f9f1b2-868b-47d5-9d27-30602fcebbe3
QUESTION_KEY: invoke_llm_grounded_context_01_cotf
BASE_QUESTION_KEYS: invoke_llm_grounded_context_01
QUESTION_TEXT: The given code prints False to the console. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_grounded_response_generation
CODE: context = "Retriever uses cosine similarity to compare embeddings."
user_query = "Explain what is the use of decoders in transformers?"
system_message = f"""You are a helpful chatbot.
                     Use only the following pieces of context to answer the
                     question. Don't makeup any new information: {context} """
print(user_query in system_message)
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 37658d85-61f3-4269-99c2-8e0d40956d60
OPTION_1: True
OPTION_2_ID: 635a3c21-f276-4774-9385-73704bfad739
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: The system_message is built only from the retrieved context, not the user's query, so the query string does not appear inside system_message and the membership check evaluates to False, which is exactly what is printed.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: LLM Response Generation
CONCEPT: invoking_llm_for_answers
QUESTION_ID: fb651c16-f531-4b14-b5e8-99fc60e00f05
QUESTION_KEY: invoke_llm_grounded_context_01_cerr
BASE_QUESTION_KEYS: invoke_llm_grounded_context_01
QUESTION_TEXT: What is the error in the given code?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_grounded_response_generation
CODE: def docu_chat(user_query):
  context, source_docs = retrieve_context(user_query, k=2)
  system_message = """You are a helpful chatbot. Answer the user's question
                     as best you can."""
  messages = [
    {"role": "system", "content": system_message},
    {"role": "user", "content": user_query}
  ]
  response = model.invoke(messages)
  return response.content
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 09b22f2b-4051-4095-9711-7752d29e4740
OPTION_1: The system_message does not include the retrieved context, so the model has nothing to stay grounded to and may fabricate its answer
OPTION_2_ID: 582fde05-7833-4484-8a5f-7fc29690d208
OPTION_2: The messages list assigns the wrong role to the user query
OPTION_3_ID: 23b17513-9865-481b-9017-f96f8e298d07
OPTION_3: The retrieve_context function is called with an invalid keyword argument
OPTION_4_ID: 0642e656-6a0d-49ce-ac90-8a8bbd757bbb
OPTION_4: The response object does not contain an attribute named content
CORRECT_OPTION: OPTION_1
EXPLANATION: The context returned by retrieve_context is discarded and never inserted into system_message, so the model is not instructed to rely only on the retrieved chunks and can invent information instead of generating a grounded answer.
BLOOM_LEVEL: ANALYZE
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: LLM Response Generation
CONCEPT: invoking_llm_for_answers
QUESTION_ID: 771a5ab3-c843-4602-ba85-8876e51c3648
QUESTION_KEY: invoke_llm_grounded_context_01_cfix
BASE_QUESTION_KEYS: invoke_llm_grounded_context_01
QUESTION_TEXT: What is the minimal fix needed so the model's answer stays grounded in the retrieved chunks?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_grounded_response_generation
CODE: def docu_chat(user_query):
  context, source_docs = retrieve_context(user_query, k=2)
  system_message = """You are a helpful chatbot. Answer the user's question
                     as best you can."""
  messages = [
    {"role": "system", "content": system_message},
    {"role": "user", "content": user_query}
  ]
  response = model.invoke(messages)
  return response.content
CODE_LANGUAGE: PYTHON
OPTION_1_ID: cd4a7f54-0598-470e-a90b-247d5bb9d9dc
OPTION_1: Insert the retrieved context into the system_message and instruct the model to use only that context and not make up new information
OPTION_2_ID: 125fffb7-579d-45c8-98fa-e22a88aa050a
OPTION_2: Change the role of the user message from "user" to "system"
OPTION_3_ID: f4c3d0db-3db1-447e-aac3-11837486389a
OPTION_3: Increase the value of k passed to retrieve_context
OPTION_4_ID: d012f4ee-4480-41f5-b5ad-f2c58f0334b3
OPTION_4: Remove the messages list and pass user_query directly to model.invoke
CORRECT_OPTION: OPTION_1
EXPLANATION: Embedding the retrieved context inside system_message and instructing the model to rely only on it is the minimal change that restores grounded response generation, matching how the working docu_chat function is written.
BLOOM_LEVEL: APPLY
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: LLM Response Generation
CONCEPT: invoking_llm_for_answers
QUESTION_ID: 1bccf501-441a-4f7c-8c58-2975e7ed89dc
QUESTION_KEY: invoke_llm_grounded_context_01_cfun
BASE_QUESTION_KEYS: invoke_llm_grounded_context_01
QUESTION_TEXT: What is the primary purpose of the given code?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_grounded_response_generation
CODE: def docu_chat(user_query):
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
CODE_LANGUAGE: PYTHON
OPTION_1_ID: d024e7c0-82a3-412e-a5d3-584cffc22aa6
OPTION_1: It retrieves relevant chunks for a query and uses them to instruct the model to generate a grounded answer
OPTION_2_ID: 38e96aa3-3a2a-4ade-9d85-c5e6526543cb
OPTION_2: It converts the user query into an embedding without generating any answer
OPTION_3_ID: 3f31533a-6715-4995-b12c-9bd31fcc4a6f
OPTION_3: It stores new documents into the vector database for future retrieval
OPTION_4_ID: 9eeb02b9-3455-4036-9421-129a0bb1dbca
OPTION_4: It compares the similarity scores of all chunks without invoking the language model
CORRECT_OPTION: OPTION_1
EXPLANATION: The function calls retrieve_context to fetch relevant chunks, embeds them into the system_message so the model stays grounded, and then invokes the model to produce the final answer along with the source documents used.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
TOPIC: Retrieval Augmented Generation
SUB_TOPIC: LLM Response Generation
CONCEPT: invoking_llm_for_answers
QUESTION_ID: f806f1e0-f76e-4ab5-803c-dfe7aa6e7336
QUESTION_KEY: invoke_llm_grounded_context_01_clogic
BASE_QUESTION_KEYS: invoke_llm_grounded_context_01
QUESTION_TEXT: What does the for loop in the given code accomplish?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: understand_grounded_response_generation
CODE: def retrieve_context(query: str, k: int = 2):
  retrieved_docs = vector_store.similarity_search(query, k=k)
  docs_content = ""
  for doc in retrieved_docs:
    docs_content += f"Source: {doc.metadata}\n"
    docs_content += f"Content: {doc.page_content}\n\n"
  return docs_content, retrieved_docs
CODE_LANGUAGE: PYTHON
OPTION_1_ID: c8fcadfc-912e-4674-979b-164231c3c490
OPTION_1: It concatenates the metadata and page content of each retrieved chunk into a single context string
OPTION_2_ID: b6daa4cf-9d2e-40b8-9691-f5b14122e3e8
OPTION_2: It computes the cosine similarity between the query embedding and each stored embedding
OPTION_3_ID: 3f0f12d2-13c8-44c1-ad83-139bd7371479
OPTION_3: It filters out chunks whose similarity score falls below a threshold
OPTION_4_ID: c71fdf4e-58c4-4f01-a0d2-48fc5db9584b
OPTION_4: It sends each retrieved chunk to the language model separately for its own answer
CORRECT_OPTION: OPTION_1
EXPLANATION: The loop iterates over the chunks returned by similarity_search and appends each chunk's metadata and page_content to docs_content, building the single context string that is later passed into the system_message so the model's answer stays grounded.
BLOOM_LEVEL: UNDERSTAND
TOUGHNESS: MEDIUM
-END-
