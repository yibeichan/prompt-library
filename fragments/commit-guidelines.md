---
id: commit-guidelines
version: 1.0.0
type: fragment
purpose: Defines commit message standards for the project
---

# Commit Guidelines Fragment

## Purpose
Include this fragment to specify how git commits should be formatted.

## Template

```markdown
## Commit Guidelines

### Format
```
type(scope): description

[Optional body]

[Optional footer]
```

### Types
- **feat**: New feature
- **fix**: Bug fix
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **docs**: Documentation only changes
- **test**: Adding or updating tests
- **chore**: Maintenance tasks
- **perf**: Performance improvement
- **style**: Code style changes (formatting, etc.)

### Examples
```
feat(auth): add OAuth2 login support

Implements Google and GitHub OAuth providers.
Includes token refresh logic.

Closes #123
```

```
fix(api): handle null response from user service

Prevents crash when user service returns null.
Add null check before accessing user properties.
```
```

## Examples

### Conventional Commits
```markdown
## Commit Guidelines

### Format
Use Conventional Commits specification:
```
type(scope): subject

body

footer
```

### Types
- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style (formatting, semi-colons, etc)
- **refactor**: Code refactoring
- **perf**: Performance improvements
- **test**: Adding or updating tests
- **chore**: Maintenance tasks
- **ci**: CI/CD changes

### Scopes
- **auth**: Authentication & authorization
- **api**: API endpoints & routes
- **db**: Database & migrations
- **ui**: User interface components
- **utils**: Utility functions & helpers

### Examples
```
feat(auth): add password reset flow

Users can now request password reset via email.
Token expires after 24 hours.

Closes #142
```

```
fix(api): handle missing query parameters

Returns 400 instead of 500 when required
query params are missing.

Fixes #156
```

### Requirements
- Subject line max 72 characters
- Use imperative mood ("add" not "added")
- Do not end subject line with period
- Body should wrap at 72 characters
- Explain what and why, not how
```
