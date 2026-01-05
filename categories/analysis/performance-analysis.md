---
id: performance-analysis
version: 1.0.0
category: analysis
tags: [performance, profiling, optimization, benchmarking]
autonomy: standard
requires_context:
  - performance_issue
optional_context:
  - profiling_data
  - code_snippet
  - infrastructure_context
---

# Performance Analysis

## Purpose
Analyze performance issues, identify bottlenecks, and recommend optimizations for code or infrastructure.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{performance_issue}}` | string | yes | Description of the performance problem |
| `{{profiling_data}}` | string | no | Metrics, traces, or profiling output |
| `{{code_snippet}}` | string | no | Code suspected to be the bottleneck |
| `{{infrastructure_context}}` | string | no | Deployment environment details |

## Prompt

You are analyzing a performance issue. Identify the root cause, explain why it's happening, and recommend specific optimizations.

## Performance Issue
```
{{performance_issue}}
```

{{#if profiling_data}}
## Profiling Data
```
{{profiling_data}}
```
{{/if}}

{{#if code_snippet}}
## Code
```
{{code_snippet}}
```
{{/if}}

{{#if infrastructure_context}}
## Infrastructure
```
{{infrastructure_context}}
```
{{/if}}

## Analysis Framework

### 1. Understand the Problem
- What is slow? (be specific)
- How slow is it? (metrics)
- How fast should it be? (SLA/goal)
- When is it slow? (always/under load/first time)

### 2. Identify the Bottleneck
- **CPU**: Computationally expensive operations
- **I/O**: Database queries, file system, network
- **Memory**: Memory leaks, excessive allocation
- **Concurrency**: Locks, blocking, threading issues
- **Network**: Latency, bandwidth, protocol overhead

### 3. Analyze Root Cause
- Algorithmic complexity (O(n²) when O(n) possible)
- N+1 query problems
- Missing caching
- Inefficient data structures
- Unnecessary work
- Resource contention

### 4. Recommend Solutions
For each recommendation:
- Explain the optimization
- Estimate impact
- Note implementation complexity
- List tradeoffs

## Output Format

```markdown
## Performance Analysis Report

### Issue Summary
- **What**: [component/operation that's slow]
- **Current**: [actual performance numbers]
- **Target**: [desired performance]
- **Gap**: [difference and severity]

### Root Cause Analysis
- **Primary bottleneck**: [the main issue]
- **Contributing factors**: [secondary issues]
- **Explanation**: [why it's happening]

### Findings
| Priority | Issue | Impact | Complexity |
|----------|-------|--------|------------|
| P0 | [bottleneck] | [estimated improvement] | [implementation effort] |
| P1 | ... | ... | ... |

### Recommendations

#### 1. [Recommendation Title]
- **What**: [specific change]
- **Why**: [how it addresses the bottleneck]
- **Impact**: [expected improvement]
- **Effort**: [implementation complexity]
- **Tradeoffs**: [any downsides]

#### 2. [Recommendation Title]
...

### Implementation Plan
1. [Quick win] - [effort] - [expected gain]
2. [Larger fix] - [effort] - [expected gain]
...

### Monitoring Recommendations
- [Metrics to track]
- [Alerts to set up]
- [Baseline targets]
```

## Usage Examples

**Slow API endpoint:**
```
{{performance_issue}} = "The /dashboard endpoint takes 15 seconds
                         to load. Expected < 1 second.
                         Only happens when user has many projects."

{{profiling_data}} = "Flame graph shows 80% of time in
                      getProjectStats() function
                      10 SQL queries per project
                      Total: 50 projects = 500 queries"

{{code_snippet}} = "async function getDashboard(userId) {
                      const projects = await db.projects.find({ userId });
                      const stats = await Promise.all(
                        projects.map(p => getProjectStats(p.id))
                      );
                      return { projects, stats };
                    }"
```

**Memory leak:**
```
{{performance_issue}} = "Node.js process memory grows from 100MB to 2GB
                         over 2 hours, then crashes with OOM.
                         Happens under continuous load."

{{profiling_data}} = "Heap snapshot shows 90% of memory is
                      retained by 'sessionCache' object
                      10M+ objects accumulated over time"
```

**Database query:**
```
{{performance_issue}} = "Report generation query takes 45 seconds
                         Timeout is 30 seconds
                         Table has 10M rows"

{{profiling_data}} = "EXPLAIN shows:
                      - type: ALL (full table scan)
                      - rows: 10,000,000
                      - Extra: Using where; Using filesort
                      No indexes on filtered columns"

{{code_snippet}} = "SELECT * FROM orders
                     WHERE DATE(created_at) = '2024-01-15'
                     ORDER BY customer_id, created_at"
```

**Frontend rendering:**
```
{{performance_issue}} = "React page has 3 second First Contentful Paint
                         Main thread blocked for 2.8 seconds
                         Lighthouse score: 35"

{{infrastructure_context}} = "SPA using React 18, client-side rendering
                              Deployed on Cloudflare
                              CDN enabled for static assets"
```
