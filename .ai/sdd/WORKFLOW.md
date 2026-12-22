# SDD Workflow Guide

> Purpose: Help humans and AI agents follow the SDD flow without adding extra process ceremony.
> Last Updated: 2026-12-22

## Simple Flow

```text
IDEA → PLAN → PRD → SPEC → TASKS → EXEC → REVIEW
```

## Step-by-Step

### 1. IDEA (`/sdd-kit:idea`)

Explore a raw idea; compare directions. Output: `.ai/sdd/ideas/NNN-name.md`.

### 2. PLAN (`/sdd-kit:plan`)

Optional for small work; recommended for medium projects. Output: `.ai/sdd/PLAN.md`.

### 3. PRD (`/sdd-kit:prd`)

Define WHAT and WHY. Output: `.ai/sdd/specs/NNN-feature-name/requirements.md`. Gate: `requirements:approved`.

### 4. SPEC (`/sdd-kit:spec`)

Define HOW. Output: `design.md`. Gate: `design:approved`.

### 5. TASKS (`/sdd-kit:tasks`)

Break design into tasks with readiness check. Output: `tasks.md`. Gate: `tasks:approved`.

### 6. EXEC (`/sdd-kit:exec`)

Implement one approved task at a time with fresh verification evidence. Status: `implementation:in-progress` → `implementation:done`.

### 7. REVIEW (`/sdd-kit:review`)

Verify implementation against requirements, design, tasks. Output: `review.md`. Status: `review:done`.

## Steering Context

Reusable project context lives in `.ai/steering/` (`product.md`, `tech-stack.md`, `conventions.md`, `principles.md`).

## Gates and Status

`.status` is the source of truth. Valid values: `idea:exploring`, `idea:captured`, `plan:draft`, `plan:approved`, `requirements:draft`, `requirements:approved`, `design:draft`, `design:approved`, `tasks:draft`, `tasks:approved`, `implementation:in-progress`, `implementation:done`, `review:done`.

Drafts may be saved but do not unlock the next gate. Human approval is required to promote any draft.

## Feature IDs

`.ai/sdd/specs/NNN-feature-slug/`, where `NNN = max(existing numeric prefixes) + 1`, zero-padded to at least 3 digits. Filesystem is the source of truth, not this index.
