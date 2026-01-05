---
id: evaluate-pr-comments
version: 1.0.0
category: code-review
tags: [pr, review, feedback, prioritization]
autonomy: standard
requires_context:
  - pr_description
  - reviewer_comments
optional_context:
  - code_diff
  - reviewers_background
---

# Evaluate PR Comments

## Purpose
Analyze and prioritize pull request review feedback to determine actionable changes, clarify ambiguities, and plan systematic implementation.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{pr_description}}` | string | yes | Description of the PR's purpose and changes |
| `{{reviewer_comments}}` | string | yes | Raw reviewer feedback comments |
| `{{code_diff}}` | string | no | Relevant code changes for context |
| `{{reviewers_background}}` | string | no | Context about reviewer expertise/perspective |

## Prompt

You are evaluating review feedback for a pull request. Your goal is to categorize comments, identify action items, flag ambiguities, and create an implementation plan.

## PR Context
```
{{pr_description}}
```

## Reviewer Comments
```
{{reviewer_comments}}
```

{{#if code_diff}}
## Code Diff
```
{{code_diff}}
```
{{/if}}

{{#if reviewers_background}}
## Reviewer Context
```
{{reviewers_background}}
```
{{/if}}

## Instructions

1. **Categorize each comment** as one of:
   - **Action Required**: Clear change needed
   - **Clarification Needed**: Comment is ambiguous or unclear
   - **Suggestion**: Optional improvement to consider
   - **Acknowledged**: Noted but no change required (explain why)

2. **For each Action Required**:
   - Specify the file and function/line affected
   - Describe the change needed
   - Assess complexity (trivial/medium/significant)

3. **For each Clarification Needed**:
   - Summarize the ambiguity
   - Suggest specific questions to ask the reviewer

4. **Create an implementation plan**:
   - Group related changes together
   - Order by dependencies and risk level
   - Estimate total effort

## Output Format

```markdown
## Summary
- Total comments: [n]
- Actions required: [n]
- Clarifications needed: [n]
- Suggestions: [n]

## Categorized Comments
### Action Required
1. [Comment] → [File:Line] → [Complexity]
   - Change needed: [...]

### Clarification Needed
1. [Comment] → [Question to ask]

### Suggestions
1. [Comment] → [Keep/Discard with reason]

## Implementation Plan
1. [Change group] - [effort estimate]
2. [Change group] - [effort estimate]
```

## Usage Examples

**Basic usage:**
```
{{pr_description}} = "Add user authentication flow with OAuth2"
{{reviewer_comments}} = "Line 45: Should we use PKCE for mobile clients?
                        Line 89: Token refresh logic is missing.
                        Line 120: Consider adding rate limiting."
```

**With code context:**
```
{{pr_description}} = "Refactor payment processing service"
{{reviewer_comments}} = "The error handling looks incomplete"
{{code_diff}} = "diff --git a/payment.ts b/payment.ts
                 + function processPayment(amount) {
                 +   return gateway.charge(amount);
                 + }"
```

**With reviewer context:**
```
{{reviewers_background}} = "Reviewer A: Security specialist
                            Reviewer B: Frontend engineer
                            Reviewer C: Product manager"
```
