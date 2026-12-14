TOPIC: Deployment
SUB_TOPIC: Hugging Face Spaces
CONCEPT: hugging_face_spaces_overview
QUESTION_ID: 0326760f-f718-4b08-8412-695e3d38ea68
QUESTION_KEY: hf_spaces_overview_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which of the following best describes `Hugging Face Spaces` and its primary purpose?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_hugging_face_spaces_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9f213d6d-7bf9-4987-974f-e92dd716409d
OPTION_1: A cloud platform that requires a paid subscription to host AI models publicly
OPTION_2_ID: 7aed66a8-021f-4860-95d2-7afb566c5fba
OPTION_2: A free hosting service specifically designed for showcasing AI and ML applications
OPTION_3_ID: bea8901a-229f-4a78-aa48-41151d2e3562
OPTION_3: A deployment tool that only supports applications built inside Google Colab
OPTION_4_ID: 05596e30-8d2f-4ec4-af09-e73286ac8807
OPTION_4: A general web server that hosts any application but has built-in AI libraries
CORRECT_OPTION: OPTION_2
EXPLANATION: Hugging Face Spaces is a free hosting service provided by Hugging Face, specifically designed for showcasing AI and machine learning applications — making it particularly well-suited for deploying LLM-based projects.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: How It Works
CONCEPT: uploading_application_files
QUESTION_ID: d335c40c-c321-4df7-ad81-6f558b2dbfc8
QUESTION_KEY: upload_files_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: Which two files must be uploaded to Hugging Face Spaces to deploy an LLM application?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: uploading_application_files
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e6f08f78-3bc5-493f-a3bb-2bd1052841f3
OPTION_1: `model.py` containing the model definition and `config.json` containing hyperparameters
OPTION_2_ID: 94fcbfd1-492e-43ac-aaeb-c8c4ca053edc
OPTION_2: `app.py` containing the application code and `requirements.txt` listing dependencies
OPTION_3_ID: 1a5d67a9-4518-4ad3-ac28-8b270ab53616
OPTION_3: `main.py` containing the application logic and `.env` containing environment variables
OPTION_4_ID: 1085b391-f4b8-4d97-945a-4e0b0e5d6012
OPTION_4: `app.py` containing the application code and `Dockerfile` specifying the build environment
CORRECT_OPTION: OPTION_2
EXPLANATION: Deploying to Hugging Face Spaces requires uploading `app.py` (the application code) and `requirements.txt` (the list of dependencies).
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: How It Works
CONCEPT: adding_secret_api_keys
QUESTION_ID: fe9c8cfa-e3f5-4cd2-bc5f-ff8cf1c2edaf
QUESTION_KEY: secret_keys_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: How does Hugging Face Spaces handle API keys such as the Gemini API key during deployment?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: adding_secret_api_keys
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 22867c2c-db2a-4376-b810-b709aa5e0c27
OPTION_1: They are embedded directly inside `app.py` before the file is uploaded
OPTION_2_ID: 4dc0453b-623a-451a-bbd7-2346ae1ff560
OPTION_2: They are stored in `requirements.txt` alongside the dependency declarations
OPTION_3_ID: 77beb978-b319-46da-9b71-531eee274777
OPTION_3: They are added securely as secret keys so they are never exposed in the application code
OPTION_4_ID: 56867398-884d-4006-9184-16c36e59ff21
OPTION_4: They are generated automatically by Hugging Face when the application is first built
CORRECT_OPTION: OPTION_3
EXPLANATION: API keys are added securely as secret keys in Hugging Face Spaces, ensuring they are never exposed in the application code.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: How It Works
CONCEPT: automatic_deployment_process
QUESTION_ID: c8317bf9-f7d8-4943-b42e-7ce90b2b32a2
QUESTION_KEY: auto_deploy_001
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does Hugging Face Spaces do automatically once the application files and secret keys are in place?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: automatic_deployment_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b55766d7-9a8b-4263-a578-2dbabd26eeb5
OPTION_1: It prompts the developer to manually trigger a build and select a deployment region
OPTION_2_ID: 6527299b-1bf9-468b-bf4e-943ef1fa165d
OPTION_2: It builds and deploys the application on the cloud and provides a permanent, public URL
OPTION_3_ID: ab39031b-9c5e-4047-8c37-b448599c270a
OPTION_3: It runs a test suite against the uploaded code and reports any errors before going live
OPTION_4_ID: 0fe18f13-0cbd-408f-a306-d1563a69409a
OPTION_4: It clones the application into a private GitHub repository and awaits further configuration
CORRECT_OPTION: OPTION_2
EXPLANATION: Hugging Face automatically builds and deploys the application on the cloud, providing a permanent, public URL that can be shared with anyone, with the app staying online 24/7.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Overview of Hugging Face Spaces
QUESTION_ID: f03a9b96-4043-48fa-9284-d2f8ce8ebb58
QUESTION_KEY: hf_spaces_overview_001_tf_true
BASE_QUESTION_KEYS: hf_spaces_overview_001
QUESTION_TEXT: A developer shares a Hugging Face Spaces link with colleagues in three different countries, and all of them can open the app in their browsers without installing anything. This outcome is possible because Hugging Face Spaces generates a permanent, public URL for every deployed application.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_hugging_face_spaces_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b3052825-e1c8-4599-8ec3-73747f21357c
OPTION_1: True
OPTION_2_ID: 6227a43e-6bdf-4338-9fdf-c36fc49b9516
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Hugging Face Spaces provides a permanent, public URL for every deployed application, which is exactly what allows anyone anywhere to access the app through a browser without any local setup.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Overview of Hugging Face Spaces
QUESTION_ID: 66943369-b97c-4fff-bd7e-31de1a96a64e
QUESTION_KEY: hf_spaces_overview_001_sb_two
BASE_QUESTION_KEYS: hf_spaces_overview_001
QUESTION_TEXT: Statement I: Hugging Face Spaces is a free hosting service purpose-built for AI and ML applications, making it suitable for deploying a Study Assistant.\n\nStatement II: On Hugging Face Spaces, a developer must manually configure and start the server each time the application needs to be redeployed.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_hugging_face_spaces_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: a5b13e54-ad1e-453c-8c02-194ebb91492a
OPTION_1: Only Statement I
OPTION_2_ID: 672e409e-1235-4417-bade-5140f55f9120
OPTION_2: Only Statement II
OPTION_3_ID: a03eb3f2-280d-4a6f-ba36-10a297d35a51
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: f26010ee-5b59-4d11-9246-3f437f508c25
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is accurate — Hugging Face Spaces is a free hosting service designed specifically for AI and ML applications. Statement II is false — Hugging Face Spaces handles building and deployment automatically; the developer does not manually configure or start the server.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Overview of Hugging Face Spaces
QUESTION_ID: 6af30ccd-5dfd-4e6a-97cb-4ca277a7c018
QUESTION_KEY: hf_spaces_overview_001_multi
BASE_QUESTION_KEYS: hf_spaces_overview_001
QUESTION_TEXT: A developer is evaluating Hugging Face Spaces for deploying their LLM application. Which of the following outcomes can they correctly expect from the platform? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_hugging_face_spaces_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 47258cde-9d4b-4c40-bff5-958fd9f2c233
OPTION_1: The platform automatically builds and deploys the app after files are uploaded
OPTION_2_ID: 08fd157f-12a6-4344-a8cb-827ea96f2ac2
OPTION_2: A permanent public URL is generated so anyone can access the live application
OPTION_3_ID: f4ba1ab0-06f2-45f4-9f4d-072195f5b1d1
OPTION_3: The developer must pay a per-deployment fee to keep the application online
OPTION_4_ID: 49bd6a60-0a50-47bd-b124-f7a1679c279c
OPTION_4: The developer must manually restart the server each time a new user visits the app
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 and OPTION_2 are correct. Hugging Face Spaces automatically builds and deploys the application and provides a permanent public URL accessible to anyone. OPTION_3 is false because Hugging Face Spaces is a free service, and OPTION_4 is false because the app stays online continuously without manual intervention.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Overview of Hugging Face Spaces
QUESTION_ID: 1b538682-3679-48a6-94f7-8bf2825f1948
QUESTION_KEY: hf_spaces_overview_001_all
BASE_QUESTION_KEYS: hf_spaces_overview_001
QUESTION_TEXT: A developer uploads app.py and requirements.txt to Hugging Face Spaces and adds their Gemini API key as a secret. Which of the following outcomes correctly describe what they can expect from the platform?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: identify_hugging_face_spaces_purpose
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b0581c9f-d5ae-4e5f-bf1b-c23468e1e426
OPTION_1: The platform automatically builds and deploys the application on the cloud
OPTION_2_ID: 5f6e15d4-7c53-437f-b3d1-b6c7d0dc6c31
OPTION_2: A permanent public URL is generated that anyone can use to access the app
OPTION_3_ID: 26f33a43-48d1-4358-be46-eb6ab49b9a7f
OPTION_3: The API key remains secure and is never exposed in the uploaded source files
OPTION_4_ID: 28d3bca7-88f9-424a-9bdb-f6bead2bc497
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Hugging Face Spaces automatically builds and deploys the application, generates a permanent public URL for sharing, and keeps the API key secure by storing it as a secret rather than in the uploaded code — all three outcomes apply.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: How It Works
CONCEPT: uploading_application_files
QUESTION_ID: bf32e303-3c52-439c-b5f5-486c24bb7173
QUESTION_KEY: upload_files_001_v2
BASE_QUESTION_KEYS: upload_files_001
QUESTION_TEXT: What is the purpose of `requirements.txt` when deploying to Hugging Face Spaces?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: uploading_application_files
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 37a903c6-92b7-4b11-ad17-6d22d2ee81ac
OPTION_1: It lists the dependencies needed to build and run the application
OPTION_2_ID: 51f4f84e-a5cb-426a-bf7a-939c1c732794
OPTION_2: It stores the API keys required for the application to function
OPTION_3_ID: 97820a7d-0f90-40e0-8e11-991adf8a2b59
OPTION_3: It contains the main application logic and user interface code
OPTION_4_ID: f12f36c0-060d-4d12-b196-d4699a747424
OPTION_4: It specifies the cloud region where the application will be hosted
CORRECT_OPTION: OPTION_1
EXPLANATION: `requirements.txt` is the file that lists the dependencies of the application. When uploaded to Hugging Face Spaces alongside `app.py`, it tells the platform which packages to install during the build process.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Uploading Files for Deployment
QUESTION_ID: 4a0086fd-1faf-4476-905e-bfb76832298f
QUESTION_KEY: upload_files_001_tf_true
BASE_QUESTION_KEYS: upload_files_001
QUESTION_TEXT: A developer has written their LLM application logic and listed all third-party libraries it depends on. Before deploying to Hugging Face Spaces, they need to package these into two specific files. Uploading app.py and requirements.txt is sufficient to provide Hugging Face Spaces with everything it needs to build the application.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: uploading_application_files
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: f752f7ac-ec63-432b-af68-7b1b82b46423
OPTION_1: True
OPTION_2_ID: 4f6b8854-b44e-4a0d-a26f-0fe826d8f148
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. The Hugging Face Spaces deployment process requires uploading app.py, which contains the application code, and requirements.txt, which lists the dependencies — these two files are all that is needed for the platform to build the application.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Uploading Files for Deployment
QUESTION_ID: 754c4659-864c-4424-8ec9-ffc564d0a2db
QUESTION_KEY: upload_files_001_tf_false
BASE_QUESTION_KEYS: upload_files_001
QUESTION_TEXT: A developer preparing to deploy on Hugging Face Spaces is told they only need to upload one file — the application code — and that dependency information is automatically detected by the platform without any additional file.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: uploading_application_files
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 83b4d7e2-a768-4ee5-a8ad-711c6146b465
OPTION_1: True
OPTION_2_ID: 8290b170-a6d1-4ac8-ac08-e50a6490e9c1
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Deploying to Hugging Face Spaces requires two files: app.py for the application code and requirements.txt for the list of dependencies. Dependencies are not auto-detected; they must be explicitly declared in requirements.txt.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: How It Works
CONCEPT: uploading_application_files
QUESTION_ID: f2c0fd2e-ca50-42ec-8f54-59bf0eaaf292
QUESTION_KEY: upload_files_001_sb_two
BASE_QUESTION_KEYS: upload_files_001
QUESTION_TEXT: Statement I: `app.py` uploaded to Hugging Face Spaces contains the application code.\n\nStatement II: API keys are stored directly inside `requirements.txt` for secure access.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: uploading_application_files
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: cbbc8cf6-d47f-40b3-955e-717b649d5394
OPTION_1: Only Statement I
OPTION_2_ID: 38fb9885-5c17-4254-9b2b-aaa48fc45005
OPTION_2: Only Statement II
OPTION_3_ID: e4719ec1-842d-415b-9737-63023645ee77
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: c758e2dc-46eb-4bbe-8695-e884f9ca0aad
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: Only Statement I is correct. `app.py` does contain the application code. Statement II is false — API keys are added as secret keys separately and are not stored in `requirements.txt`, which lists only dependencies.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: How It Works
CONCEPT: uploading_application_files
QUESTION_ID: d8547894-65e4-4055-9044-775abd637fe1
QUESTION_KEY: upload_files_001_multi
BASE_QUESTION_KEYS: upload_files_001
QUESTION_TEXT: Which of the following are true about the files uploaded to Hugging Face Spaces for deployment? Select all that apply.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: uploading_application_files
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5affbd0b-0055-4553-b9eb-55c038fee72d
OPTION_1: `app.py` contains the application code
OPTION_2_ID: bfdd7ccd-d5b1-440b-9834-5e7e9238bbd3
OPTION_2: `requirements.txt` lists the dependencies of the application
OPTION_3_ID: 81225cf1-77b3-4a70-baaa-75b56b1adf3a
OPTION_3: `requirements.txt` is used to store secret API keys securely
OPTION_4_ID: 3f0e1ed1-04ac-494c-a69c-1982de61d373
OPTION_4: A `Dockerfile` is required alongside `app.py` for deployment
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 and OPTION_2 are correct. `app.py` holds the application code and `requirements.txt` lists the dependencies — these are the two files uploaded during deployment. API keys are added as secrets separately, and a `Dockerfile` is not required.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Uploading Files for Deployment
QUESTION_ID: 6bd89713-fa28-4517-bde6-b6d85cd23956
QUESTION_KEY: upload_files_001_all
BASE_QUESTION_KEYS: upload_files_001
QUESTION_TEXT: A developer is preparing the upload step for a Hugging Face Spaces deployment. Which of the following statements correctly describe the roles of the files they must upload?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: uploading_application_files
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dccbdc32-ee45-42dd-abdb-50f4193c6ea1
OPTION_1: app.py holds the application logic that Hugging Face Spaces will run
OPTION_2_ID: 03a6a2d8-d1c7-477e-bab2-ecadb3add13a
OPTION_2: requirements.txt declares the external packages the application depends on
OPTION_3_ID: 8edc1ac3-711d-47be-a914-677c497693f9
OPTION_3: Both files must be present for Hugging Face Spaces to successfully build the app
OPTION_4_ID: de69a66c-bd00-4be0-8154-2a499f4b9fe8
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. app.py holds the application logic, requirements.txt declares the external dependencies, and both files are required together for Hugging Face Spaces to successfully build and run the application.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Uploading Files for Deployment
QUESTION_ID: 5b5197fd-fc2c-4b0c-bf5b-36ee37589d1f
QUESTION_KEY: upload_files_001_match
BASE_QUESTION_KEYS: upload_files_001
QUESTION_TEXT: Match each item in Column A with its correct role in Column B for a Hugging Face Spaces deployment.\n\n**Column A**\nA. app.py\nB. requirements.txt\nC. Secret keys\n\n**Column B**\n1. Lists the external packages needed to run the application\n2. Contains the application source code uploaded to the platform\n3. Stores API credentials securely outside the uploaded source files
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: uploading_application_files
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 45578ee0-edbc-4f4e-af17-3cb12b09790d
OPTION_1: A→2, B→1, C→3
OPTION_2_ID: 27a5b645-ceaa-4058-b1fa-3c89c42939bd
OPTION_2: A→1, B→2, C→3
OPTION_3_ID: 9cc639d0-d4c1-42bf-a699-4d0282098141
OPTION_3: A→2, B→3, C→1
OPTION_4_ID: f2a43aed-3422-462f-b086-56cbad636b92
OPTION_4: A→3, B→1, C→2
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (A→2, B→1, C→3) is correct. app.py contains the application source code (2); requirements.txt lists the external packages needed to run the application (1); and secret keys store API credentials securely outside the uploaded source files (3).
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: How It Works
CONCEPT: adding_secret_api_keys
QUESTION_ID: af41b7d0-e438-44f8-beb8-e9b464fa2629
QUESTION_KEY: secret_keys_001_v2
BASE_QUESTION_KEYS: secret_keys_001
QUESTION_TEXT: What is the purpose of adding secret keys in Hugging Face Spaces during deployment?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: adding_secret_api_keys
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4855d71b-91e5-4e7b-8c82-574e64cea2c3
OPTION_1: To securely store API keys without exposing them in the application code
OPTION_2_ID: 7c41d5b0-8b7d-48b2-b3bd-498e0214e1c3
OPTION_2: To automatically generate new API keys for each deployment build
OPTION_3_ID: 52ca4c55-b56f-4a1a-b4b3-5f9e47bbe652
OPTION_3: To list all external libraries the application depends on
OPTION_4_ID: 8882e32b-08e3-4341-a6b8-3206ba0105fd
OPTION_4: To embed credentials directly into the uploaded `app.py` file
CORRECT_OPTION: OPTION_1
EXPLANATION: Secret keys in Hugging Face Spaces allow API keys to be stored securely so they are never exposed in the application code, keeping credentials safe during deployment.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: How It Works
CONCEPT: adding_secret_api_keys
QUESTION_ID: 8fc50f71-3f77-460b-b7e4-d4c417f24519
QUESTION_KEY: secret_keys_001_fill
BASE_QUESTION_KEYS: secret_keys_001
QUESTION_TEXT: In Hugging Face Spaces, API keys like the Gemini API key are added as \_\_\_\_\_\_\_ so they are never exposed in the application code.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: adding_secret_api_keys
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: dbfa6665-2e72-458c-acee-1d59aa6fecb5
OPTION_1: secret keys
OPTION_2_ID: cebe81df-b80e-4c7d-bca0-a24adb39ff60
OPTION_2: dependency declarations in `requirements.txt`
OPTION_3_ID: 9a45e25f-1828-40dc-af66-c64205ff29c5
OPTION_3: hardcoded values inside `app.py`
OPTION_4_ID: a2834c0b-b084-464c-8f53-1120a7185502
OPTION_4: auto-generated tokens by Hugging Face
CORRECT_OPTION: OPTION_1
EXPLANATION: API keys are added as secret keys in Hugging Face Spaces, ensuring they remain secure and are never exposed in the application code.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Securing API Keys with Secrets
QUESTION_ID: 30120a0b-2883-417c-b88e-7f0a1cf4894d
QUESTION_KEY: secret_keys_001_tf_true
BASE_QUESTION_KEYS: secret_keys_001
QUESTION_TEXT: A developer is about to upload app.py to Hugging Face Spaces but is concerned that including the Gemini API key directly in the file would expose it to anyone who views the source. Using Hugging Face Spaces' secret key mechanism fully addresses this concern.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: adding_secret_api_keys
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5cb452ea-b8b9-4357-a784-84f9e5586a65
OPTION_1: True
OPTION_2_ID: c9e1517b-b6af-46cd-8f21-6cd40c9fb308
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Hugging Face Spaces allows API keys to be added as secret keys, which keeps them entirely out of the uploaded source code and prevents them from being exposed to anyone who views the application files.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Securing API Keys with Secrets
QUESTION_ID: 49d39a48-a78e-49a1-b8e9-d69d0ffa24d7
QUESTION_KEY: secret_keys_001_tf_false
BASE_QUESTION_KEYS: secret_keys_001
QUESTION_TEXT: A developer is told that the safest way to use a Gemini API key on Hugging Face Spaces is to store it in a variable at the top of app.py, since the platform encrypts all uploaded files automatically.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: adding_secret_api_keys
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9283a8b6-d87b-4e56-ad9e-f9bd79b6adac
OPTION_1: True
OPTION_2_ID: 8cd92c30-5583-45e8-b1df-c28e8afb536c
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. The correct approach is to add the API key as a secret key in Hugging Face Spaces, not to embed it inside app.py. Hugging Face Spaces does not automatically encrypt uploaded files; secrets must be explicitly added through the platform's secret key mechanism.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Securing API Keys with Secrets
QUESTION_ID: d72dc1e7-6d0a-4954-8b93-96399117d30d
QUESTION_KEY: secret_keys_001_sb_two
BASE_QUESTION_KEYS: secret_keys_001
QUESTION_TEXT: Statement I: Hugging Face Spaces provides a secret key mechanism that keeps API keys out of the uploaded application code.\n\nStatement II: A developer who stores their Gemini API key in requirements.txt instead of as a secret key is following the recommended practice for Hugging Face Spaces deployments.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: adding_secret_api_keys
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5bcd8d2d-3040-43b0-9ff4-ef5d4c80a7c4
OPTION_1: Only Statement I
OPTION_2_ID: 774e342b-a4d6-4eb8-80ed-87847d3563ec
OPTION_2: Only Statement II
OPTION_3_ID: 13f9f601-bafd-4cad-b4e6-64418edae1d6
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: fc484288-08a3-4dd7-9d3e-0bf959826693
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is accurate — Hugging Face Spaces has a secret key mechanism that keeps API keys out of the source code. Statement II is false — requirements.txt is for listing dependencies, not for storing API keys; the recommended practice is to use the platform's secret key feature.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Securing API Keys with Secrets
QUESTION_ID: c562f8ee-38ba-4c24-9fa4-6482587912a6
QUESTION_KEY: secret_keys_001_multi
BASE_QUESTION_KEYS: secret_keys_001
QUESTION_TEXT: A developer is deploying a Study Assistant that uses a Gemini API key to Hugging Face Spaces. Which of the following practices correctly describe how they should handle the API key? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: adding_secret_api_keys
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: afd3f734-b239-4a49-a66b-df62f3b977dc
OPTION_1: Add the API key as a secret key through the Hugging Face Spaces interface
OPTION_2_ID: e57c1d52-1bd8-4823-b72b-bdfbcb266e57
OPTION_2: Keep the API key out of app.py so it is never visible in the uploaded source code
OPTION_3_ID: 0fd4f18d-f0b9-4624-a073-cdd9d40e45e3
OPTION_3: Paste the API key directly into requirements.txt for the platform to read at build time
OPTION_4_ID: 26566c6e-52a7-4396-9768-11274c85dfb6
OPTION_4: Rely on Hugging Face to auto-generate a new API key on the developer's behalf
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 and OPTION_2 are correct. The API key should be added through the Hugging Face Spaces secret key interface, and it must be kept out of app.py to avoid exposure in the source code. OPTION_3 is incorrect because requirements.txt is for dependencies, not credentials. OPTION_4 is incorrect because Hugging Face does not generate API keys on behalf of developers.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Securing API Keys with Secrets
QUESTION_ID: 7267ea0a-3bd1-4f12-b17d-790d78380b0a
QUESTION_KEY: secret_keys_001_none
BASE_QUESTION_KEYS: secret_keys_001
QUESTION_TEXT: A developer needs to provide their Gemini API key to a Hugging Face Spaces application without exposing it in any uploaded file. Which of the following approaches correctly describes how this is achieved on the platform?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: adding_secret_api_keys
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6becd8bf-5ff5-49fc-9e1a-bfab08bceb3a
OPTION_1: Encode the API key in Base64 and paste it as a comment inside app.py
OPTION_2_ID: fc74b320-ad45-4432-a4b7-ca73ff371584
OPTION_2: Add the API key as a value inside requirements.txt under a [secrets] section
OPTION_3_ID: cda8d786-a817-4399-8593-7deeae8caaf0
OPTION_3: Upload a separate credentials.txt file that the platform reads at build time
OPTION_4_ID: 89f73fe2-d100-48df-bfee-5a17d90109b5
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. None of the described approaches match the correct method. Hugging Face Spaces provides a dedicated secret key mechanism where the developer adds the API key directly through the platform interface, keeping it entirely out of all uploaded files.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Automatic Deployment and Live URL
QUESTION_ID: b0d9f903-627d-4f08-9057-c83127dc6299
QUESTION_KEY: auto_deploy_001_v2
BASE_QUESTION_KEYS: auto_deploy_001
QUESTION_TEXT: A developer uploads app.py and requirements.txt to Hugging Face Spaces and adds their API key as a secret. They then step away without doing anything else. Which outcome best explains why their application is accessible to the public shortly afterward?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: automatic_deployment_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 403baecc-c0ef-4a09-80f6-346a2fa413d7
OPTION_1: Hugging Face automatically builds the app on the cloud and generates a public URL
OPTION_2_ID: 89e8a1ce-6e40-4d03-b6b8-aece51d034bd
OPTION_2: The developer's Colab notebook continues running and serves the app remotely
OPTION_3_ID: 714c6d0f-c41a-4f32-a6dd-84737dfe81f0
OPTION_3: Hugging Face emails the developer a build script they must run on their own server
OPTION_4_ID: a2dd8675-70a1-4001-8f9a-218f9a9f3b6f
OPTION_4: The platform queues the app for manual review before assigning it a private link
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. After the developer uploads the required files and adds the secret key, Hugging Face Spaces automatically builds and deploys the application on the cloud and provides a permanent public URL — no further action from the developer is needed.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Automatic Deployment and Live URL
QUESTION_ID: 3c156517-4e3d-4054-a9be-b79705fd95a8
QUESTION_KEY: auto_deploy_001_fill
BASE_QUESTION_KEYS: auto_deploy_001
QUESTION_TEXT: After a developer uploads their files and adds secret keys to Hugging Face Spaces, the platform automatically builds and deploys the application and provides a \_\_\_\_\_\_\_ that can be shared with anyone in the world.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: automatic_deployment_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 02a59d04-5355-4150-b46a-927b12fb59b3
OPTION_1: Permanent public URL accessible to anyone without login
OPTION_2_ID: 35ef4feb-cf38-47aa-a3ea-8ba75561e92d
OPTION_2: Private dashboard link visible only to the account owner
OPTION_3_ID: edcc4aed-c18c-44f2-98ae-adc30a93b6fc
OPTION_3: Temporary access token that expires after the first session
OPTION_4_ID: 46067b88-206c-465f-8480-a944d9f39fa2
OPTION_4: Downloadable archive file containing the built application
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Hugging Face Spaces provides a permanent public URL after automatic deployment, which the developer can share with anyone in the world to give them access to the live application.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Automatic Deployment and Live URL
QUESTION_ID: 6c130025-b482-46ba-9dce-a0f8463251c9
QUESTION_KEY: auto_deploy_001_tf_true
BASE_QUESTION_KEYS: auto_deploy_001
QUESTION_TEXT: A developer uploads their Study Assistant files to Hugging Face Spaces on a Monday and does nothing else. A colleague in another country visits the app's URL on Friday and it loads successfully. This is possible because Hugging Face Spaces keeps deployed applications running continuously without requiring the developer to take any action.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: automatic_deployment_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: e6d6abe2-2d81-4ab6-855f-6721ede75e83
OPTION_1: True
OPTION_2_ID: d82c83c9-ab66-411e-898a-d8774f26f519
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (True) is correct. Hugging Face Spaces automatically builds and deploys the application and keeps it online 24/7, so a colleague can access it days later without the developer needing to do anything after the initial upload.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Automatic Deployment and Live URL
QUESTION_ID: f9cf8f6a-b504-4d26-9280-bd6843b9e018
QUESTION_KEY: auto_deploy_001_tf_false
BASE_QUESTION_KEYS: auto_deploy_001
QUESTION_TEXT: A developer is told that after uploading files to Hugging Face Spaces, they must log back in every 24 hours to manually restart the application server to keep it accessible to users.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: automatic_deployment_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: b493fb45-1938-4206-950b-4b419ae382b7
OPTION_1: True
OPTION_2_ID: 607a90a9-4dbc-42a3-b67a-1e38455aaabd
OPTION_2: False
CORRECT_OPTION: OPTION_2
EXPLANATION: OPTION_2 (False) is correct. Hugging Face Spaces automatically builds, deploys, and keeps the application online 24/7 after the initial upload. The developer does not need to log in periodically or manually restart the server.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Automatic Deployment and Live URL
QUESTION_ID: 95f47ef7-98d9-426f-b0be-d9b2b0369cf2
QUESTION_KEY: auto_deploy_001_sb_two
BASE_QUESTION_KEYS: auto_deploy_001
QUESTION_TEXT: Statement I: After files are uploaded to Hugging Face Spaces, the platform builds and deploys the application automatically without any further action from the developer.\n\nStatement II: The permanent public URL generated by Hugging Face Spaces becomes invalid if the developer closes their browser or shuts down their local machine.
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: automatic_deployment_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 44c77218-01c4-4d08-88b9-2deeb441c932
OPTION_1: Only Statement I
OPTION_2_ID: 749b8c2d-9fc8-497b-a3d8-6d00eb8134b2
OPTION_2: Only Statement II
OPTION_3_ID: 5c65470a-edfa-45f8-a147-170e610d8456
OPTION_3: Both Statement I and Statement II
OPTION_4_ID: 49cda96c-11bb-40c5-8811-679011aa4f28
OPTION_4: Neither Statement I nor Statement II
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 is correct. Statement I is accurate — Hugging Face Spaces handles building and deployment automatically once files are uploaded. Statement II is false — the URL is permanent and the app stays online 24/7 on the cloud, independent of the developer's local machine or browser state.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: How It Works
CONCEPT: automatic_deployment_process
QUESTION_ID: 6f01f43b-2cbf-4aa1-ba86-f19d86dc2e44
QUESTION_KEY: auto_deploy_001_multi
BASE_QUESTION_KEYS: auto_deploy_001
QUESTION_TEXT: Which of the following are outcomes of the automatic deployment process on Hugging Face Spaces? (Select all that apply)
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MORE_THAN_ONE_MULTIPLE_CHOICE
LEARNING_OUTCOME: automatic_deployment_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 265e0ca0-171c-4a0b-8bd2-a615c10b49f9
OPTION_1: The application is built and deployed on the cloud automatically
OPTION_2_ID: dfe26132-5414-4fd6-aa2e-a3c0dd3f906d
OPTION_2: A permanent, public URL is generated and can be shared with anyone
OPTION_3_ID: 9b964d60-2681-4ab1-b4d8-6d401f5cea5b
OPTION_3: The developer must select a deployment region before the app goes live
OPTION_4_ID: f9d27263-5c7c-44ba-98a8-e876a331c758
OPTION_4: The app is cloned into a private repository awaiting further configuration
CORRECT_OPTION: OPTION_1, OPTION_2
EXPLANATION: OPTION_1 and OPTION_2 are correct. Hugging Face Spaces automatically builds and deploys the application on the cloud and provides a permanent, public URL. No manual region selection or private repository cloning is involved.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Automatic Deployment and Live URL
QUESTION_ID: 94dd4caf-572b-402a-8b0c-c1f67ba50704
QUESTION_KEY: auto_deploy_001_all
BASE_QUESTION_KEYS: auto_deploy_001
QUESTION_TEXT: A developer has just completed the full Hugging Face Spaces setup: files uploaded, API key added as a secret. Which of the following outcomes correctly describe what the platform delivers from this point forward?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: automatic_deployment_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 5cc525e2-eed2-42ae-8c55-caef01d5147f
OPTION_1: The application is built and hosted on the cloud without manual steps from the developer
OPTION_2_ID: 2bbbc334-f747-406c-94e5-03269b70f1cd
OPTION_2: A shareable public URL is generated that gives anyone access to the live application
OPTION_3_ID: b12e73eb-ab75-4971-bdb9-222b4c1af298
OPTION_3: The app remains accessible around the clock without the developer keeping anything running locally
OPTION_4_ID: 15f7d5f1-f18e-4abb-b5ab-c74615d67b8d
OPTION_4: All of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (All of the given options) is correct. Once setup is complete, Hugging Face Spaces automatically builds and hosts the application, generates a shareable public URL, and keeps the app accessible 24/7 without requiring the developer to maintain any local environment.
BLOOM_LEVEL: APPLY
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Automatic Deployment and Live URL
QUESTION_ID: 87726db8-10f3-4c50-9d9d-5fb95a09c3f3
QUESTION_KEY: auto_deploy_001_none
BASE_QUESTION_KEYS: auto_deploy_001
QUESTION_TEXT: A developer uploads their files and secret keys to Hugging Face Spaces. A colleague asks what additional step the developer must complete on the platform before the application becomes publicly accessible. Based on the deployment process described, which answer is correct?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: automatic_deployment_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 88130ff1-2882-493b-8ce0-69aac6a59e06
OPTION_1: The developer must select a geographic server region before the build can start
OPTION_2_ID: 4a9867e6-be35-4ac3-81d3-a5d0f8f6d7a4
OPTION_2: The developer must approve a preview build and click a publish button to go live
OPTION_3_ID: a5ca05ae-8d1d-474e-872f-a60ed7088ad0
OPTION_3: The developer must set an expiry date for the public URL before it is activated
OPTION_4_ID: 3ee5665b-19be-4eae-8f0d-0f2b09d20535
OPTION_4: None of the given options
CORRECT_OPTION: OPTION_4
EXPLANATION: OPTION_4 (None of the given options) is correct. No additional step is required. Hugging Face Spaces automatically builds and deploys the application and generates a permanent public URL once the files and secret keys are in place — the developer does not need to select a region, approve a preview, or configure a URL expiry.
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Deploying LLM Applications
SUB_TOPIC: Hugging Face Spaces
CONCEPT: Automatic Deployment and Live URL
QUESTION_ID: 52cf9aa4-7be4-4a00-aec4-e0b9e3da5874
QUESTION_KEY: auto_deploy_001_match
BASE_QUESTION_KEYS: auto_deploy_001
QUESTION_TEXT: Match each Hugging Face Spaces deployment step in Column A with its correct description in Column B.\n\n**Column A**\nA. Upload files\nB. Add secret keys\nC. Automatic deployment\nD. Get a live URL\n\n**Column B**\n1. Hugging Face builds and hosts the application on the cloud without manual steps\n2. A permanent public address is created so the application can be shared with anyone\n3. API keys are provided to the platform securely without embedding them in source code\n4. app.py and requirements.txt are provided to Hugging Face Spaces for building
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: automatic_deployment_process
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 6c4e33c8-dd20-4790-91d4-5935fbd30092
OPTION_1: A→4, B→3, C→1, D→2
OPTION_2_ID: 68a573d4-ba9f-457b-9b7d-7042c824fb44
OPTION_2: A→1, B→4, C→3, D→2
OPTION_3_ID: fcd5a766-d52d-42bd-9f13-74639b1daa52
OPTION_3: A→4, B→1, C→2, D→3
OPTION_4_ID: aeddbabf-f65f-4973-809a-d839ccab5210
OPTION_4: A→3, B→4, C→1, D→2
CORRECT_OPTION: OPTION_1
EXPLANATION: OPTION_1 (A→4, B→3, C→1, D→2) is correct. Uploading files means providing app.py and requirements.txt to the platform (4); adding secret keys means supplying API keys securely without embedding them in source code (3); automatic deployment means Hugging Face builds and hosts the app without manual steps (1); and getting a live URL means a permanent public address is created for sharing (2).
BLOOM_LEVEL: ANALYZE
-END-
TOPIC: Deploying a Gradio App to Hugging Face Spaces
SUB_TOPIC: Creating the requirements.txt File
CONCEPT: creating_requirements_txt
QUESTION_ID: 54b71994-1b78-4f68-8d1c-fff9cdc8763f
QUESTION_KEY: deploy_003
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: What does Hugging Face do with the contents of `requirements.txt` during the build process?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_requirements_txt
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 9a257bed-8dd0-45da-914a-465d67b83d1a
OPTION_1: It uses the file to validate that the uploaded `app.py` imports only listed packages
OPTION_2_ID: 70015cf5-78cd-4aee-bc37-7639582414a8
OPTION_2: It automatically installs the listed packages before running `app.py`
OPTION_3_ID: c8401c7e-0e29-45c0-a1f4-c7044a59a1f0
OPTION_3: It generates a virtual environment name based on the listed package versions
OPTION_4_ID: 9e27b7c4-9963-450b-bf09-ca46671ed484
OPTION_4: It displays the listed packages on the Space's public information page
CORRECT_OPTION: OPTION_2
EXPLANATION: Hugging Face reads `requirements.txt` and automatically installs the listed packages — `gradio` and `google-genai` — before running `app.py`, ensuring all dependencies are available in the server environment.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying a Gradio App to Hugging Face Spaces
SUB_TOPIC: Configuring Hugging Face Secrets
CONCEPT: configuring_huggingface_secrets
QUESTION_ID: b6f0c770-32ee-40e5-a75a-bb655f2ada6c
QUESTION_KEY: deploy_004
BASE_QUESTION_KEYS: NA
QUESTION_TEXT: When adding the Gemini API key as a secret in Hugging Face Spaces, why must the secret's **Name** field exactly match the string used in `os.getenv()`?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: MULTIPLE_CHOICE
LEARNING_OUTCOME: configuring_huggingface_secrets
CODE: NA
CODE_LANGUAGE: NA
OPTION_1_ID: 4b2dcb63-fb05-4945-9547-249b527d7384
OPTION_1: Hugging Face enforces a naming convention that mirrors Python variable naming rules
OPTION_2_ID: f011687d-f51d-40b2-bdd3-ceee7325f7af
OPTION_2: `os.getenv()` looks up the environment variable by that exact name, so any mismatch causes the key to not be found
OPTION_3_ID: 5b7ef78d-d051-4e8b-9669-0901807e52cf
OPTION_3: The secret name is used as the encryption key when Hugging Face stores the secret value
OPTION_4_ID: a830a925-7fb7-4eb6-94b5-bacaa6f8f8ca
OPTION_4: Hugging Face validates the secret name against the `google-genai` library's expected configuration keys
CORRECT_OPTION: OPTION_2
EXPLANATION: `os.getenv("GEMINI_API_KEY")` retrieves the environment variable by its exact name, so the secret must be named `GEMINI_API_KEY` in Hugging Face's Variables and Secrets settings for the app to successfully access the key.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying Gradio Apps to Hugging Face Spaces
SUB_TOPIC: Creating Deployment Files
CONCEPT: Purpose of requirements.txt in Hugging Face deployment
QUESTION_ID: 7b26c021-7555-4dd1-a99b-93f89dbfd218
QUESTION_KEY: deploy_003_cfun
BASE_QUESTION_KEYS: deploy_003
QUESTION_TEXT: What does the given requirements.txt content accomplish in the context of deploying a Gradio app to Hugging Face Spaces?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: creating_requirements_txt
CODE: gradio
google-genai
CODE_LANGUAGE: TEXT
OPTION_1_ID: 0d6a3321-263b-418f-aba2-39964e9c3b71
OPTION_1: It saves the Gradio interface definition and Gemini client setup into one deployable script
OPTION_2_ID: 4454b31f-d5a1-4d43-b492-d66b93ff2c45
OPTION_2: It tells Hugging Face which Python packages to install before running app.py
OPTION_3_ID: 9751536c-7a70-400c-a23c-811dcc1c75d1
OPTION_3: It registers the app's dependencies with the Colab runtime during notebook execution
OPTION_4_ID: e2af049a-c072-4875-910d-679d0db674aa
OPTION_4: It pins exact package versions to guarantee a reproducible build on Hugging Face
CORRECT_OPTION: OPTION_2
EXPLANATION: Hugging Face reads requirements.txt during the build process and automatically installs every listed package — here "gradio" and "google-genai" — before executing app.py. This ensures all dependencies are present in the server environment when the app starts.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying Gradio Apps to Hugging Face Spaces
SUB_TOPIC: Modifying Code for Deployment
CONCEPT: Reading API keys from environment variables
QUESTION_ID: 782c3d46-c259-4231-aef4-889c4349a8e0
QUESTION_KEY: deploy_004_cotf
BASE_QUESTION_KEYS: deploy_004
QUESTION_TEXT: Assuming `GEMINI_API_KEY` has been set as a Hugging Face secret, the given code will store a non-None string value in `api_key`. True or False?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: configuring_huggingface_secrets
CODE: import os
api_key = os.getenv("GEMINI_API_KEY")
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 9a8a33cb-6520-4314-90fc-d7e392e7051d
OPTION_1: True
OPTION_2_ID: 33b7640b-a132-4f42-ab87-a7aaf17c6b64
OPTION_2: False
CORRECT_OPTION: OPTION_1
EXPLANATION: When a secret named GEMINI_API_KEY is configured in Hugging Face Spaces settings, it is exposed to the running app as an environment variable. `os.getenv("GEMINI_API_KEY")` looks up that variable by its exact name and returns its string value, so `api_key` will hold the key string rather than None.
BLOOM_LEVEL: UNDERSTAND
-END-
TOPIC: Deploying Gradio Apps to Hugging Face Spaces
SUB_TOPIC: Modifying Code for Deployment
CONCEPT: Initialising the Gemini client with an environment variable
QUESTION_ID: 1d0cc135-8500-439b-a362-43c53c56d9ae
QUESTION_KEY: deploy_004_cfun
BASE_QUESTION_KEYS: deploy_004
QUESTION_TEXT: What does the given code accomplish in the context of deploying the Study Assistant app to Hugging Face Spaces?
CONTENT_TYPE: MARKDOWN
QUESTION_TYPE: CODE_ANALYSIS_MULTIPLE_CHOICE
LEARNING_OUTCOME: configuring_huggingface_secrets
CODE: import os
from google import genai
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))
CODE_LANGUAGE: PYTHON
OPTION_1_ID: 309fe23a-9488-4de0-9470-b099f9b46e30
OPTION_1: It downloads the API key from the Gemini website and caches it locally for reuse
OPTION_2_ID: a741da6c-6f1a-43d3-b737-7ceddaab6577
OPTION_2: It reads the API key from a Hugging Face secret and uses it to initialise the Gemini client
OPTION_3_ID: 438b229e-d2f7-48c0-87b8-c4e5349fe57a
OPTION_3: It prompts the user to enter their API key interactively each time the app starts
OPTION_4_ID: a4a3da6f-e236-4853-9aa6-bf4eb7e82587
OPTION_4: It imports os so the app can write files to the Hugging Face server's filesystem
CORRECT_OPTION: OPTION_2
EXPLANATION: `os.getenv("GEMINI_API_KEY")` reads the environment variable set as a secret in Hugging Face Spaces settings, returning the key's value at runtime without embedding it in source code. That value is passed directly to `genai.Client`, initialising the Gemini client securely.
BLOOM_LEVEL: UNDERSTAND
-END-
