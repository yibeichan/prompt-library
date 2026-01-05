---
id: feature-development-complete
version: 1.0.0
type: example
purpose: Complete example of feature development workflow
---

# Example: Feature Development Workflow

This example shows the full feature development workflow from planning to completion.

## Scenario

Building a "save for later" feature that allows users to bookmark posts.

### Requirements
```
Users should be able to:
- Click a bookmark icon on any post
- View all saved posts in a dedicated page
- Remove items from saved posts
- See saved count on bookmark icon
```

## Phase 1: Feature Kickoff

Using the **feature-kickoff** prompt:

**Input:**
```markdown
{{feature_description}} = "Save for later feature
                            Users can bookmark posts and view them later
                            Bookmark icon on each post
                            Dedicated page for saved posts
                            Remove from saved option"

{{codebase_context}} = "React app with Next.js 14
                        PostgreSQL database with Prisma
                        Authentication already exists
                        Post model already exists"
```

**Output:**
```markdown
## Feature Summary
A bookmark system allowing users to save posts for later viewing.
Requires database schema changes, API endpoints, and UI components.

## Requirements Clarification
- Questions: None clear
- Assumptions: Saved posts are private to each user

## Codebase Analysis
- Relevant files: prisma/schema.prisma, app/api/, app/posts/
- Patterns to follow: Like feature already exists (similar pattern)
- Integration points: Post list, individual post pages

## Proposed Approach
1. Add SavedPost join table to schema
2. Create API routes: toggle, list, remove
3. Add bookmark icon component
4. Create /saved page
5. Update post components with bookmark button

## Implementation Plan
1. Schema & Migration - 30 min
2. API Routes - 2 hours
3. Bookmark Component - 1 hour
4. Saved Page - 1 hour
5. Integration - 1 hour

## Risks & Considerations
- Need to handle auth state (non-authenticated users)
- Consider saved post limit (to prevent abuse)

## Suggested Testing Strategy
- Unit tests for API routes
- Integration tests for save/remove flow
- Visual regression for bookmark icon states
```

## Phase 2: Task Breakdown

Using the **task-breakdown** prompt:

**Output:**
```markdown
## Task Breakdown: Save for Later Feature

### Phase 1: Database & Backend
| Task | Description | Dependencies | Acceptance Criteria |
|------|-------------|--------------|---------------------|
| 1.1 | Update Prisma schema | None | Migration generated |
| 1.2 | Run migration | 1.1 | Schema updated in DB |
| 1.3 | Create POST /api/saved/toggle | 1.2 | Toggles save state |
| 1.4 | Create GET /api/saved | 1.2 | Returns user's saved posts |

### Phase 2: Frontend Components
| Task | Description | Dependencies | Acceptance Criteria |
|------|-------------|--------------|---------------------|
| 2.1 | BookmarkIcon component | None | Shows filled/hollow state |
| 2.2 | /saved page | 1.4 | Lists saved posts |
| 2.3 | Delete button for saved items | 2.2 | Removes from list |

### Phase 3: Integration
| Task | Description | Dependencies | Acceptance Criteria |
|------|-------------|--------------|---------------------|
| 3.1 | Add bookmark to post card | 2.1 | Icon visible on all posts |
| 3.2 | Add saved count to icon | 3.1 | Shows number of saves |
| 3.3 | Handle non-auth users | 3.1 | Shows login prompt |

### Critical Path
Schema → API → Components → Integration

### Definition of Done
- All tasks completed
- Tests passing
- Documentation updated
```

## Phase 3: Estimate Effort

Using the **estimate-effort** prompt:

**Output:**
```markdown
## Effort Estimate: Save for Later Feature

### Task Breakdown
| Subtask | Optimistic | Expected | Pessimistic | Confidence |
|---------|------------|----------|-------------|------------|
| Schema update | 15 min | 30 min | 1 hour | High |
| API routes | 1.5 hr | 2 hr | 4 hr | High |
| Components | 1 hr | 1.5 hr | 3 hr | Medium |
| Integration | 1 hr | 1 hr | 2 hr | High |
| Testing | 1 hr | 2 hr | 4 hr | Medium |

### Total Estimate
| Scenario | Time | Notes |
|----------|------|-------|
| Optimistic | 4.5 hours | Everything goes smoothly |
| Expected | 7 hours | Normal development pace |
| Pessimistic | 14 hours | Multiple blockers/revisions |

### Confidence Level
Medium-High - Similar feature (likes) exists as reference
```

## Phase 4: Implementation

Following the breakdown:

```markdown
## Implementation Progress

### Completed
- [x] 1.1 Schema update - Added SavedPost model
- [x] 1.2 Migration - Ran npx prisma migrate dev
- [x] 1.3 Toggle API - POST /api/saved/toggle working
- [x] 1.4 List API - GET /api/saved returns saved posts
- [x] 2.1 BookmarkIcon - Component with active/inactive states
- [x] 2.2 Saved page - Grid layout of saved posts
- [x] 2.3 Delete button - Removes from saved list
- [x] 3.1 Integration - Icon added to post cards
- [x] 3.2 Save count - Badge shows count
- [x] 3.3 Auth handling - Redirects to login for guests

### Tests Run
- API route tests: 12 passing
- Component tests: 8 passing
- E2E tests: 3 passing
```

## Phase 5: Documentation

Using **changelog-entry**:

```markdown
## v1.4.0 - 2024-01-20

### Added
- Save for later feature - bookmark posts to view later
- Saved posts page at /saved
- Bookmark icon on all posts with save count
```

## Final Summary

```markdown
## Feature Development: Save for Later

### Phase 1: Planning Summary
**Technical Approach**: Join table between User and Post, RESTful API, React components

**Task Breakdown**: 10 tasks identified
**Estimated Effort**: 7 hours expected
**Actual Time**: 6.5 hours

### Phase 2: Implementation Progress
All 10 tasks completed successfully

### Phase 3: Testing Summary
- Unit tests: 23 passing
- Integration tests: 3 passing
- E2E tests: All user flows verified

### Phase 4: Documentation
- Changelog: Created
- ADR: Not needed (simple feature)

### Final Status
- Acceptance criteria met: yes
- Ready for review: yes
- Known issues: none
```
