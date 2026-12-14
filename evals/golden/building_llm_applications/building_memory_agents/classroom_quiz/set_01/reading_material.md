**Setting Up Colab Notebook for the Project Discussed in the Session**

- Session Initial Code : <a href="https://colab.research.google.com/drive/1sb32slndtA0Qc5sqb1N69vAuy80p1IFS?usp=sharing"  target="_blank">Click to open</a>
- Open the Colab Notebook and start coding

# Building Memory Agent using Langchain

## Introduction
In the previous session, we built the **SkillMap Agent** that helps to understand skill demand and find job openings.

Agents with memory are AI systems that can store and use past information to make better decisions in the present and future.

**Agent with memory = Large Language Model + Persistent Memory Store**

### Popular Types of Memory
1. **Short-Term Memory**
2. **Long-Term Memory**

### Short-Term Memory
Short-term memory refers to the model’s ability to remember information relevant to the current conversation or session.

* Recent messages
* Results from tool calls
* Task context

### Long-Term Memory
Long-term memory retains information across multiple sessions and interactions.

* User Preferences
* Interaction data
* Learned Behaviors

### Types of Long-Term Memory
Long-term memory can further be divided into three types:

1. **Episodic Memory**
2. **Procedural memory**
3. **Semantic memory**

---

## The Problem: Agent That Forgets
**Testing the SkillMap Agent**

* **User**: "What's the demand for generative ai in the industry and show me related job openings in India"
* **Agent**: *Responds with GenAI demand info and job listings*
* **User**: "Tell me more about the second job you showed"
* **Agent**: "I don't have information about previous jobs. Could you specify which job?"

**Agent forgot the previous conversation!** Each invocation starts fresh with no access to previous conversations.

### Understanding Why Agents Forget
**Current Agent Behaviour**
Each `agent.invoke()` call is completely independent. There’s no connection between calls by default. Every time we call the agent, it is a **NEW** session.

### The Need for Persistence
We need to save the conversation somewhere, so the agent can look back.
Two questions arise:
1. Where do we save it?
2. How does the agent find the right conversation?

**This is where LangGraph helps us!**


### Various Options for persistence include:

* LangGraph Built-in Persistence - Checkpointers
* LangChain - RunnableWithMessageHistory 
* Custom Vector Database Integration
* External Memory Services - Mem0.ai/Zep


### What is LangGraph?
LangGraph is a low-level orchestration framework for building, managing, and deploying long-running, stateful agents.

* Built by LangChain Inc. (creators of LangChain).
* Focuses on state management and memory.
* Can be used independently OR with LangChain.

### LangGraph vs LangChain
* **LangGraph**: Low-level (state, memory, persistence, checkpoints).
* **LangChain**: High-level (create_agent, tools).

LangChain’s `create_agent()` is built on top of LangGraph. This means we can use LangGraph’s memory features directly with our agent.


### Types of Memory in LangGraph
* **Short-Term memory**: Short-term memory enables agents to track multi-turn conversations
* **Long-Term memory**: Long-term memory stores user-specific or application-specific data across conversations


