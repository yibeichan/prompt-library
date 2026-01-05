---
id: feature-kickoff
version: 1.0.0
category: implementation
tags: [feature, planning, design, development]
autonomy: standard
requires_context:
  - feature_description
  - codebase_context
optional_context:
  - acceptance_criteria
  - technical_constraints
  - similar_features
---

# Feature Kickoff

## Purpose
Initiate development of a new feature by understanding requirements, analyzing the codebase, creating an implementation plan, and identifying potential risks.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{feature_description}}` | string | yes | Detailed description of the feature to build |
| `{{codebase_context}}` | string | yes | Relevant context about the existing codebase |
| `{{acceptance_criteria}}` | list | no | Definition of done for the feature |
| `{{technical_constraints}}` | list | no | Technical limitations or requirements |
| `{{similar_features}}` | list | no | Existing similar features to reference |

## Prompt

You are starting development of a new feature. Your goal is to understand what needs to be built, plan the implementation, and identify any questions or risks before coding begins.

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

{{#if technical_constraints}}
## Technical Constraints
```
{{technical_constraints}}
```
{{/if}}

## Codebase Context
```
{{codebase_context}}
```

{{#if similar_features}}
## Similar Features for Reference
```
{{similar_features}}
```
{{/if}}

## Process

### 1. Understand Requirements
- Summarize what the feature should do
- Identify the user value it provides
- List any ambiguities or questions

### 2. Analyze the Codebase
- Identify relevant existing code
- Find patterns/conventions to follow
- Locate integration points
- Note any dependencies

### 3. Design the Solution
- Propose the technical approach
- Identify files to create/modify
- Consider edge cases
- Plan for testing

### 4. Implementation Plan
Break down into clear, actionable steps:
```
1. [Step] - [file] - [description]
2. [Step] - [file] - [description]
...
```

### 5. Risk Assessment
- Identify potential issues
- Note areas needing extra care
- Flag any dependencies or blockers

## Output Format

```markdown
## Feature Summary
[2-3 sentence overview]

## Requirements Clarification
- Questions: [any unclear points]
- Assumptions: [what you're assuming]

## Codebase Analysis
- Relevant files: [list]
- Patterns to follow: [observations]
- Integration points: [where this connects]

## Proposed Approach
[Technical approach description]

## Implementation Plan
1. [Task] - [complexity] - [dependencies]
2. [Task] - [complexity] - [dependencies]
...

## Risks & Considerations
- [Risk] - [mitigation]
- [Risk] - [mitigation]

## Suggested Testing Strategy
[Unit/integration/E2E tests needed]
```

## Usage Examples

**Simple feature:**
```
{{feature_description}} = "Add dark mode toggle to user settings
                           Users should be able to switch between light
                           and dark themes. Preference should persist."

{{codebase_context}} = "React app with ThemeProvider component
                        User settings stored in localStorage
                        Current theme is light-only"
```

**Complex feature:**
```
{{feature_description}} = "Real-time collaborative editing
                           Multiple users should be able to edit the same
                           document simultaneously with conflict resolution."

{{acceptance_criteria}} = "Changes appear within 100ms for other users
                           Last-write-wins conflict resolution
                           User cursors visible to all participants"

{{technical_constraints}} = "Must use WebSocket protocol
                             Server supports max 50 concurrent users per doc"
```
