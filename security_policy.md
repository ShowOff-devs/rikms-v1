# RIKMS - Security Policy
Regionwide Integrated Knowledge Management System (RIKMS)

Version: 2.0 (Phase 2 - Development)  
Security Level: Enterprise-Grade  
Stack: Laravel 12 API + Next.js (App Router) + MySQL  
Auth: Sanctum Bearer Tokens (API)  
Scope: Application, API, Data, Infrastructure (baseline)

---

## 1. Purpose

This document defines the security requirements and operational security practices for RIKMS.  
It covers authentication, authorization, data protection, file security, auditing, secure development, and incident response.

---

## 2. Security Objectives

RIKMS must ensure:

1. **Confidentiality** - protect restricted research drafts, user data, and admin/agency actions.
2. **Integrity** - prevent unauthorized modification of research, categories, and governance data.
3. **Availability** - ensure the platform remains resilient and recoverable.
4. **Accountability** - all sensitive actions are attributable to a user identity (audit trail).

---

## 3. Threat Model (Baseline)

### 3.1 Likely Threats
- Account takeover (credential stuffing, weak passwords)
- Unauthorized access to drafts/submissions
- IDOR (Insecure Direct Object Reference) on research IDs
- File leakage (direct URL access to private PDFs)
- Injection (SQL injection, XSS)
- CSRF (less likely for token auth, still relevant for admin panels if cookies appear later)
- Abuse / scraping of public research
- Insider misuse (agency/admin privileges)

### 3.2 Security Posture
- Assume the public internet is hostile
- Validate and authorize every request
- Reduce blast radius via least privilege
- Log critical events for audits

---

## 4. Authentication Policy

### 4.1 Auth Method
- Backend uses **Laravel Sanctum personal access tokens** (Bearer tokens).
- Frontend uses token-based requests to the API.

### 4.2 Token Rules
- Tokens are scoped by **user identity** and enforced by role/policy checks.
- Tokens must be revocable (logout = revoke current token).
- Tokens must have an explicit naming convention (e.g., `web`, `mobile`) for traceability.

### 4.3 Password Policy (Minimum)
- Minimum length: **12 characters**
- Require at least:
  - 1 uppercase
  - 1 lowercase
  - 1 number
  - 1 symbol
- Reject common breached passwords (recommend integration later).
- Rate limit login attempts.

### 4.4 Session & Storage Guidance (Frontend)
Because Bearer tokens in browsers have risk:
- **Preferred enterprise approach**: use short-lived access tokens + refresh tokens in httpOnly cookies (future enhancement).
- **Phase 2 baseline**: Bearer token may be stored in memory or localStorage with best-effort safeguards:
  - never log tokens
  - never expose tokens in URLs
  - clear token on logout
  - auto-redirect on 401

---

## 5. Authorization Policy (RBAC + Policies)

### 5.1 Roles
- **Public**: can view published research only
- **Author**: can create/edit/submit own research
- **Agency**: can review submitted research and publish
- **Admin**: full system control

### 5.2 Enforcement
- Use **middleware** for role gates (`role:author`, `role:agency`, `role:admin`)
- Use **Laravel Policies** for object-level access rules.

### 5.3 Canonical Authorization Rules
- Authors can only modify **their own** research (draft/submitted depending on rules).
- Agencies can only approve/reject research in **submitted** state.
- Public can only read research where `status = published`.
- Admin can manage all records.

### 5.4 IDOR Prevention
- Never trust IDs alone.
- Every read/write endpoint must verify access rights via policy checks:
  - `authorize('view', $research)`
  - `authorize('update', $research)`

---

## 6. Input Validation & Output Encoding

### 6.1 Backend Validation
- All endpoints must use **Form Requests**.
- Reject unexpected fields (use validated payload only).
- Validate JSON fields (keywords) and normalize.

### 6.2 Injection Prevention
- Use Eloquent/Query Builder parameter binding (no raw concatenation).
- Any raw queries must be reviewed and parameterized.

### 6.3 XSS Prevention (Frontend)
- Never dangerously render HTML from user fields (abstract, title).
- Escape output by default (React does).
- Avoid `dangerouslySetInnerHTML` unless sanitized.

---

## 7. File Security Policy (Research PDFs)

### 7.1 Storage Rules
- Store uploaded research files in **private storage** (not public webroot).
  - Example: `storage/app/private/research/...`
- Database stores only:
  - `file_path`, `original_filename`, `mime_type`, `file_size`

### 7.2 Upload Rules
- Allowed type: PDF only
- Validate:
  - mimetype: `application/pdf`
  - extension: `.pdf`
  - max size limit (define config)
