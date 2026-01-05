---
id: pr-workflow-complete
version: 1.0.0
type: example
purpose: Complete example of using the PR workflow prompts
---

# Example: Complete PR Workflow

This example shows the full PR cycle workflow using the prompt library.

## Scenario

You've submitted a PR for a new feature and received review feedback.

### PR Details
- **PR #142**: "Add user avatar upload functionality"
- **Changes**: Avatar upload form, image processing, S3 integration

### Reviewer Feedback
```markdown
Line 45: Should validate file size BEFORE upload (currently after)
Line 78: S3 upload missing error handling - what if it fails?
Line 120: Consider adding image compression for large files
Line 150: updateProfile() call isn't awaited - might not save
General: Please add unit tests for the resize logic
```

## Step 1: Evaluate PR Comments

Using the **evaluate-pr-comments** prompt:

**Input:**
```markdown
{{pr_description}} = "Add user avatar upload functionality with S3 storage"
{{reviewer_comments}} = "Line 45: Should validate file size BEFORE upload
                         Line 78: S3 upload missing error handling
                         Line 120: Consider adding image compression
                         Line 150: updateProfile() call isn't awaited
                         General: Add unit tests for resize logic"
```

**Output:**
```markdown
## Summary
- Total comments: 5
- Actions required: 3
- Clarifications needed: 0
- Suggestions: 1

## Categorized Comments

### Action Required
1. "Validate file size BEFORE upload" → upload.ts:45 → Low
   - Move file size validation before beginning upload process

2. "S3 upload missing error handling" → upload.ts:78 → Medium
   - Add try/catch around S3.upload()
   - Show error message to user on failure

3. "updateProfile() call isn't awaited" → profile.ts:150 → Trivial
   - Add await keyword before updateProfile()

### Suggestions
1. "Consider adding image compression"
   - Keep as suggestion for future iteration
   - Current approach meets requirements

## Implementation Plan
1. Fix await in profile.ts (trivial)
2. Move file size validation in upload.ts (low)
3. Add S3 error handling in upload.ts (medium)
4. Add unit tests for resize logic (medium)

Total effort: ~1 hour
```

## Step 2: Implement Action Plan

Using the **implement-action-plan** prompt:

**Output:**
```markdown
## Starting Implementation
Plan: 4 changes to implement

### Change 1: Add await to updateProfile()
- Reading: profile.ts
- Implementing: Added 'await' before updateProfile() call
- Testing: Existing tests pass
- Result: ✓

### Change 2: Move file size validation
- Reading: upload.ts
- Implementing: Moved validation before upload begins
- Testing: Manual test with large file
- Result: ✓ - Now rejects early as expected

### Change 3: Add S3 error handling
- Reading: upload.ts
- Implementing: Wrapped S3.upload() in try/catch, added user notification
- Testing: Manual test with invalid credentials
- Result: ✓ - Error message shown correctly

### Change 4: Add unit tests for resize logic
- Reading: imageProcessor.ts
- Implementing: Added tests for resize with various dimensions
- Testing: npm test -- imageProcessor.test.ts
- Result: ✓ - All tests passing

## Implementation Summary
- Files modified: profile.ts, upload.ts, imageProcessor.test.ts
- Tests run: 12 passing, 0 failing
- All changes: ✓
```

## Step 3: Respond to Reviewer

Using the **respond-to-reviewer** prompt:

**Output:**
```markdown
### @sarah

> Line 45: Should validate file size BEFORE upload (currently after)

**Response:** Great catch! Moved the file size validation to occur before the upload process begins. This prevents unnecessary network requests for files that are too large.

**Changed:** upload.ts:45 - Moved validation to start of handleUpload()

### @mike

> Line 78: S3 upload missing error handling - what if it fails?

**Response:** You're absolutely right. Added try/catch around the S3 upload call with user-facing error message.

**Changed:** upload.ts:78 - Added error handling with toast notification

### @alex

> Line 120: Consider adding image compression for large files

**Response:** Good suggestion! I've noted this for a future iteration. The current approach meets our requirements, but compression would be valuable as we scale. I'll create a follow-up ticket for this.

**Deferred:** Compression would be valuable - will add to backlog as a follow-up enhancement

### @sam

> Line 150: updateProfile() call isn't awaited - might not save

**Response:** Thanks for catching this! Added the missing await.

**Changed:** profile.ts:150 - Added await keyword

### @team

> General: Please add unit tests for the resize logic

**Response:** Done! Added comprehensive unit tests covering various image dimensions and edge cases.

**Changed:** imageProcessor.test.ts - Added 6 new tests, all passing
```

## Step 4: Update Changelog

Using the **changelog-entry** prompt:

**Output:**
```markdown
## v1.3.0 - 2024-01-15

### Added
- User avatar upload functionality (#142)

### Fixed
- File size validation now occurs before upload (#142)
- S3 upload error handling with user notifications (#142)
```

## Result

The PR cycle is complete. All actionable feedback has been addressed, tests are passing, and reviewers have clear responses to their comments.
