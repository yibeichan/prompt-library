# Prompt Library

A structured collection of reusable prompts for AI-assisted software engineering workflows.

## Overview

This library provides battle-tested prompts for common software engineering tasks, designed to maximize AI agent effectiveness through clear structure, explicit context, and defined output formats.

## Quick Start

### Browse Prompts
```bash
# View available categories
ls categories/

# Read a specific prompt
cat categories/code-review/evaluate-pr-comments.md
```

### Use with CLI (optional)
```bash
# Install globally
npm install -g @yourorg/prompt-library

# Or use directly with npx
npx @yourorg/prompt-library get evaluate-pr-comments --pr=142 --repo=myrepo
```

### Copy-Paste Usage
1. Navigate to the prompt you need in `categories/`
2. Copy the content under `## Prompt`
3. Replace `{{VARIABLE}}` placeholders with your values
4. Paste into your AI assistant

## Repository Structure

```
prompt-library/
├── categories/           # Prompts organized by use case
│   ├── code-review/      # PR reviews, comment evaluation
│   ├── implementation/   # Feature development, bug fixes
│   ├── documentation/    # Retrospectives, ADRs, changelogs
│   ├── analysis/         # Database audits, security reviews
│   └── planning/         # Task breakdown, estimation
├── composites/           # Multi-step workflows
├── fragments/            # Reusable prompt components
├── examples/             # Filled examples for reference
└── cli/                  # Optional CLI tool
```

## Prompt Format

Each prompt uses a standardized format:

```markdown
---
id: prompt-identifier
version: 1.0.0
category: category-name
tags: [tag1, tag2]
autonomy: standard
requires_context:
  - required_variable
optional_context:
  - optional_variable
---

# Prompt Title

## Purpose
What this prompt accomplishes.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{VAR}}` | type | yes/no | Description |

## Prompt
The actual prompt template...

## Usage Examples
How to fill in the variables...
```

## Autonomy Levels

Prompts are tagged with autonomy levels to indicate how much oversight they expect:

| Level | Description | When to Use |
|-------|-------------|-------------|
| `conservative` | Step-by-step approval required | Unfamiliar codebase, high-risk changes |
| `standard` | Announce → implement → verify cycle | Default for most tasks |
| `high` | Autonomous execution with final report | Trusted agent, well-tested codebase |

## Categories

### Code Review
- [evaluate-pr-comments](categories/code-review/evaluate-pr-comments.md) - Analyze and prioritize review feedback
- [implement-action-plan](categories/code-review/implement-action-plan.md) - Execute planned changes systematically
- [respond-to-reviewer](categories/code-review/respond-to-reviewer.md) - Draft professional responses

### Implementation
- [feature-kickoff](categories/implementation/feature-kickoff.md) - Start new feature development
- [bug-fix](categories/implementation/bug-fix.md) - Systematic bug resolution
- [refactor](categories/implementation/refactor.md) - Safe code refactoring

### Documentation
- [retrospective](categories/documentation/retrospective.md) - PR/project learnings
- [adr](categories/documentation/adr.md) - Architecture Decision Records
- [changelog-entry](categories/documentation/changelog-entry.md) - Version changelog updates

### Analysis
- [database-audit](categories/analysis/database-audit.md) - Schema and query analysis
- [security-review](categories/analysis/security-review.md) - Security assessment
- [performance-analysis](categories/analysis/performance-analysis.md) - Performance profiling

### Planning
- [task-breakdown](categories/planning/task-breakdown.md) - Decompose large tasks
- [estimate-effort](categories/planning/estimate-effort.md) - Effort estimation

## Composites (Multi-Step Workflows)

- [full-pr-cycle](composites/full-pr-cycle.md) - Complete PR review → implement → document workflow
- [feature-development](composites/feature-development.md) - End-to-end feature delivery

## Contributing

### Adding a New Prompt

1. Create a new `.md` file in the appropriate category
2. Use the standard frontmatter format
3. Include at least one usage example
4. Update this README's category listing
5. Submit a PR

### Versioning

- Prompts use semantic versioning
- Breaking changes to variable names = major version bump
- New optional features = minor version bump
- Clarifications/typo fixes = patch version bump

## Integration

### VS Code Snippets
Export prompts as VS Code snippets:
```bash
npm run export-snippets
```

### Git Submodule
Add to your project:
```bash
git submodule add https://github.com/yourorg/prompt-library.git .prompts
```

### Direct URL Access
```bash
curl -s https://raw.githubusercontent.com/yourorg/prompt-library/main/categories/code-review/evaluate-pr-comments.md
```

## License

MIT License - See [LICENSE](LICENSE) for details.
