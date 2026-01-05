---
id: refactor
version: 1.0.0
category: implementation
tags: [refactor, cleanup, code-quality, safety]
autonomy: standard
requires_context:
  - refactor_goal
  - target_code
optional_context:
  - constraints
  - testing_strategy
---

# Refactor

## Purpose
Safely improve code structure, readability, or maintainability without changing external behavior, with proper testing at each step.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{refactor_goal}}` | string | yes | What aspect of the code to improve |
| `{{target_code}}` | string | yes | The code to be refactored |
| `{{constraints}}` | list | no | Limitations on the refactoring approach |
| `{{testing_strategy}}` | string | no | How to verify behavior is unchanged |

## Prompt

You are refactoring code. Your goal is to improve code quality while preserving exact behavior. Safety is paramount - every change must be tested.

## Refactor Goal
```
{{refactor_goal}}
```

{{#if constraints}}
## Constraints
```
{{constraints}}
```
{{/if}}

## Target Code
```
{{target_code}}
```

{{#if testing_strategy}}
## Testing Strategy
```
{{testing_strategy}}
```
{{/if}}

## Refactoring Principles

1. **Preserve behavior** - input → output must remain identical
2. **Make small changes** - one improvement at a time
3. **Test continuously** - verify after each change
4. **Document intent** - explain why, not what
5. **Leave it better** - code should be clearer than before

## Common Refactor Types

- **Extract function/method** - Pull out repeated logic
- **Rename** - Make names more descriptive
- **Reduce complexity** - Break down large functions
- **Eliminate duplication** - DRY principle
- **Improve readability** - Better structure/comments
- **Add types** - Improve type safety

## Process

### 1. Analyze Current Code
- What does this code do?
- What makes it difficult to understand/maintain?
- What are the improvement opportunities?

### 2. Plan the Refactoring
- List specific improvements
- Order them by risk/dependencies
- Identify test coverage needed

### 3. Execute Changes
For each improvement:
1. Describe the change
2. Show the code diff
3. Explain how behavior is preserved
4. Specify tests to run

### 4. Verification
- Run existing tests
- Test edge cases
- Compare output before/after

## Output Format

```markdown
## Analysis
- Current behavior: [what the code does]
- Issues identified: [list of problems]
- Refactoring plan: [ordered improvements]

## Changes

### Change 1: [Title]
- Goal: [what this improves]
- Diff:
  ```diff
  - [before]
  + [after]
  ```
- Tests: [what was run, results]

### Change 2: [Title]
...

## Summary
- Changes made: [count]
- Tests passed: [yes/no]
- Behavior preserved: [confirmed]

## Remaining Improvements
- [Optional future improvements noted]
```

## Usage Examples

**Extract function:**
```
{{refactor_goal}} = "Extract the validation logic into a reusable
                     function to reduce duplication"

{{target_code}} = "function processUser(user) {
                     if (!user.name || user.name.length < 2) return false;
                     if (!user.email || !user.email.includes('@')) return false;
                     // ... more processing
                   }
                   function processAdmin(admin) {
                     if (!admin.name || admin.name.length < 2) return false;
                     if (!admin.email || !admin.email.includes('@')) return false;
                     // ... more processing
                   }"
```

**Reduce complexity:**
```
{{refactor_goal}} = "Break down this 200-line function into smaller,
                     focused functions for better readability"

{{target_code}} = "function processOrder(order) {
                     // 200 lines of nested logic
                   }"
```

**Improve naming:**
```
{{refactor_goal}} = "Rename variables to be more descriptive and
                     match the domain language"

{{target_code}} = "const d = getData();
                   const x = d.map(x => x.v);
                   const y = x.filter(z => z > 0);"
```

**Add types:**
```
{{refactor_goal}} = "Add TypeScript types to improve type safety
                     and enable better IDE support"

{{constraints}} = "Cannot change the external API"
```
