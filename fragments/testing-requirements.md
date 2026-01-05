---
id: testing-requirements
version: 1.0.0
type: fragment
purpose: Specifies testing expectations for code changes
---

# Testing Requirements Fragment

## Purpose
Include this fragment to specify what testing is expected for code changes.

## Template

```markdown
## Testing Requirements

### Test Coverage
- [Coverage expectation, e.g., "All new code must have unit tests"]
- [Specific edge cases to test]

### Test Types Required
- [ ] Unit tests
- [ ] Integration tests
- [ ] E2E tests
- [ ] Manual testing steps

### Verification Steps
1. [Step 1]
2. [Step 2]
3. [Step 3]

### Before Marking Complete
- [ ] All tests pass
- [ ] [Specific verification]
- [ ] No console errors
```

## Examples

### Backend API Change
```markdown
## Testing Requirements

### Test Coverage
- All new endpoints must have unit tests
- Test error cases (400, 404, 500)
- Test validation logic

### Test Types Required
- [x] Unit tests (pytest)
- [x] Integration tests (test database)
- [ ] E2E tests (not needed for API-only change)

### Verification Steps
1. Run pytest with coverage
2. Check coverage > 90%
3. Manually test endpoints with Postman
4. Check logs for any warnings

### Before Marking Complete
- [ ] pytest: 100% passing
- [ ] Coverage report reviewed
- [ ] API documentation updated
```

### Frontend Component
```markdown
## Testing Requirements

### Test Coverage
- Component unit tests for all props
- User interaction tests
- Edge cases (loading, error, empty states)

### Test Types Required
- [x] Unit tests (Jest + RTL)
- [x] Visual regression (Chromatic)
- [ ] Manual testing (design review)

### Verification Steps
1. Run: npm test -- --watchAll=false
2. Check coverage for new component
3. Test on mobile viewport
4. Verify accessibility with axe DevTools

### Before Marking Complete
- [ ] All tests passing
- [ ] No a11y violations
- [ ] Visual review approved
- [ ] Storybook docs complete
```
