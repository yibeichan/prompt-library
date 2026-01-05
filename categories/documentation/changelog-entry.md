---
id: changelog-entry
version: 1.0.0
category: documentation
tags: [changelog, release, version, history]
autonomy: conservative
requires_context:
  - changes
  - version
optional_context:
  - release_notes
  - breaking_changes
---

# Changelog Entry

## Purpose
Write clear, user-focused changelog entries that communicate what changed in a version and why it matters.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{changes}}` | list | yes | List of changes made |
| `{{version}}` | string | yes | Version number being released |
| `{{release_notes}}` | string | no | Additional context about the release |
| `{{breaking_changes}}` | list | no | Any breaking changes to highlight |

## Prompt

You are writing a changelog entry. The goal is to help users understand what changed and how it affects them.

## Version
```
{{version}}
```

## Changes
```
{{changes}}
```

{{#if breaking_changes}}
## Breaking Changes
```
{{breaking_changes}}
```
{{/if}}

{{#if release_notes}}
## Release Notes
```
{{release_notes}}
```
{{/if}}

## Chelog Format

```markdown
## [Version] - [Date]

### Added
- [New feature 1] ([#PR-number])
- [New feature 2] ([#PR-number])

### Changed
- [Modified thing 1] ([#PR-number])
- [Modified thing 2] ([#PR-number])

### Deprecated
- [Feature being removed in future] ([#PR-number])

### Removed
- [Removed feature] ([#PR-number])

### Fixed
- [Bug fix 1] ([#PR-number])
- [Bug fix 2] ([#PR-number])

### Security
- [Security fix] ([#PR-number])

### Breaking Changes
- **[Area]**: [What changed] - [Migration guide or note]
```

## Guidelines

### Categorize Correctly
- **Added**: New features
- **Changed**: Changes to existing functionality
- **Deprecated**: Features marked for future removal
- **Removed**: Features removed in this release
- **Fixed**: Bug fixes
- **Security**: Security-related changes

### Write User-Focused Messages
- **Bad**: "Refactored UserModule class"
- **Good**: "Improved login speed by 50%"

- **Bad**: "Fixed error handling"
- **Good**: "Fixed crash when uploading files larger than 10MB"

### Link to Context
- Reference PR numbers or issues
- Link to relevant documentation
- Note related changes together

### Highlight Breaking Changes
- Put breaking changes at the top
- Explain what breaks
- Provide migration guidance

## Output Format

```markdown
## [Version] - [YYYY-MM-DD]

{{#if breaking_changes}}
### ⚠️ Breaking Changes
- [Breaking change details and migration info]

{{/if}}
### Added
- [New features]

### Changed
- [Modified features]

### Fixed
- [Bug fixes]

{{#if has_other_categories}}
### [Other categories as needed]

{{/if}}
```

## Usage Examples

**Feature release:**
```
{{version}} = "1.2.0"

{{changes}} = "Added dark mode support
               Added ability to export data as CSV
               Changed user profile layout
               Fixed issue with password reset emails
               Fixed crash on iOS 14"

{{breaking_changes}} = "The user profile API response format has changed.
                         See migration guide at docs.example.com/migration-1.2"
```

**Patch release:**
```
{{version}} = "1.1.3"

{{changes}} = "Fixed crash when uploading PNG files
               Fixed memory leak in background sync
               Fixed typos in help text"
```

**Major release:**
```
{{version}} = "2.0.0"

{{changes}} = "Added real-time collaboration
               Added plugin system
               Added webhooks support
               Changed authentication to OAuth2
               Removed legacy API endpoints"

{{breaking_changes}} = "OAuth2 is now required for all authentication
                         Legacy API (/api/v1/*) has been removed
                         See migration guide for upgrade instructions"
```
