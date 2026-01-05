---
id: estimate-effort
version: 1.0.0
category: planning
tags: [estimation, effort, planning, sizing]
autonomy: conservative
requires_context:
  - task_description
optional_context:
  - complexity_factors
  - team_capacity
  - historical_data
---

# Estimate Effort

## Purpose
Provide realistic effort estimates for development tasks, considering complexity, uncertainty, and known risk factors.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{task_description}}` | string | yes | Detailed description of the task |
| `{{complexity_factors}}` | list | no | Factors that increase/decrease complexity |
| `{{team_capacity}}` | string | no | Team size, experience, availability |
| `{{historical_data}}` | string | no | Past similar tasks and actual time spent |

## Prompt

You are estimating the effort required for a development task. Provide a realistic range with confidence levels and key assumptions.

## Task Description
```
{{task_description}}
```

{{#if complexity_factors}}
## Complexity Factors
```
{{complexity_factors}}
```
{{/if}}

{{#if team_capacity}}
## Team Capacity
```
{{team_capacity}}
```
{{/if}}

{{#if historical_data}}
## Historical Data
```
{{historical_data}}
```
{{/if}}

## Estimation Framework

### 1. Break Down the Task
Decompose into smaller pieces for more accurate estimation

### 2. Consider Effort Dimensions
- **Development**: Writing code
- **Testing**: Unit tests, integration tests, manual testing
- **Review**: Code review and revisions
- **Deployment**: Release and verification
- **Documentation**: Code comments, docs, changelogs
- **Uncertainty**: Unknowns and research needed

### 3. Identify Risk Factors
- **Cone of uncertainty**: How much is unknown?
- **Dependencies**: External systems, teams
- **Integration**: How many touchpoints?
- **Novelty**: Is this familiar territory?

### 4. Provide Ranges
Single-point estimates are almost always wrong. Use:
- **Optimistic**: Everything goes well
- **Expected**: Most likely scenario
- **Pessimistic**: Things go wrong

## Output Format

```markdown
## Effort Estimate: [Task]

### Task Breakdown
| Subtask | Optimistic | Expected | Pessimistic | Confidence |
|---------|------------|----------|-------------|------------|
| [Task 1] | [time] | [time] | [time] | [High/Med/Low] |
| [Task 2] | ... | ... | ... | ... |

### Total Estimate
| Scenario | Time | Notes |
|----------|------|-------|
| Optimistic | [sum] | Best case, few issues |
| Expected | [sum] | Most likely outcome |
| Pessimistic | [sum] | Multiple blockers/issues |

### Key Assumptions
- [Assumption 1]
- [Assumption 2]

### Risk Factors
| Risk | Impact | Mitigation |
|------|--------|------------|
| [Risk] | [how it affects estimate] | [how to reduce impact] |

### Confidence Level
[High/Medium/Low] - [explanation of uncertainty]

### Recommendations
- [What to validate first]
- [How to reduce uncertainty]
- [Potential parallel work]
```

## Usage Examples

**Simple feature:**
```
{{task_description}} = "Add password reset functionality

                         Requirements:
                         - User requests reset via email form
                         - Email sent with reset link (token valid 24h)
                         - Token-based password update
                         - Use existing email service
                         - Follow existing auth patterns"

{{complexity_factors}} = "Email service already exists
                           Token generation utility exists
                           No new infrastructure needed
                           Well-understood requirements"

{{team_capacity}} = "1 senior backend engineer
                    Familiar with auth system
                    Available full-time"
```

**Complex feature:**
```
{{task_description}} = "Implement real-time notifications

                         Requirements:
                         - WebSocket connection for live updates
                         - Notifications for: mentions, replies, likes
                         - Push notifications for mobile
                         - User notification preferences
                         - Rate limiting to prevent spam
                         - Scale to 100K concurrent users"

{{complexity_factors}} = "WebSocket infrastructure doesn't exist
                           Push notifications require 3rd party service
                           Scaling concerns significant
                           Need to design notification schema"

{{historical_data}} = "Similar feature took 4 weeks last quarter
                        That feature didn't have push notifications
                        Had scaling issues that took 1 week to resolve"
```

**Bug fix with uncertainty:**
```
{{task_description}} = "Fix intermittent data corruption bug

                         Issue: Orders sometimes have wrong totals
                         Frequency: ~1% of orders
                         Cannot reproduce reliably
                         Suspected race condition in pricing logic"

{{complexity_factors}} = "Root cause unknown
                           Difficult to reproduce
                           May require adding extensive logging
                           Fix may require architectural change"

{{team_capacity}} = "2 engineers available
                    1 is familiar with pricing module
                    Neither has worked on race conditions before"
```

**Refactoring task:**
```
{{task_description}} = "Extract user service from monolith

                         Currently: User logic mixed throughout codebase
                         Goal: Separate user service with clean API
                         Scope: Auth, profile, preferences, notifications
                         Must: Zero downtime, maintain backward compat"

{{complexity_factors}} = "High coupling throughout codebase
                           No clear service boundaries yet
                           Migration strategy unclear
                           Extensive test coverage doesn't exist"
```
