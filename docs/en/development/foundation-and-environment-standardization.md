# SolutionAMA Development Foundation & Environment Standardization

> **Status:** Working Draft — In Progress  
> **Last updated:** 2027-01-02  
> **Purpose:** Record the current direction, decisions, and planned work while the foundation is being designed and built. This document is not a declaration that the architecture or implementation is complete.

## 1. Problem Intake and Prioritization

We begin by examining a problem through questions and answers. This initial dialogue helps clarify what the problem actually is, who or what it affects, what has already been tried, and what kind of outcome would be useful. We do not assume in advance that the answer must be software or that every discussion must lead to a development project.

The appropriate form of a solution depends on the nature of the problem. In some cases, a direct answer or a written document is enough. In others, the problem may call for a software-based solution, such as developing or improving a website. It may also be better addressed by sharing knowledge and experience through a live stream or YouTube content. These are different ways to deliver a solution, not goals that every problem must be made to fit.

We also have to decide which problems deserve attention first. Rather than concentrating on one type of activity or trying to pursue every possible idea, we compare needs and priorities, then allocate our limited time and resources accordingly. Work with relatively low importance or urgency may be deferred, reduced in scope, or deliberately set aside. Choosing what not to do is part of responsible problem-solving.

The process can therefore be summarized as:

1. Start with questions and answers to understand and examine the problem.
2. Identify an appropriate form of solution: an answer, a document, a software system, shared content, or a combination.
3. Evaluate the problem against other needs and establish its priority.
4. Define a practical scope and decide whether to proceed, defer, reduce, or set it aside.
5. Deliver the chosen solution and review whether it addressed the original need.

## 2. Why This Work Is Needed

SolutionAMA works on problems across different areas. Software development is an important means of solving problems, but it is not the only activity and should not consume all available time and resources.

The goal is not to build the largest framework or to recreate every capability already available in mature free and open-source products. When an existing solution is suitable, we should evaluate and use it. We should build only what our projects genuinely need or what existing solutions do not adequately address.

Our guiding principle is:

> **Solve problems first. Build only what we need. Share what we learn.**

We will develop and maintain practical systems for our own projects, improve them through real use, and share useful results and experience with other developers and creators.

## 3. Problem-Solving and Delivery Principles

### 3.1 Define the problem before choosing the technology

Understand the actual problem, the people and work involved, and the outcome that would make the effort worthwhile. A software solution should not be assumed to be necessary for every problem.

### 3.2 Set a clear scope for each phase

Some problems take substantial research and time before a complete solution can be proposed. In those cases, define the overall direction but divide the work into manageable phases.

For each phase, record:

- What this phase is intended to solve.
- What is explicitly outside this phase.
- The expected deliverable and completion criteria.
- Open questions, risks, and items deferred to later phases.

Complete and evaluate a useful phase before expanding its scope. This prevents an open-ended effort from delaying all practical outcomes.

### 3.3 Prefer practical progress over premature perfection

A first implementation does not need to match the completeness of a mature framework. It must, however, have an honest statement of its current capabilities, limitations, and intended use. Improve it through testing and real-world use rather than claiming completeness prematurely.

### 3.4 Use existing solutions where appropriate

Evaluate available libraries, frameworks, and services before building replacements. The decision to build should be based on project needs, integration, maintainability, control, and practical value—not on a goal of competing with established products.

## 4. Development and Broadcasting

Development is the primary activity; broadcasting is a way to share selected work and learning.

We will continue building and organizing systems even when a particular task is not suitable for a broadcast. As useful parts become sufficiently concrete, we can present their requirements, design decisions, implementation, problems encountered, and verified results in live streams and edited videos.

This means:

- Development schedules do not have to be driven by broadcast schedules.
- Not every development task needs to become a broadcast.
- Work that is not shown on air should still be documented where it matters for maintenance and continuity.
- Public content must distinguish implemented and verified capabilities from proposals and work in progress.

## 5. Target Architecture

The current direction separates the shared foundation, developer productivity tools, and individual applications.

### 4.1 SolutionAMA.Base

