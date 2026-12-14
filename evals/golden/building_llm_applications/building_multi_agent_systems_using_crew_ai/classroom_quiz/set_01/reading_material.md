# Introduction

In our previous session, we learned about integrating MCP Servers in LangChain Agents — integrating MCP in LangChain, using MultiServerMCPClient, Tavily MCP Server, and retrieving tools from MCP using `get_tools()`.
Now in this unit, we will understand Multi-Agent Systems, and learn how to build multi-agent systems using CrewAI and the core components of Crew AI.

## AI Agent

An AI agent is a system that can operate independently to achieve a specific goal without constant human intervention.

## Beyond Single Agents

Many challenges can be solved with a "Single agent, multi-tool" approach, where one agent is given access to a variety of tools and knowledge sources.

### Example

User asks: "Research latest iPhone and create a comparison doc"

**Single Agent Process:**

1.  Search the web for iPhone info
2.  Read multiple articles
3.  Organize information
4.  Create document
5.  Format it nicely

(All done by ONE agent)

### Challenges of Single-Agent Systems

As tasks become more complex, a single agent might face significant challenges:

*   **Tool Overload** — Managing too many tools can make the Agent harder to make clear decisions. 
*   **Contextual Limitations** — LLMs struggle with performance when context grows.
*   **Specialization Deficiency** — A single agent cannot master diverse tasks.


# Introduction to Multi-Agent Systems

### What is a Multi-Agent System?

A Multi-Agent System is a team of AI agents with specialized roles working together to solve complex tasks efficiently.

### Team of AI Specialists

Multi-Agent Systems are like having a team of AI specialists, where:

*   Each agent has <b>a specific role and expertise</b>
*   Agents can <b>communicate</b> with each other
*   They <b>collaborate</b> to solve complex problems
*   They can <b>share information</b> and <b>delegate tasks</b>
*   Finally, they produce a single output

### Example - Making a Movie

*    **Director** — Plans the overall vision
*    **Actors** — Perform the scenes
*    **Cinematographer** — Handles camera work
*    **Music Composer** — Creates background score
*    **Editor** — Puts everything together

Each person is an expert in their role, and they work together to create the final movie!


### Example - Planning a Wedding

Imagine you're planning a wedding. You need:

*   Someone to handle <b>decorations</b> and make everything beautiful
*   Another person to manage the <b>food</b> and catering
*   Someone to <b>coordinate with guests</b> and handle RSVPs
*   Another to handle <b>entertainment</b> and music

Each person has their own expertise and responsibilities, but they all work together toward the same goal: creating an amazing celebration. This is exactly how Multi-Agent AI Systems work!

### How It Works

Just like each person in a team has a unique role but everyone works toward one goal, a Multi-Agent AI system also works in a similar manner. 

Have you worked in a team where different strengths of different people made the result better than one person doing everything?

### Real World Applications - Trading Systems

Trading systems use multiple agents to monitor markets, analyze trends, execute trades, and manage risk, enabling faster and smarter trading than single-agent systems.

*   **Monitoring Agent** — Collects real-time and historical market data
*   **Strategy Agent** — Analyzes and decides trading actions
*   **Execution Agent** — Places trades efficiently
*   **Risk Management Agent** — Ensures safe and controlled trading

### Real World Applications - Vehicle Systems

Autonomous vehicles use specialized agents for perception, planning, traffic, and safety, working together to navigate complex situations safely.

*   **Perception & Control Agent** — Senses & understands the vehicle's environment and controls the vehicle
*   **Planning Agent** — Plans the vehicle's route
*   **Safety Agent** — Monitors the system for safety (speed limit, etc.)

### Key Characteristics of Multi-Agent Systems

*   **Collaboration** — Agents interact and share information to tackle complex challenges
*   **Autonomy** — Each agent operates independently, making its own decisions
*   **Specialization** — Agents are designed for specific tasks, enhancing efficiency
*   **Scalability** — New agents can be added to the system easily as needs grow

