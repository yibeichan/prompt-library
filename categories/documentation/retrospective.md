---
id: retrospective
version: 1.0.0
category: documentation
tags: [retrospective, postmortem, lessons-learned, pr]
autonomy: standard
requires_context:
  - work_summary
optional_context:
  - challenges
  - outcomes
  - team_feedback
---

# Retrospective

## Purpose
Create a retrospective document summarizing lessons learned, challenges faced, and insights gained from a completed pull request or project.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{work_summary}}` | string | yes | Summary of the work completed |
| `{{challenges}}` | list | no | Specific challenges encountered |
| `{{outcomes}}` | list | no | Results and metrics |
| `{{team_feedback}}` | string | no | Feedback from team members |

## Prompt

You are writing a retrospective document. The goal is to capture learnings that will help future work go more smoothly.

## Work Summary
```
{{work_summary}}
```

{{#if challenges}}
## Challenges
```
{{challenges}}
```
{{/if}}

{{#if outcomes}}
## Outcomes
```
{{outcomes}}
```
{{/if}}

{{#if team_feedback}}
## Team Feedback
```
{{team_feedback}}
```
{{/if}}

## Structure

### 1. Overview
- What was the work?
- What was the goal?
- What was the timeline?

### 2. What Went Well
- Things that worked smoothly
- Good decisions made
- Effective processes used

### 3. What Could Be Improved
- Challenges and pain points
- Unexpected complications
- Process bottlenecks

### 4. Lessons Learned
- Technical insights
- Process improvements
- Knowledge gaps identified

### 5. Action Items
- What to change next time
- Process improvements to adopt
- Documentation or tooling needs

### 6. Resources
- Links to PR(s)
- Related documentation
- Useful references

## Output Format

```markdown
# Retrospective: [Title]

## Overview
[Brief summary of the work]

## What Went Well
- [Success 1]
- [Success 2]
- [Success 3]

## What Could Be Improved
### [Challenge Area]
- **Issue**: [description]
- **Impact**: [how it affected the work]
- **Suggestion**: [how to address next time]

## Lessons Learned
### Technical
- [Insight about the codebase/tools]
- [Discovery about architecture/design]

### Process
- [Insight about workflow/team collaboration]
- [Discovery about estimation/planning]

## Action Items
- [ ] [Action item] - [owner] - [priority]
- [ ] [Action item] - [owner] - [priority]

## References
- PR: #[number]
- Related: [link]
```

## Usage Examples

**PR retrospective:**
```
{{work_summary}} = "Implemented user authentication with OAuth2.
                   Added login/logout flows, token management,
                   and user session handling. Took 3 days
                   (estimated 2 days)."

{{challenges}} = "Token refresh logic was more complex than expected
                  OAuth provider documentation was outdated
                  Had to revise approach mid-implementation"

{{outcomes}} = "Users can now sign in with Google and GitHub
                Session persistence working correctly
                95% reduction in password-related support tickets"
```

**Project retrospective:**
```
{{work_summary}} = "Migrated legacy API to microservices architecture.
                   Involved 6 services, 2-month timeline,
                   3 engineers."

{{team_feedback}} = "Initial design phase was very helpful
                    Testing strategy could have been defined earlier
                    Good communication between teams"
```