- Enforce antivirus scanning (Phase 2: placeholder, Phase 3: integrate ClamAV or cloud scanner).

### 7.3 Download Rules
- No direct storage URL exposure.
- Provide downloads via API endpoint:
  - authenticated OR signed URL (policy decision)
- Increment counters server-side only.
- Throttle downloads per IP/user to prevent abuse.

### 7.4 Sensitive Content
Drafts and submitted research must not be accessible publicly.
Only published research is public.

---

## 8. API Security

### 8.1 CORS
- Allow only trusted origins:
  - local dev: `http://localhost:3000`
  - production: frontend domain(s) only
- Disallow wildcard origins.

### 8.2 Rate Limiting
- Apply rate limits:
  - auth routes: strict (login/register)
  - public search: moderate
  - downloads: strict
- Enable Laravel throttling with custom limiters per route group.

### 8.3 Versioning
- All APIs must be under `/api/v1/`.
- Breaking changes require `/api/v2/`.

### 8.4 Error Handling
- Do not leak stack traces in production.
- Return consistent JSON errors:
  - `{ message, errors? }`
- Log internal error details server-side.

---

## 9. Data Protection

### 9.1 Encryption In Transit
- Enforce HTTPS in production.
- HSTS recommended.

### 9.2 Encryption At Rest
- Database at-rest encryption depends on hosting (managed DB recommended).
- Files stored on disk should be in private volumes.
- Consider encrypting PDF files at rest (optional enterprise enhancement).

### 9.3 Sensitive Data Handling
- Passwords hashed with bcrypt/argon2 (Laravel default).
- Never store plaintext secrets.
- Use `.env` for secrets; never commit `.env`.

---

## 10. Logging & Auditing

### 10.1 What to Log
Log these events with actor identity:
- Login success/failure (without sensitive info)
- Research status transitions:
  - submitted, approved, rejected, published
- File upload/download events (aggregated or event-based)
- Admin CRUD actions
- Permission denials (optional but useful)

### 10.2 Log Hygiene
- Never log passwords or tokens.
- Mask emails if exporting logs externally.

### 10.3 Audit Trail (Recommended Table)
Implement `research_logs` (see DATABASE_DESIGN.md) to support:
- compliance reporting
- investigations
- accountability

---

## 11. Secure Development Lifecycle (SDLC)

### 11.1 Coding Standards
- Follow `.cursorrules`
- Use static analysis where possible:
  - PHPStan/Psalm (backend)
  - ESLint + TypeScript strict (frontend)

### 11.2 Dependency Management
- Pin versions with lockfiles:
  - `composer.lock`
  - `package-lock.json` or `pnpm-lock.yaml`
- Regularly update dependencies.
- Monitor vulnerabilities (GitHub Dependabot recommended).

### 11.3 Secrets Management
- No secrets in repository
- Use environment variables
- Rotate credentials if leaked

---

## 12. Infrastructure Baseline (Production)

Minimum recommendations:
- Reverse proxy: Nginx
- PHP-FPM hardened settings
- Database: managed MySQL with backups
- Object storage (optional): S3-compatible private bucket for PDFs
- Redis for rate limiting/cache (optional but enterprise-recommended)

---

## 13. Backups & Recovery

### 13.1 Backups
- Automated daily DB backups (retain 30 days)
- File storage backups (retain 30 days)
- Test restore process monthly

### 13.2 Disaster Recovery Targets (Recommended)
- RPO: 24 hours (data loss window)
- RTO: 4-8 hours (restore time)

---

## 14. Incident Response

### 14.1 Incident Categories
- Unauthorized access
- Data leak
- Service outage
- Malware upload attempt

### 14.2 Response Steps
1. **Contain** - disable affected tokens/users, block IPs
2. **Assess** - identify scope (logs + audit events)
3. **Eradicate** - patch vulnerability, rotate secrets
4. **Recover** - restore service, validate integrity
5. **Postmortem** - document incident and prevention actions

### 14.3 Disclosure
- Notify stakeholders if user data may be affected.
- Maintain a changelog of security patches.

---

## 15. Compliance & Privacy (Baseline)

- Collect only necessary personal data (name, email, institution).
- If storing IP/user agent for analytics, hash/anonymize where possible.
- Provide data deletion and account deactivation procedures (admin controlled).

---

## 16. Security Roadmap (Enterprise Enhancements)

Planned upgrades:
- Refresh token flow with httpOnly cookies
- SSO integration (SAML/OAuth) for agencies
- Fine-grained permissions (beyond roles)
- File antivirus scanning
- WAF + bot protection for public scraping
- Content moderation / plagiarism checks (optional)
- Centralized audit dashboard

---

END OF DOCUMENT