A separate solution and repository for reusable capabilities shared by multiple projects. Features should be distributed as independently versioned NuGet packages where that provides a useful boundary.

Initial package candidates (provisional):

| Candidate package | Intended responsibility |
| --- | --- |
| `SolutionAMA.Base.Common` | Shared types, results, exceptions, and utilities |
| `SolutionAMA.Base.Security` | Encryption, credential protection, and security capabilities |
| `SolutionAMA.Base.Database` | Common database access abstractions and provider integration |
| `SolutionAMA.Base.Member` | Member management |
| `SolutionAMA.Base.Authorization` | Roles, permissions, and access control |
| `SolutionAMA.Base.Document` | Document management |
| `SolutionAMA.Base.Board` | Board management |

These are design candidates, not a finalized package list. Package boundaries must follow cohesive responsibilities and dependency boundaries. Domain, Application, and Infrastructure responsibilities may be separated logically without automatically becoming separate NuGet packages.

### 4.2 Developer Productivity Tools

Tools that help build and maintain applications should be managed separately from the shared runtime foundation. Candidate capabilities include:

- SQL generation based on a selected database type, schema definition, and table prefix.
- Database schema reading from an existing database or imported DDL.
- C# data model generation from database schema metadata and database type mappings.
- Potential generation of DTOs, repository starting points, and schema documentation.
- Markdown authoring and document-management capabilities.

A possible future design is to use a database-independent schema metadata model as the input to multiple generators. Database-specific readers and type mappings would translate SQL Server or other supported database schemas into that model. SQL and C# output generators could then use the same metadata. This is a design direction, not an implemented capability.

### 4.3 Individual Applications

Applications such as ContentStudio and CodeUtilWorks should consume only the shared packages and tools they need. Application-specific business rules, entities, configuration, and UI should remain in their own projects unless a capability is genuinely reusable.

## 6. Planned Work Sequence

The current preparation sequence is:

1. **Design SolutionAMA.Base.** Define package responsibilities, internal architecture, dependency direction, versioning, testing, and distribution.
2. **Build the shared foundation.** Start with the common, security, and database capabilities required by the other modules.
3. **Build and validate management modules.** Develop Member and Authorization, followed by Document and Board, according to confirmed dependencies and project needs.
4. **Apply the foundation to ContentStudio.** Use a real application to validate package boundaries, configuration, integration, and maintenance.
5. **Extend CodeUtilWorks using the shared foundation.** Reconcile the existing CodeUtilWorks source and any embedded copy before adding the Markdown authoring and editing experience and related document-management capabilities.
6. **Standardize the development and operating environment.** Confirm source-control, build, test, package, deployment, backup, and maintenance procedures.
7. **Record verified operating guidance in OPSHUBAMA.** Keep the documentation aligned with the actual implementation and decisions.

This sequence is provisional and may be adjusted as dependencies and findings become clear. In particular, CodeUtilWorks work that depends on shared modules should not be implemented prematurely with temporary duplicate foundations.

## 7. Completion Criteria for Each Phase

A phase should be considered complete when its agreed scope has a usable result and its completion criteria have been checked. Depending on the phase, this may include:

- Clear responsibility and documented design decisions.
- Build and relevant tests passing.
- Integration verified in a real project where applicable.
- Known limitations and deferred work recorded.
- Reproducible versioning, distribution, or deployment steps where applicable.

Completion of one phase does not mean the entire system is finished. It means the agreed result is available and the next phase can be planned deliberately.

## 8. Current Status and Open Design Work

The following items remain under design or verification:

- Final SolutionAMA.Base package boundaries and project structure.
- Internal layering and dependency rules for each module.
- Shared file/attachment capabilities and their relationship to Document and Board.
- Database schema metadata model and supported database providers.
- SQL and C# generation conventions, including table-prefix and naming rules.
- NuGet publishing and access strategy.
- CodeUtilWorks source reconciliation and Markdown/document workflow design.
- Detailed development-environment and operating procedures.

These items will be updated as decisions are made and validated. Until then, they should be treated as open work rather than established standards.

---

**Working principle:** Build what our projects need, validate it through actual use, improve it in manageable phases, and share the useful results and lessons.
