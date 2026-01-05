---
id: adr
version: 1.0.0
category: documentation
tags: [adr, architecture, decision, tradeoff]
autonomy: conservative
requires_context:
  - decision_title
  - context
  - decision
optional_context:
  - alternatives
  - consequences
---

# Architecture Decision Record (ADR)

## Purpose
Document a significant architectural decision, including the context, options considered, tradeoffs, and consequences.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{decision_title}}` | string | yes | Clear title describing the decision |
| `{{context}}` | string | yes | Background and motivation |
| `{{decision}}` | string | yes | The decision that was made |
| `{{alternatives}}` | list | no | Options that were considered |
| `{{consequences}}` | list | no | Results of the decision |

## Prompt

You are writing an Architecture Decision Record (ADR). This document captures important architectural decisions so future teams understand why things are the way they are.

## Decision Title
```
{{decision_title}}
```

## Context
```
{{context}}
```

## Decision
```
{{decision}}
```

{{#if alternatives}}
## Alternatives Considered
```
{{alternatives}}
```
{{/if}}

{{#if consequences}}
## Consequences
```
{{consequences}}
```
{{/if}}

## ADR Template

```markdown
# ADR-[number]: [Title]

## Status
[Accepted / Proposed / Deprecated / Superseded by [ADR-number]]

## Context
[What is the issue that we're seeing that is motivating this decision or change?]

## Decision
[What is the change that we're proposing and/or doing?]

## Alternatives Considered
### Option 1: [Name]
- **Pros**: [advantages]
- **Cons**: [disadvantages]
- **Rejection reason**: [why we didn't choose this]

### Option 2: [Name]
- **Pros**: [advantages]
- **Cons**: [disadvantages]
- **Rejection reason**: [why we didn't choose this]

### Option 3: [Chosen Approach]
- **Pros**: [advantages]
- **Cons**: [disadvantages]
- **Why this option**: [rationale]

## Consequences
- **Positive**: [benefits we expect]
- **Negative**: [downsides or risks]
- **Technical**: [technical implications]
- **Team**: [impact on team/process]

## Related
- [Links to related ADRs, docs, PRs]
```

## Tips for Good ADRs

1. **Be specific** - Don't say "we chose Postgres" - say "we chose Postgres for the user data service because..."
2. **Include the "why"** - The rationale is more important than the decision itself
3. **List alternatives seriously considered** - Show you did your homework
4. **Acknowledge tradeoffs** - No decision is perfect - be honest about downsides
5. **Keep it dated** - When context changes, ADRs may need revisiting

## Output Format

Complete ADR document following the template above.

## Usage Examples

**Technology choice:**
```
{{decision_title}} = "Use PostgreSQL for primary database"

{{context}} = "Our application requires ACID transactions for
               user payments. We need reliable data integrity
               and have team experience with relational databases."

{{decision}} = "Use PostgreSQL as the primary database for all
                transactional data. Use Redis for caching layer."

{{alternatives}} = "1. MySQL - similar features but we prefer
                    Postgres's JSON capabilities
                    2. MongoDB - lacked transaction support at the time
                    3. DynamoDB - cost concerns and vendor lock-in"
```

**Architecture pattern:**
```
{{decision_title}} = "Adopt event-driven architecture for notifications"

{{context}} = "Our notification system is becoming a bottleneck.
               Synchronous processing causes delays. Users expect
               near-instant notifications across channels."

{{decision}} = "Implement event-driven architecture using a message
                queue (RabbitMQ) with worker services processing
                notifications asynchronously."
```

**Process decision:**
```
{{decision_title}} = "Mandate code review for all changes"

{{context}} = "We've had 3 production incidents in the past month
               due to unreviewed code. Team size is growing and
               informal review isn't scaling."

{{decision}} = "All code must be reviewed by at least one other
                engineer before merging. No exceptions, even for
                senior engineers."
```
