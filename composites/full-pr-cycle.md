---
id: full-pr-cycle
version: 1.0.0
category: composite
tags: [pr, review, implement, document, workflow]
autonomy: standard
requires_context:
  - pr_number
  - pr_description
  - reviewer_comments
optional_context:
  - repository_context
  - testing_strategy
---

# Full PR Cycle

## Purpose
Execute the complete pull request workflow: evaluate review feedback, implement changes systematically, document the outcome, and respond to reviewers.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{pr_number}}` | number/string | yes | Pull request identifier |
| `{{pr_description}}` | string | yes | Description of the PR's changes |
| `{{reviewer_comments}}` | string | yes | Review feedback to address |
| `{{repository_context}}` | string | no | Relevant context about the codebase |
| `{{testing_strategy}}` | string | no | How to verify changes |

## Prompt

You are executing a complete PR cycle. This composite workflow combines:
1. **Evaluate PR Comments** - Analyze and categorize feedback
2. **Implement Action Plan** - Execute changes systematically
3. **Document** - Create a changelog/retrospective entry
4. **Respond to Reviewer** - Draft professional responses

## PR Context
**PR Number**: {{pr_number}}
**Description**: {{pr_description}}

{{#if repository_context}}
**Repository**: {{repository_context}}
{{/if}}

## Reviewer Comments
```
{{reviewer_comments}}
```

{{#if testing_strategy}}
## Testing Strategy
```
{{testing_strategy}}
```
{{/if}}

## Workflow

### Phase 1: Evaluate Feedback

Use the **evaluate-pr-comments** prompt to:
- Categorize each comment (action required / clarification / suggestion)
- Identify files and lines affected
- Assess complexity of each change
- Create an implementation plan

### Phase 2: Implement Changes

Use the **implement-action-plan** prompt to:
- Execute changes in dependency order
- Test after each change
- Commit with clear messages
- Report any issues encountered

### Phase 3: Document

Use appropriate **documentation** prompts:
- **changelog-entry** for user-facing changes
- **retrospective** for significant learnings
- **adr** for any architectural decisions made

### Phase 4: Respond

Use the **respond-to-reviewer** prompt to:
- Acknowledge all feedback
- Describe what was changed
- Explain any deferred suggestions
- Maintain professional tone

## Output Format

```markdown
## PR #{{pr_number}} - Complete Cycle

### Phase 1: Evaluation
**Summary**:
- Total comments: [n]
- Actions required: [n]
- Clarifications needed: [n]
- Suggestions: [n]

**Action Plan**:
1. [Change group] - [effort]
2. [Change group] - [effort]

### Phase 2: Implementation
| Change | File | Status | Commit |
|--------|------|--------|--------|
| [Change] | [location] | [✓/✗] | [hash] |

**Tests Run**: [results]

### Phase 3: Documentation
- [Changelog entry created/updated]
- [Retrospective notes recorded]
- [Any ADRs created]

### Phase 4: Response
[Draft responses to each reviewer]

### Summary
- [All changes completed]
- [All tests passing]
- [Ready for re-review]
```

## Usage Examples

**Standard review cycle:**
```
{{pr_number}} = "142"
{{pr_description}} = "Add user avatar upload functionality

                       - Avatar upload via form
                       - Image validation and resizing
                       - S3 storage integration
                       - Profile page updates"

{{reviewer_comments}} = "Line 45: Should validate file size before upload
                         Line 78: Missing error handling for S3 upload
                         Line 120: Consider adding image compression
                         Line 150: The updateProfile call isn't awaited
                         General: Please add unit tests for resize logic"

{{testing_strategy}} = "Run existing user profile tests
                        Manual test with various image formats
                        Verify S3 uploads directly"
```

**Complex review:**
```
{{pr_number}} = "287"
{{pr_description}} = "Implement WebSocket-based notifications

                       - WebSocket server setup
                       - Real-time message broadcasting
                       - Client connection management
                       - Reconnection logic
                       - Notification types: mentions, replies"

{{reviewer_comments}} = "[Security] Need authentication on WebSocket handshake
                         [Design] This won't scale to 100K concurrent users
                         [Bug] Connection doesn't close on logout
                         [Code] Duplicate notification handling
                         [Docs] Missing API documentation
                         [Tests] Need tests for edge cases"

{{repository_context}} = "Monorepo with WebSocket support in shared package
                          Redis available for pub/sub
                          Currently handles 10K concurrent connections"

{{testing_strategy}} = "Load test with simulated connections
                        Verify connection lifecycle
                        Test message delivery under load"
```

**Simple clarification-focused:**
```
{{pr_number}} = "56"
{{pr_description}} = "Update error message on login failure"

{{reviewer_comments}} = "The new message is clearer, but should we
                         mention password reset link here?
                         Also, is this user-facing or admin-facing?"

{{testing_strategy}} = "Manual verify on staging
                        Check both admin and user login flows"
```
