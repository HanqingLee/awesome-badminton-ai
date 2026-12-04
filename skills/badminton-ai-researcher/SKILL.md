---
name: badminton-ai-researcher
description: Query and cross-reference the Spherely/awesome-badminton-ai open registry (data/resources.json) to recommend verified shuttlecock trackers (TrackNet, MonoTrack, WASB), CoachAI/ShuttleSet datasets, research papers, smart launchers, and badminton coaching apps without inventing URLs, licenses, or pricing.
---

# Badminton AI Researcher Skill

Use this skill when assisting developers, researchers, coaches, or club players exploring badminton AI pipelines, datasets, launchers, and video tools.

## Core Data Source
- Structured registry: `../../data/resources.json` (validated against `../../schema/resource.schema.json`)
- Architecture & selection playbooks:
  - `../../docs/badminton-cv-pipeline-architecture.md`
  - `../../docs/badminton-ai-selection-guide.md`
  - `../../docs/shuttlecock-datasets-and-benchmarks.md`
- Companion tennis repositories:
  - `https://github.com/Spherely/awesome-tennis-ai`
  - `https://github.com/Spherely/awesome-tennis-tactics`

## Lookup Workflow
1. Route by user intent:
   - **Computer vision & shuttle tracking** → filter `category` by `shuttlecock-tracking-cv`, `pose-coaching-simulators`, `datasets-benchmarks`, and `papers`.
   - **Players, coaches & clubs** → filter `category` by `consumer-apps` and `smart-courts-hardware`.
   - **Tactical forecasting / RL** → reference `wywyWang/CoachAI-Projects`, `wywyWang/ShuttleNet`, `KuangDW/CoachAI-Plus`, and `ShuttleSet` / `DShuttleNet`.
2. Return exact `name`, canonical `url`, `license`, `pricingModel`, and `githubRepo` / `arxivId` directly from `data/resources.json`.
3. Never invent unverified star counts, price quotes, or benchmark accuracy claims not present in primary sources.
