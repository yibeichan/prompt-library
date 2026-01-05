---
id: task-breakdown
version: 1.0.0
category: planning
tags: [planning, breakdown, decomposition, organization]
autonomy: standard
requires_context:
  - high_level_goal
optional_context:
  - constraints
  - existing_work
  - team_context
---

# Task Breakdown

## Purpose
Decompose a large, complex task into smaller, manageable, actionable subtasks that can be executed independently.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{high_level_goal}}` | string | yes | The overall objective to achieve |
| `{{constraints}}` | list | no | Limitations on approach or resources |
| `{{existing_work}}` | string | no | Related work already completed |
| `{{team_context}}` | string | no | Team structure and expertise |

## Prompt

You are breaking down a large task into smaller, executable pieces. The goal is to create a clear roadmap where each task can be completed and verified independently.

## High-Level Goal
```
{{high_level_goal}}
```

{{#if constraints}}
## Constraints
```
{{constraints}}
```
{{/if}}

{{#if existing_work}}
## Existing Work
```
{{existing_work}}
```
{{/if}}

{{#if team_context}}
## Team Context
```
{{team_context}}
```
{{/if}}

## Breakdown Principles

1. **Independent tasks** - Each task should be completable on its own
2. **Clear deliverables** - Each task has a defined "done" state
3. **Dependencies identified** - Clearly note what must come first
4. **Testable outcomes** - Each task can be verified
5. **Reasonable scope** - Tasks should be completable in one sitting

## Breakdown Process

### 1. Understand the Goal
- What does success look like?
- What are the key components?
- What are the unknowns?

### 2. Identify Major Components
Break the goal into 3-7 major areas:
- Setup/infrastructure
- Core functionality
- Edge cases
- Testing
- Documentation

### 3. Decompose Each Component
For each major component, break into atomic tasks

### 4. Identify Dependencies
- What must happen first?
- What can happen in parallel?
- What depends on other tasks?

### 5. Order for Execution
- Logical flow
- Risk reduction (do uncertain things early)
- Feedback value (deliver user value early)

## Output Format

```markdown
## Task Breakdown: [Goal]

### Overview
[Summary of the approach]

### Phase 1: [Phase Name]
| Task | Description | Dependencies | Acceptance Criteria |
|------|-------------|--------------|---------------------|
| 1.1 | [Task] | [deps] | [done criteria] |
| 1.2 | [Task] | [deps] | [done criteria] |

### Phase 2: [Phase Name]
...

### Critical Path
[The sequence of tasks that determines the minimum duration]

### Parallel Opportunities
[Tasks that can be done simultaneously]

### Risk Areas
[Uncertain or complex tasks that need attention]

### Definition of Done
- [ ] All tasks completed
- [ ] [Testing requirement]
- [ ] [Documentation requirement]
```

## Usage Examples

**Feature implementation:**
```
{{high_level_goal}} = "Implement user profile editing with avatar upload"

{{constraints}} = "Must use existing S3 bucket for storage
                   Avatar images: max 5MB, jpg/png only
                   No changes to authentication system"

{{existing_work}} = "User model exists
                     Profile viewing page exists
                     S3 upload utility already available"
```

**Refactoring project:**
```
{{high_level_goal}} = "Refactor the payment processing module
                       to be more testable and maintainable"

{{team_context}} = "2 backend engineers available
                    1 week timeline
                    Must maintain 100% backward compatibility"
```

**Infrastructure setup:**
```
{{high_level_goal}} = "Set up CI/CD pipeline for the monorepo

                       All services must:
                       - Run tests on every PR
                       - Deploy to staging on merge to main
                       - Deploy to production on manual approval
                       - Send notifications on failure"

{{existing_work}} = "GitHub Actions already configured for one service
                     Docker images built for each service
                     Kubernetes cluster for staging/production"
```

**Bug investigation:**
```
{{high_level_goal}} = "Investigate and fix memory leak in
                       background job processor

                       Process memory grows continuously
                       OOM after ~24 hours
                       Affects only production (not dev/staging)"
```
