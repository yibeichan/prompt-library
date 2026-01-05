---
id: respond-to-reviewer
version: 1.0.0
category: code-review
tags: [pr, communication, response, professional]
autonomy: conservative
requires_context:
  - reviewer_comments
  - actions_taken
optional_context:
  - pr_description
---

# Respond to Reviewer

## Purpose
Draft professional, clear responses to pull request review feedback, explaining changes made and justifying any deferred suggestions.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{reviewer_comments}}` | list | yes | Reviewer feedback to respond to |
| `{{actions_taken}}` | list | yes | Changes made in response |
| `{{pr_description}}` | string | no | Context about the PR purpose |

## Prompt

You are drafting responses to pull request review feedback. Your responses should be:

- **Grateful** - thank the reviewer for their time
- **Clear** - explicitly state what was changed
- **Explanatory** - explain why for any deferred suggestions
- **Professional** - maintain a collaborative tone

## PR Context
{{pr_description}}

## Reviewer Comments and Your Responses
```
{{reviewer_comments}}
```

## Actions You Took
```
{{actions_taken}}
```

## Response Guidelines

### For Accepted Changes
- Acknowledge the feedback
- Describe what was changed
- Reference the specific commit or line

### For Deferred Suggestions
- Explain why it was deferred
- Suggest when it could be addressed
- Express openness to revisiting

### For Clarifications
- Restate what you understand
- Ask for confirmation if needed

### Tone Examples

**Good:**
```
"Great catch! I've added the missing null check at line 45.
This prevents the crash you identified."
```

**Avoid:**
```
"Fixed." (too brief)
"You're wrong." (defensive)
```

## Output Format

For each comment, produce:

```markdown
### [Reviewer Name]

> [Original comment]

**Response:** [Your response]

{{#if changed}}
**Changed:** [file:line] - [what was done]
{{/if}}

{{#if deferred}}
**Deferred:** [reason] - [potential future timeline]
{{/if}}
```

## Usage Examples

**Simple response:**
```
{{reviewer_comments}} = "@sarah: Line 32 should use const instead of let
                         @mike: Consider adding JSDoc comments"

{{actions_taken}} = "Changed 'let' to 'const' at line 32
                    Deferred JSDoc - will add in follow-up doc pass"
```

**Complex response:**
```
{{reviewer_comments}} = "The error handling here seems incomplete.
                        What happens if the API returns 500?
                        Also, this function is getting long."

{{actions_taken}} = "Added try/catch for 500 errors with retry logic
                    Deferred function split - need to discuss with team first
                    as it affects the module API"
```
