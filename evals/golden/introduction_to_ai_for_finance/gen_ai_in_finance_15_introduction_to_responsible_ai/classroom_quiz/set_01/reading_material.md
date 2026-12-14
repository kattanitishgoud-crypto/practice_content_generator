# Introduction to Responsible AI

**Course:** Generative AI in Finance  
**Topic:** From ethical principles to engineering practice  
**Unit Number:** 15

---

# Where We Are

In the previous session, we asked: _"Should we build this at all?"_

We talked about six things to care about — **fairness, privacy, transparency, human oversight, accountability, and safety.**

Say we've thought about all six and decided to go ahead.

Now a new question shows up — _"How do we actually build it the right way?"_

**Solution: Responsible AI.**

---

# A Story First — Google AI Overviews

In **May 2024**, Google launched **AI Overviews** — a small summary at the top of every Google search.

For a few days, things got weird:

- _"How do I make cheese stick to my pizza?"_ → _"Add about 1/8 cup of non-toxic glue to your sauce."_
- _"How many rocks should I eat?"_ → _"At least one small rock per day."_
- Running with scissors was good exercise.
- Cats had been to the moon.

The screenshots went everywhere.

[Source: BBC](https://www.bbc.com/news/articles/cd11gzejgz4o)

## So What Went Wrong?

Nothing broke. The model wasn't faulty.

Nobody at Google was being unethical either.

The team simply didn't ask one question before launch:

> **"What could go wrong here?"**

**Responsible AI starts with asking that question.**

---

# What Is Responsible AI?

> **Responsible AI is an approach to designing and deploying AI systems that are safe, transparent, ethical, and aligned with human values. Its goal is to prevent harm, mitigate bias, and ensure human oversight across the entire AI lifecycle.**

In short, it turns the values we talked about in the previous session into real engineering practice — things we can test, document, and ship.

---

# How Is It Different From AI Ethics?

Think of a hospital:

- A **doctor's promise** says _"do no harm."_ That's the **value**.
- The **hospital's rules** — wash hands, check the patient's name, mark the surgery spot — that's the **practice**.

The promise without the rules is just a poster on the wall.

The rules without the promise feel pointless.

We need both.

That's how **AI Ethics** and **Responsible AI** work together.

## AI Ethics vs Responsible AI

|              | **AI Ethics**                  | **Responsible AI**                                 |
| ------------ | ------------------------------ | -------------------------------------------------- |
| **Asks**     | _Should we build this?_        | _How do we build it the right way?_                |
| **Made of**  | Values, principles             | Checks, tests, documents                           |
| **Lives in** | Boardrooms, papers, the news   | Code reviews, model records, pre-launch checklists |
| **Sample**   | The Belmont Report, UNESCO AI  | Microsoft Responsible AI Standard, NIST AI RMF     |

> **Ethics is the why. Responsible AI is the how.**

---

# Core Principles of Responsible AI

We already know the six names from the previous session. Here's what each one **looks like in practice** — what we actually do as a team.

| Value _(last session)_   | What we do about it _(this session)_                                                                              |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| **Fairness**             | We check if the AI treats everyone equally — same rules for men, women, every region, every age. Before launch, and every month.  |
| **Transparency**         | We tell the user _"AI is talking to you"_ and we show where the answer came from.                                  |
| **Accountability**       | Every AI version has a clear owner — who built it, who approved it, how to switch it off.                          |
| **Privacy & Security**   | We hide personal details (names, phone numbers, card numbers) before sending data to the AI. The rest is locked.   |
| **Human Oversight**      | Big actions — sending money, blocking an account, denying a loan — wait for a human to approve.                    |
| **Reliability & Safety** | If the AI isn't sure, it stops and asks. It doesn't guess.                                                         |

---

# Three Checkpoints Before Launch

Every team sets up three things _before_ shipping AI.

## 1. Oversight and Testing

Modern AI products use many models — sometimes hundreds. We test them often and keep a human watching critical decisions.

_Think of it like cricket DRS — the AI suggests, the umpire decides._

_Source: [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)._

## 2. Clean and Accurate Data

The model is only as good as what it learns from. Training data should be:

- Good quality
- Diverse
- Free of obvious bias
- A fair picture of the people the AI will serve

_Garbage in, garbage out._

_Source: [Google's People + AI Guidebook](https://pair.withgoogle.com/guidebook/)._

## 3. Ethical Design

Be clear about what the AI is for. The goal must match:

- The team's values
- The law
- What society expects

If we can't say out loud what the AI is for, pause.

_Source: [Microsoft Responsible AI Standard v2](https://www.microsoft.com/en-us/ai/responsible-ai)._

---

