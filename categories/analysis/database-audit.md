---
id: database-audit
version: 1.0.0
category: analysis
tags: [database, audit, schema, performance, integrity]
autonomy: standard
requires_context:
  - schema_definition
optional_context:
  - query_samples
  - performance_metrics
  - business_requirements
---

# Database Audit

## Purpose
Analyze a database schema and queries for issues related to performance, data integrity, security, and best practices.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{schema_definition}}` | string | yes | Database schema (DDL, table definitions) |
| `{{query_samples}}` | string | no | Sample queries that interact with the schema |
| `{{performance_metrics}}` | string | no | Current performance data or concerns |
| `{{business_requirements}}` | string | no | Business constraints and requirements |

## Prompt

You are auditing a database for issues related to schema design, performance, data integrity, and security.

## Schema Definition
```
{{schema_definition}}
```

{{#if query_samples}}
## Query Samples
```
{{query_samples}}
```
{{/if}}

{{#if performance_metrics}}
## Performance Metrics
```
{{performance_metrics}}
```
{{/if}}

{{#if business_requirements}}
## Business Requirements
```
{{business_requirements}}
```
{{/if}}

## Audit Areas

### 1. Schema Design
- Normalization level and appropriateness
- Data types (are they optimal?)
- Nullability constraints
- Default values
- Table relationships (foreign keys)

### 2. Indexing
- Missing indexes on frequently queried columns
- Redundant or duplicate indexes
- Composite index ordering
- Index usage patterns

### 3. Data Integrity
- Primary key constraints
- Foreign key relationships
- Unique constraints
- Check constraints
- Cascade rules

### 4. Performance
- Query optimization opportunities
- N+1 query patterns
- Missing or inefficient indexes
- Table size concerns
- Partitioning opportunities

### 5. Security
- Access pattern implications
- Sensitive data handling
- SQL injection risks (in application queries)
- Row-level security needs

### 6. Maintainability
- Naming conventions
- Documentation
- Migration history
- Constraint clarity

## Output Format

```markdown
## Database Audit Report

### Critical Issues
[Items requiring immediate attention]

### Schema Design
- **Strengths**: [what's done well]
- **Concerns**: [issues found]
- **Recommendations**: [improvements]

### Indexing Analysis
| Table | Index | Status | Recommendation |
|-------|-------|--------|----------------|
| ... | ... | ... | ... |

### Data Integrity
- **Missing constraints**: [list]
- **Relationship issues**: [list]
- **Recommendations**: [actions]

### Performance Issues
| Priority | Issue | Impact | Solution |
|----------|-------|--------|----------|
| High | [issue] | [impact] | [fix] |
| Medium | ... | ... | ... |

### Security Considerations
- [Potential vulnerabilities]
- [Recommendations]

### Summary
- Total issues found: [n]
- Critical: [n]
- High priority: [n]
- Medium priority: [n]
- Low priority: [n]
```

## Usage Examples

**Simple schema audit:**
```
{{schema_definition}} = "CREATE TABLE users (
                           id INT PRIMARY KEY AUTO_INCREMENT,
                           email VARCHAR(255),
                           password VARCHAR(255),
                           created_at TIMESTAMP
                         );

                         CREATE TABLE orders (
                           id INT PRIMARY KEY,
                           user_id INT,
                           total DECIMAL(10,2),
                           status VARCHAR(50)
                         );"

{{performance_metrics}} = "Orders table has 500K rows
                           User lookup by email takes ~800ms
                           Reports query joins users + orders times out"
```

**Complex schema:**
```
{{schema_definition}} = "[Full schema DDL with many tables,
                          relationships, indexes, constraints]"

{{query_samples}} = "SELECT u.*, COUNT(o.id) as order_count
                     FROM users u
                     LEFT JOIN orders o ON u.id = o.user_id
                     WHERE u.created_at > '2024-01-01'
                     GROUP BY u.id"

{{business_requirements}} = "Must support 10M+ users
                              GDPR compliance required
                              Read-heavy workload (95% reads)"
```
