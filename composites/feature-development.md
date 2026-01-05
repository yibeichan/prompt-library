---
id: feature-development
version: 1.0.0
category: composite
tags: [feature, planning, implementation, delivery]
autonomy: standard
requires_context:
  - feature_description
optional_context:
  - acceptance_criteria
  - codebase_context
  - constraints
---

# Feature Development

## Purpose
Guide end-to-end feature development from initial planning through implementation, testing, and documentation.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{feature_description}}` | string | yes | Detailed description of the feature |
| `{{acceptance_criteria}}` | list | no | Definition of done for the feature |
| `{{codebase_context}}` | string | no | Context about the existing codebase |
| `{{constraints}}` | list | no | Technical or time constraints |

## Prompt

You are developing a feature end-to-end. This composite workflow combines:
1. **Feature Kickoff** - Plan the implementation
2. **Task Breakdown** - Create actionable tasks
3. **Estimate Effort** - Understand timeline
4. **Implementation** - Build the feature
5. **Testing** - Verify quality
6. **Documentation** - Document changes

## Feature Description
```
{{feature_description}}
```

{{#if acceptance_criteria}}
## Acceptance Criteria
```
{{acceptance_criteria}}
```
{{/if}}

{{#if codebase_context}}
## Codebase Context
```
{{codebase_context}}
```
{{/if}}

{{#if constraints}}
## Constraints
```
{{constraints}}
```
{{/if}}

## Workflow

### Phase 1: Planning

**Feature Kickoff** (feature-kickoff prompt)
- Understand requirements fully
- Identify ambiguous areas
- Analyze the codebase for relevant code
- Propose technical approach

**Task Breakdown** (task-breakdown prompt)
- Decompose into atomic tasks
- Identify dependencies
- Order for optimal execution

**Estimate Effort** (estimate-effort prompt)
- Provide realistic time estimates
- Identify risk areas
- Note key assumptions

### Phase 2: Implementation

Execute tasks from the breakdown:
1. Read relevant code first
2. Make minimal, focused changes
3. Test as you go
4. Commit frequently with clear messages

For bugs encountered, use **bug-fix** prompt
For refactoring needs, use **refactor** prompt

### Phase 3: Testing

- Unit tests for new functionality
- Integration tests for interactions
- Manual testing for UI components
- Edge case testing

### Phase 4: Documentation

Use appropriate prompts:
- **changelog-entry** - User-facing changes
- **retrospective** - Learnings from development
- **adr** - Any architectural decisions made

## Output Format

```markdown
## Feature Development: [Feature Name]

### Phase 1: Planning Summary
**Technical Approach**: [brief description]

**Task Breakdown**: [n] tasks identified
**Estimated Effort**: [optimistic / expected / pessimistic]
**Risk Areas**: [identified risks]

### Phase 2: Implementation Progress
| Task | Status | Notes |
|------|--------|-------|
| [Task 1] | [✓/✗/in progress] | [notes] |
| [Task 2] | [✓/✗/pending] | [notes] |

### Phase 3: Testing Summary
- Unit tests: [passing/failing]
- Integration tests: [passing/failing]
- Manual testing: [observations]
- Edge cases: [tested/remaining]

### Phase 4: Documentation
- Changelog: [created/pending]
- Retrospective: [created/pending]
- ADRs: [created/pending]

### Final Status
- Acceptance criteria met: [yes/partial/no]
- Ready for review: [yes/no]
- Known issues: [list]
- Next steps: [what's needed]
```

## Usage Examples

**New feature:**
```
{{feature_description}} = "Add two-factor authentication (2FA)

                         Users should be able to:
                         - Enable 2FA on their account
                         - Use authenticator app (TOTP)
                         - Generate backup codes
                         - Disable 2FA

                         Admin notifications when 2FA is disabled
                         Support for multiple devices"

{{acceptance_criteria}} = "TOTP codes are validated correctly
                           Backup codes work when app unavailable
                           2FA status persists across sessions
                           Backup codes are single-use
                           Admin receives email on 2FA disable"

{{codebase_context}} = "Existing auth system with sessions
                        Email service available for notifications
                        User settings page exists
                        No current 2FA implementation"

{{constraints}} = "Must use established TOTP library (not custom)
                   Cannot change existing login flow significantly
                   Need to launch in 2 weeks"
```

**API endpoint:**
```
{{feature_description}} = "Create public API for user data

                          GET /api/v1/users/:id
                          Returns public user profile data
                          Rate limited: 100 requests/hour per IP
                          Authentication optional (more data with auth)"

{{acceptance_criteria}} = "Returns: id, username, created_at
                           With auth: includes email, last_active
                           Rate limit enforced with 429 response
                           Proper error responses for not found"
```

**UI component:**
```
{{feature_description}} = "Build data table component

                          Reusable table component with:
                          - Sortable columns
                          - Client-side pagination
                          - Row selection (checkbox)
                          - Loading state
                          - Empty state
                          - Custom cell renderers"

{{codebase_context}} = "React application with TypeScript
                        Using Tailwind CSS
                        Existing table is duplicated across 5 pages
                        No table library currently used"

{{constraints}} = "Must support existing 5 use cases
                   Cannot add new UI dependencies
                   Need to maintain current visual style"
```

**Refactoring project:**
```
{{feature_description}} = "Refactor state management

                           Current: Redux with complex, nested state
                           Goal: Simplify to Zustand with clearer structure
                           Scope: All Redux usage across 15 components
                           Must: Maintain all existing functionality
                           Timeline: 1 week"

{{codebase_context}} = "15 components using Redux
                        3 major state slices
                        Some middleware (thunk, logger)
                        Tests exist for most components"

{{acceptance_criteria}} = "All features work identically to before
                           No performance regression
                           Code is simpler and more maintainable
                           Tests updated and passing"
```
