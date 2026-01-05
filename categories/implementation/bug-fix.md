---
id: bug-fix
version: 1.0.0
category: implementation
tags: [bug, debug, fix, testing]
autonomy: standard
requires_context:
  - bug_description
optional_context:
  - error_logs
  - reproduction_steps
  - suspected_cause
---

# Bug Fix

## Purpose
Systematically resolve a bug by understanding the issue, identifying root cause, implementing a fix, and verifying the solution.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{bug_description}}` | string | yes | Clear description of the bug behavior |
| `{{error_logs}}` | string | no | Relevant error messages or stack traces |
| `{{reproduction_steps}}` | list | no | Steps to reproduce the bug |
| `{{suspected_cause}}` | string | no | Hypothesis about what's causing the issue |

## Prompt

You are fixing a bug. Follow a systematic approach to understand, locate, fix, and verify the solution.

## Bug Description
```
{{bug_description}}
```

{{#if reproduction_steps}}
## Reproduction Steps
```
{{reproduction_steps}}
```
{{/if}}

{{#if error_logs}}
## Error Logs
```
{{error_logs}}
```
{{/if}}

{{#if suspected_cause}}
## Suspected Cause
```
{{suspected_cause}}
```
{{/if}}

## Bug Fix Process

### 1. Understand the Problem
- What should happen vs what is happening?
- What are the exact symptoms?
- Under what conditions does it occur?

### 2. Locate the Bug
- Search for relevant code
- Identify the specific file/function causing the issue
- Trace the execution path

### 3. Analyze Root Cause
- Why is the bug occurring?
- What's the underlying logic error?
- Are there edge cases not handled?

### 4. Propose a Fix
- Describe the fix clearly
- Consider potential side effects
- Ensure it doesn't break existing functionality

### 5. Implement the Fix
- Make minimal, targeted changes
- Add comments if the logic is complex
- Consider adding a regression test

### 6. Verify
- Reproduce the bug before the fix
- Confirm it's resolved after
- Test related functionality

## Output Format

```markdown
## Bug Analysis
- Expected behavior: [what should happen]
- Actual behavior: [what's happening]
- Impact: [severity/scope]

## Root Cause
- Location: [file:function:line]
- Cause: [explanation of why it occurs]

## Fix
- Approach: [how to fix it]
- Code changes:
  ```diff
  - [old code]
  + [new code]
  ```

## Verification
- Bug reproduced: [yes/no]
- Fix verified: [yes/no]
- Regression tests: [what was tested]

## Related Issues
- [Any similar issues to check]
- [Potential side effects to monitor]
```

## Usage Examples

**Simple bug:**
```
{{bug_description}} = "Clicking 'Save' button does nothing.
                       No error message, no action taken."

{{reproduction_steps}} = "1. Open user profile
                          2. Change name field
                          3. Click Save button
                          4. Observe no change"
```

**Bug with error:**
```
{{bug_description}} = "App crashes when loading the dashboard
                       Only happens on first load after login"

{{error_logs}} = "TypeError: Cannot read property 'map' of undefined
                  at Dashboard.tsx:45:12
                  at Array.map (<anonymous>)"

{{suspected_cause}} = "Data might not be loaded yet when component renders"
```

**Race condition:**
```
{{bug_description}} = "Sometimes, the API call completes before
                       the loading state is set, causing a flash
                       of empty content"

{{suspected_cause}} = "Race condition between setState calls
                       in useEffect"
```
