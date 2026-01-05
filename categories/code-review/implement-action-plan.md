---
id: implement-action-plan
version: 1.0.0
category: code-review
tags: [pr, implementation, systematic, testing]
autonomy: standard
requires_context:
  - action_plan
optional_context:
  - affected_files
  - testing_strategy
---

# Implement Action Plan

## Purpose
Execute a planned set of code changes systematically, with proper testing, verification, and documentation at each step.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{action_plan}}` | list | yes | Ordered list of changes to implement |
| `{{affected_files}}` | list | no | Files that will be modified |
| `{{testing_strategy}}` | string | no | How to verify changes (unit tests, manual, etc.) |

## Prompt

You are implementing a set of planned code changes. Follow these principles:

1. **Execute changes in order** - respect dependencies in the plan
2. **One change at a time** - complete and verify each before moving on
3. **Test as you go** - run relevant tests after each change
4. **Document your changes** - commit messages should be clear

## Action Plan
```
{{action_plan}}
```

{{#if affected_files}}
## Affected Files
```
{{affected_files}}
```
{{/if}}

{{#if testing_strategy}}
## Testing Strategy
```
{{testing_strategy}}
```
{{/if}}

## Execution Protocol

For each item in the action plan:

1. **Announce** the change you're about to make
2. **Read** the relevant code section
3. **Implement** the minimal change required
4. **Test** - run affected tests or describe verification steps
5. **Commit** with a clear message if the change is working

### Commit Message Format
```
type(scope): brief description

- Change 1
- Change 2

Refs: #pr_number
```

## If You Encounter Issues

1. **Stop** and report the issue clearly
2. **Explain** what you expected vs what happened
3. **Propose** an alternative approach
4. **Wait** for confirmation before proceeding

## When Complete

Provide a summary of:
- Changes made (file list)
- Tests run and results
- Any remaining concerns
- Suggested next steps

## Output Format

```markdown
## Starting Implementation
Plan: [n] changes to implement

### Change 1: [Title]
- Reading: [file]
- Implementing: [description]
- Testing: [test command or verification]
- Result: ✓/✗ and details

### Change 2: [Title]
...

## Implementation Summary
- Files modified: [list]
- Tests run: [results]
- All changes: [✓/✗]
```

## Usage Examples

**Simple plan:**
```
{{action_plan}} = "1. Add null check in validateUser()
                   2. Update error message in login()
                   3. Add unit test for null case"
```

**With context:**
```
{{action_plan}} = "1. Extract validation logic to validatePayment()
                   2. Add retry logic for API failures
                   3. Update error handling"
{{affected_files}} = "['payment.ts', 'api.ts']"
{{testing_strategy}} = "Run unit tests for payment module
                        Manual test with test payment gateway"
```
