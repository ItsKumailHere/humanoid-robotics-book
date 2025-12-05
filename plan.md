1 — Goal

Produce a high-quality, academically rigorous, fully AI/spec-driven textbook on Physical AI & Humanoid Robotics, structured and generated using Spec-Kit Plus, written in Docusaurus, and deployed to GitHub Pages.

2 — Architecture (Book-only)
System Layers
A. Authoring Layer

Spec-Kit Plus used to create:

Constitution

Specs

Plan

Tasks

Implementations (Chapters)

All authoring done via PRs that reference task IDs.

B. Book Layer

Docusaurus site with /docs folder containing modular chapters.

Each chapter follows a strict standardized template:

Concepts

Examples

Code/Pseudocode

Diagrams + descriptions

Exercises

Summary

Citations

C. CI Layer

Lint checks:

MDX formatting

Required section presence

Citation presence checks

Naming and folder structure

D. Deployment Layer

GitHub Actions deploys:

On merge to main

To GitHub Pages with custom domain (if desired)

3 — Content Pipeline (Book-only)
3.1 — Chapter Template

Every chapter is created from a canonical MDX template:

chapter_id

title

learning_objectives

concepts

examples

pseudocode/code

diagram(s)

exercises

summary

references/citations

This template is created once and used for all chapters.

3.2 — Authoring Process

You create /sp.task for each chapter skeleton.

Implementation produces:

The MDX file

Any diagrams (SVG preferred)

Exercises

Code/pseudocode files

3.3 — Quality Gates

All factual statements must reference real, verifiable sources.

Equations must be correct (LaTeX or MDX math).

SI units throughout.

Code must be runnable (or validated pseudocode).

Diagrams must include alt-text.

4 — Chapter Structure (Parallel-Friendly)

Chapters produced in parallel, not in sequence.

Main Modules

Foundations of Humanoid Robotics

Kinematics

Dynamics

Actuators & Motors

Sensors

Control Systems

Motion Planning

Locomotion & Gait

Perception

Manipulation

Simulation

Safety

AI Integration / Embodied Intelligence

Each chapter = independent module, independently authored, independently reviewed.

5 — Deployment Pipeline (Book-only)
Docusaurus Setup

Install Docusaurus classic template.

Configure sidebar structure for chapters.

Configure navbar, footer, and versioning.

GitHub Pages Deployment

GitHub Action:

Build site

Export static pages

Push to gh-pages branch

Site auto-updates on every merge to main.

6 — Tasks 
Phase A — Bootstrapping

T-A1: Initialize Docusaurus project

T-A2: Configure GitHub Pages deployment

T-A3: Create the standardized chapter template (MDX)

T-A4: Set up MDX lint rules (citations, structure checks)

T-A5: Create book folder structure (chapters + placeholders)

Phase B — Chapter Production (Parallel)

For each chapter:

T-B1.x: Create chapter skeleton (empty template copy)

T-B2.x: Fill content (concepts, examples, diagrams, exercises)

T-B3.x: SME review

T-B4.x: Lint + finalize

Phase C — Book Assembly

T-C1: Ensure chapter ordering & numbering

T-C2: Add book-wide glossary

T-C3: Add book-wide bibliography

T-C4: Add front matter (title page, preface, contributors)

Phase D — Deployment

T-D1: Final GitHub Pages deployment

T-D2: QA sweep (broken links, formatting checks)

7 — Deliverables

Fully written textbook in Docusaurus

Chapters consistent, standardized, accurate

Deployed GitHub Pages site

Spec-Kit driven structure ready for extension

Ready for future RAG ingestion (but not built now)

8 — Success Criteria

All chapters exist and pass lint rules.

Book builds cleanly.

Book deployed to GitHub Pages.

Content meets spec standards:

Clear structure

Examples & exercises included

Diagrams present

Citations correct

Internal consistency across chapters.

Fully spec-driven workflow (Constitution → Spec → Plan → Tasks → Implementation → PR)

We'll do RAG once everything is done, for now, only focus on book creation