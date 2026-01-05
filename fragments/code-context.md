---
id: code-context
version: 1.0.0
type: fragment
purpose: Provides consistent context about code when interacting with AI
---

# Code Context Fragment

## Purpose
Include this fragment at the beginning of prompts to give the AI consistent context about the codebase.

## Template

```markdown
## Codebase Context

### Tech Stack
- **Language**: [Primary language(s)]
- **Framework**: [Framework(s) in use]
- **Database**: [Database technology]
- **Testing**: [Testing framework(s)]
- **Build/Deploy**: [Build system and deployment]

### Repository Structure
```
[Key directories and what they contain]
```

### Important Patterns
- [Naming conventions]
- [Architectural patterns]
- [Coding standards]

### Relevant Context for This Task
[Any specific context relevant to the current task]
```

## Examples

### React TypeScript App
```markdown
## Codebase Context

### Tech Stack
- **Language**: TypeScript
- **Framework**: React 18 with Next.js 14
- **Database**: PostgreSQL with Prisma ORM
- **Testing**: Jest + React Testing Library
- **Build/Deploy**: Turborepo, Vercel

### Repository Structure
```
src/
├── app/           # Next.js app directory
├── components/    # Reusable UI components
├── lib/           # Utilities and helpers
├── hooks/         # Custom React hooks
└── styles/        # Global styles
```

### Important Patterns
- Use functional components with hooks
- Prefer composition over inheritance
- Server components by default, client components with 'use client'
- Async components for data fetching
- Tailwind CSS for styling

### Relevant Context for This Task
Working on user profile page which uses server components
for data fetching and client components for interactivity.
```

### Python FastAPI Service
```markdown
## Codebase Context

### Tech Stack
- **Language**: Python 3.11
- **Framework**: FastAPI
- **Database**: PostgreSQL with SQLAlchemy
- **Testing**: pytest
- **Build/Deploy**: Docker, Poetry

### Repository Structure
```
app/
├── api/           # API endpoints
├── models/        # SQLAlchemy models
├── schemas/       # Pydantic schemas
├── services/      # Business logic
└── core/          # Config, security, dependencies
```

### Important Patterns
- Dependency injection via FastAPI Depends()
- Pydantic for validation
- Async/await for I/O operations
- Repository pattern for data access
```
