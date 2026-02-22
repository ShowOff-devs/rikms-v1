# RIKMS - System Architecture Overview
Regionwide Integrated Knowledge Management System

Version: 2.0 (Phase 2 - Development)
Architecture Level: Enterprise-Grade
Stack: Laravel 12 API + Next.js (App Router) + MySQL

---

# 1. SYSTEM OVERVIEW

RIKMS is a regionwide research management and discovery platform designed to:

- Store research outputs
- Manage submission workflows
- Provide public discovery access
- Enable agency review and publication
- Provide administrative governance

The system follows a decoupled frontend-backend architecture.

---

# 2. HIGH-LEVEL ARCHITECTURE

                    ┌──────────────────────┐
                    │      Web Browser     │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │     Next.js App      │
                    │  (Frontend - SPA)    │
                    └──────────┬───────────┘
                               │ REST API (JSON)
                               ▼
                    ┌──────────────────────┐
                    │    Laravel 12 API    │
                    │  (Business Layer)    │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │       MySQL DB       │
                    └──────────────────────┘

---

# 3. ARCHITECTURAL PRINCIPLES

## 3.1 Separation of Concerns
- Frontend handles UI/UX only
- Backend handles business logic, validation, security
- Database stores normalized relational data

## 3.2 API-First Design
- All business logic exposed via REST endpoints
- Versioned routes: /api/v1/
- JSON-only communication

## 3.3 Scalability-Ready
- Stateless API (token auth)
- Horizontal scaling possible
- Future load balancer compatible
- Cache layer (Redis-ready)

## 3.4 Security-by-Design
- Sanctum token authentication
- Role-based authorization (Policies + Middleware)
- Strict validation via Form Requests
- Secure file storage
- CORS protection
- Rate limiting

---

# 4. SYSTEM MODULES

## 4.1 Public Discovery Module
- Research search
- Category browsing
- Author visibility
- Research detail viewing
- Download tracking

Accessible without authentication.

---

## 4.2 Author Module
- Upload research
- Edit drafts
- Submit for review
- Track status
- View research statistics

Workflow:
Draft -> Submitted -> Published

---

## 4.3 Agency Module
- Review submitted research
- Approve -> Publish
- Reject -> Return to Author
- Monitor agency publications

---

## 4.4 Admin Module
- Manage users
- Manage agencies
- Manage categories
- System analytics
- Governance reporting

---

# 5. ROLE MODEL

| Role     | Capabilities |
|----------|-------------|
| Public   | View published research |
| Author   | Create/edit/submit research |
| Agency   | Review & publish research |
| Admin    | Full system control |

Authorization enforced via:
- Laravel Policies
- Role middleware

---

# 6. DATABASE DESIGN OVERVIEW

Core Entities:

Users
Agencies
Research
Categories
Research_Category (Pivot)

Research Status:
- draft
- submitted
- published

Relationships:
- Author (User) hasMany Research
- Research belongsTo Author
- Research belongsTo Agency (nullable)
- Research belongsToMany Categories

---

# 7. FRONTEND ARCHITECTURE (Next.js)

App Router Structure:

app/
  page.tsx
  search/
  research/
  dashboard/
components/
lib/

Patterns:
- Reusable UI components
- Centralized API client
- TypeScript strict mode
- Protected route wrapper

---

# 8. BACKEND ARCHITECTURE (Laravel)

Structure:

app/
  Http/
    Controllers/Api/V1
    Requests
    Resources
  Services
  Policies
  Models

Patterns:
- Thin Controllers
- Service Layer for business logic
- API Resources for response shape
- Form Requests for validation

---

# 9. SECURITY ARCHITECTURE

Authentication:
- Sanctum Bearer Tokens

Authorization:
- Policy-based access control
- Role middleware

File Protection:
- Stored in private disk
- Authenticated download endpoint
- Download counters incremented safely

Rate Limiting:
- API throttling enabled

---

# 10. FUTURE EXTENSIBILITY

Designed to support:

- AI Recommendation Engine
- Elasticsearch integration
- Microservice extraction (search, analytics)
- Mobile app API reuse
- Regional data federation
- Multi-agency expansion

---

# 11. DEPLOYMENT STRATEGY (FUTURE)

Frontend:
- Vercel / Static hosting

Backend:
- VPS / Cloud (AWS, DigitalOcean, etc.)
- Nginx + PHP-FPM
- MySQL managed instance

Optional:
- Redis cache
- Queue workers
- Supervisor

---

# 12. ENTERPRISE CHARACTERISTICS

✔ API Versioning  
✔ Modular code structure  
✔ Clean separation of layers  
✔ Secure token authentication  
✔ Role-based governance  
✔ Scalable infrastructure-ready  
✔ Maintainable and extensible  

---

# 13. PHASE STRUCTURE

Phase 1:
- Core system foundation
- Public discovery
- Author submission workflow

Phase 2:
- Advanced filtering
- Reporting
- AI recommendations
- Optimization

---

END OF DOCUMENT
