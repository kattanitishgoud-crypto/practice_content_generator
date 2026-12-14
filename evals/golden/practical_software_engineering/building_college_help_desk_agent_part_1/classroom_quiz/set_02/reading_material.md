## Phase 02 — Planning

This is where the project gets its direction, defining **scope**, **timeline**, **budget**, **team**, and **identifying risks** — before a single line of code is written.

Planning converts requirements into:

- Pages of the application
- Reusable components
- API structure
- Folder organization
- State management design

### Who's Involved

**Key Roles:**

- Project Managers
- Senior Engineers
- Stakeholders

### Traditional Way of Planning

Developers would manually identify:

- Routes
- Components
- State

#### Define Routes

| Page | Purpose | Route |
|---|---|---|
| Home | College info | / |

#### Components

| Page | Purpose |
|---|---|
| Navbar | Header navigation with logo and links |
| HeroSection | Hero banner with intro & call-to-action |
| HiringStatsSection | Placement & hiring statistics |
| Footer | Footer with links & info |

**Home Page components:**

- FloatingChatButton
- ChatDrawer
- AboutSection
- AchievementsSection
- CourseSection
- QuestsSection
- MentorsSection
- StudentLifeSection
- EventsGallery

#### State

| Component | State |
|---|---|
| FloatingChatButton | chatOpen |
| ChatDrawer | messages, input, sending |

> This gives us a **blueprint of the application**, but it requires deep thinking and manual effort.

### AI-Assisted Planning

Instead of designing everything manually:

- Provide the SRS document ( Sample <a href="https://docs.google.com/document/d/1Lk3djaz4CQcwfnTh7pXHvVJdklMFalN_42tPE4zZ-WE/edit?tab=t.0#heading=h.6cfsbeglda83">SRS Document — College Help Desk Agent</a>
)
- Ask for structured system design output

> **Prompt:**

```
Based on this SRS, create a complete project structure and implementation plan.
Do not make any changes until you have 98% confidence in what you need to build —
ask me follow up questions until you reach that confidence.

PASTE THE SRS DOCUMENT or ADD THE FILE
```

> **Sample Output: **  <a href="https://docs.google.com/document/d/1aOoLW21ognatoWBXq_C3BGUnWXX21fXNkIFFtoRpvQc/edit?tab=t.0#heading=h.1pyp5lggoz4k">Planning Document — College Help Desk Agent</a>

---

## Phase 03 — Design

Design is the phase where we convert planning into **visual structure**. This is the stage where requirements are transformed into technical **blueprints**, **prototypes**, and **system architectures** — before coding begins.

### Who's Involved

**Key Roles:**

| Role | Responsibility |
|---|---|
| UI/UX Designers | Create wireframes, layouts, user flow |
| System Architects | Define technical structure and scalability |

### Traditional Way of Design

- Open Figma or Canva
- Manually draw every screen
- Iterate based on feedback
- Export assets and share with developers

**Challenges:**

- Takes a lot of time
- Many iterations
- Small changes require redesign
- Must convert design to code manually

> This could take **days to weeks**.

### AI-Assisted Design

Use AI tools to generate UI:

- Faster
- Iterative
- Beginner-friendly

> This makes early design faster without losing structure.

#### Tools

| Tool | Use |
|---|---|
| Stitch | Prompt → UI + code generation |
| Canva | Simple mockups and visuals |
| Uizard | Text → UI generation |
| Figma | Professional UI design + collaboration |

We will use **Stitch**.

**Stitch — Features:**

- Fast UI generation from prompts
- Beginner-friendly output
- Produces usable frontend structure
- Helps bridge the design → development gap

Sample Input: <a href="https://docs.google.com/document/d/1aOoLW21ognatoWBXq_C3BGUnWXX21fXNkIFFtoRpvQc/edit?tab=t.0#heading=h.1pyp5lggoz4k">Planning Document — College Help Desk Agent</a>

> **Prompt:**

```
I have a detailed Project Planning Document for College Help Desk Agent Application.
Based on this, create a complete UI/UX design for the application.
. . . . . . . .
Responsive design considerations. Once everything is clear,
generate the complete UI/UX design.

PASTE THE PROJECT PLAN or ADD THE FILE
```

> **Tip:** AI is iterative — design is not one-shot. Use follow-up prompts to get better results.

**Example follow-up prompt:**

```
Improve this design by making it more user-friendly for first-time college students.
Simplify navigation and reduce cognitive load.
```

> **Sample Output: ** <a href="https://nkb-backend-ccbp-media-static.s3-ap-south-1.amazonaws.com/ccbp_beta/media/content_loading/uploads/3aa091e4-274f-4014-a74a-1c7544e89cb4_stitch_college_help_desk_agent_.zip">Design Document — College Help Desk Agent</a>

> Our designs grow stronger with each iteration and refinement. **Better input = Better design output.**