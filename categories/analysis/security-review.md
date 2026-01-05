---
id: security-review
version: 1.0.0
category: analysis
tags: [security, audit, vulnerabilities, owasp]
autonomy: standard
requires_context:
  - code_sample
optional_context:
  - context_description
  - threat_model
  - compliance_requirements
---

# Security Review

## Purpose
Analyze code for security vulnerabilities following OWASP Top 10 and security best practices.

## Variables
| Variable | Type | Required | Description |
|----------|------|----------|-------------|
| `{{code_sample}}` | string | yes | Code to review for security issues |
| `{{context_description}}` | string | no | What the code does and where it runs |
| `{{threat_model}}` | string | no | Threat model or threat landscape |
| `{{compliance_requirements}}` | list | no | Regulatory requirements (GDPR, SOC2, etc.) |

## Prompt

You are conducting a security review of the provided code. Identify vulnerabilities, assess risk levels, and recommend fixes.

## Code to Review
```
{{code_sample}}
```

{{#if context_description}}
## Context
```
{{context_description}}
```
{{/if}}

{{#if threat_model}}
## Threat Model
```
{{threat_model}}
```
{{/if}}

{{#if compliance_requirements}}
## Compliance Requirements
```
{{compliance_requirements}}
```
{{/if}}

## Security Review Checklist

### OWASP Top 10
- **A01:2021 – Broken Access Control**
  - Authorization checks
  - IDOR vulnerabilities
  - Privilege escalation

- **A02:2021 – Cryptographic Failures**
  - Sensitive data in transit/at rest
  - Weak encryption
  - Hardcoded secrets

- **A03:2021 – Injection**
  - SQL injection
  - Command injection
  - XSS (cross-site scripting)

- **A04:2021 – Insecure Design**
  - Business logic flaws
  - Missing security controls

- **A05:2021 – Security Misconfiguration**
  - Default credentials
  - Exposed admin panels
  - Verbose error messages

- **A06:2021 – Vulnerable/Outdated Components**
  - Known vulnerable dependencies
  - Unpatched versions

- **A07:2021 – Identification & Authentication Failures**
  - Weak password policies
  - Session management
  - Missing authentication

- **A08:2021 – Software & Data Integrity Failures**
  - Unsigned updates
  - Deserialization issues

- **A09:2021 – Security Logging & Monitoring Failures**
  - Missing audit logs
  - Insufficient monitoring

- **A10:2021 – Server-Side Request Forgery (SSRF)**
  - Unvalidated URL fetching
  - Internal network access

## Output Format

```markdown
## Security Review Report

### Executive Summary
- Overall risk level: [Critical/High/Medium/Low]
- Vulnerabilities found: [n]
- Immediate action required: [yes/no]

### Critical Findings
| Issue | Location | Impact | Fix |
|-------|----------|--------|-----|
| [Vulnerability] | [file:line] | [impact] | [remediation] |

### High Priority
| Issue | Location | Impact | Fix |
|-------|----------|--------|-----|
| ... | ... | ... | ... |

### Medium Priority
[Issues and recommendations]

### Low Priority / Observations
[Minor issues and best practice suggestions]

### Compliance Notes
[Relevant compliance gaps or confirmations]

### Recommendations
1. [Immediate action item]
2. [Short-term improvement]
3. [Long-term strategy]
```

## Usage Examples

**Web API endpoint:**
```
{{code_sample}} = "app.get('/users/:id', async (req, res) => {
  const userId = req.params.id;
  const user = await db.query(
    `SELECT * FROM users WHERE id = ${userId}`
  );
  res.json(user);
});"

{{context_description}} = "Express.js API endpoint that returns user
                            profile by ID. Publicly accessible."
```

**Authentication code:**
```
{{code_sample}} = "function login(email, password) {
  const user = users.find(u => u.email === email);
  if (user && user.password === password) {
    return jwt.sign({ userId: user.id }, 'secret_key');
  }
  throw new Error('Invalid credentials');
}"

{{context_description}} = "Authentication function in Node.js backend"
```

**File upload handler:**
```
{{code_sample}} = "app.post('/upload', (req, res) => {
  const { filename, path } = req.files.file;
  const newPath = '/uploads/' + filename;
  fs.renameSync(path, newPath);
  res.send({ url: newPath });
});"

{{context_description}} = "File upload endpoint in Express application"
{{compliance_requirements}} = "Must validate file types
                                Prevent path traversal
                                Limit file sizes"
```
