# Construction Project Dossier — StructuraCMS (ConstructCMS)

**Client:** Global Construction  
**Role:** Full Stack Developer  
**Timeline:** May 2026 – July 2026  
**Deployment / Artifacts:** Portfolio Screenshots (Private Client Deployment — No Public Live Demo URL)

---

## 1. Project Identity & Problem Solved

- **Project Name & Domain:** **StructuraCMS (ConstructCMS)** — Enterprise Construction Management & Multi-Site Operations ERP.
- **Real-World Problem & Target Users:** Multi-site construction contractors like **Global Construction** often rely on fragmented spreadsheets across tender estimating, WBS cost control, daily site reporting, central/jobsite warehouses, fleet transfers, labor payroll, and executive approvals. StructuraCMS unifies the entire construction lifecycle—from preconstruction bidding and project mobilization through execution, cost control, and closeout—into a single role-scoped web platform serving **17 specialized operational roles** (General Manager, Operational Manager, Project Manager, Bid Manager, Office Engineer, Site Engineer, Site Manager, Main/Site Purchaser, Main/Site Storekeeper, Main/Site HR, Senior Accountant, Senior/Site Finance, and Record Manager).

---

## 2. Implemented Business Features & User Workflows

### A. Granular RBAC, Multi-Scope Isolation & Executive Command Centers
- **17-Role × 13-Module Permission Matrix (`/settings`):** Enforces a strict *Principle of Least Privilege* default (`none`) across 5 clearance levels (`none`, `View`, `Edit`, `Approve`, `Full Control`) and 5 data scopes (`company_wide`, `cross_site`, `central`, `project_scoped`, `site_scoped`). Administrators can update permissions live in the matrix without code redeployment.
- **Route, Hub & Sidebar Isolation (`/group/:groupKey`, `RouteGuard`):** Navigation menus and department hubs automatically hide unauthorized modules; direct URL navigation to restricted modules renders an access-diagnostics screen detailing required vs. assigned clearance.
- **Role-Specific Dashboards & Role Simulator (`/`, `/role-simulator`, `/users`):** Each of the 17 roles loads a dedicated KPI bar and action-widget layout (e.g., `BidBoard`, `ProcurementBoard`, `PayrollBoard`, `InventoryAlerts`, `DailyLogsReview`, `DocumentsReview`, `EmployeesSummary`, `SiteFocus`). Administrators can assign user site scopes in `/users` and verify any role's experience via the Role Simulator.

### B. End-to-End Business Modules & Screen Architecture

1. **Bidding & Tender Estimating (`/bids`)**
   - Tri-mode workspace: Kanban Pipeline Board (`draft` → `submitted` → `approved` → `won`/`lost`), Commercial Register table, and Recharts Win-Loss/Margin analytics.
   - Real-time estimating calculator combining direct costs (materials, labor, equipment, subcontracts), overhead %, target margin %, win probability slider, and tender security bond calculation.
   - **"Mark Won & Hand Off" Wizard:** Converts an awarded tender into a live `Project`, assigns a Project Manager, seeds baseline WBS `BudgetLine` records, and logs an immutable `WorkflowStep` audit entry.

2. **Projects Portfolio, Taxonomy & Mission Control (`/projects`, `/projects/:id`, `/project-categories`, `/group/projects`)**
   - **Portfolio Command Center (`/projects`):** Executive KPI summary bar (contract value, active sites, average progress, field labor), URL-synced multi-category/status/phase filters, and Visual Card Grid / Enterprise Table views.
   - **Hierarchical Project Categories (`/project-categories`):** Two-level category/subcategory management (restricted to General Manager & Operational Manager) with color-coded badges and a linked-projects discovery drawer.
   - **Unified Project Mission Control (`/projects/:id`):** Interactive lifecycle stepper (`Bidding` → `Mobilization` → `Execution` → `Closeout`) and 7-tab workspace (`Overview`, `Sites`, `Budget`, `Site Ops`, `Schedules`, `Documents`, `History`) consolidating all project-scoped records and Recharts allocation charts.

3. **Site Operations & Daily Field Logs (`/site-ops`)**
   - Structured daily field report capture: shift (`day`/`night`), weather/temperature/ground status, trade-level headcount breakdown (masons, steel fixers, carpenters, operators, general labor), equipment utilization, delay root-cause tagging, HSE toolbox talks/safety incident tracking, and PDF/photo attachments.
   - Tri-mode views (Live Feed Cards, High-Density Table, Recharts Labor & Safety Analytics) with role-guarded PM/Site Manager review sign-off and audit history.

4. **Schedules, 3-Week Lookahead & Progress Reports (`/schedules`)**
   - Master milestone timeline with critical-path flagging, a 3-week tactical lookahead planner by trade, and an executive Progress Report generator that aggregates matching `DailyLog` records to compute manpower hours, weather-lost days, and safety incidents.

5. **WBS Budget & Cost Control (`/budget`)**
   - Work Breakdown Structure (WBS) cost-code worksheet (`01` Preliminaries through `08` Contingency) tracking revised budget, committed POs, actual spend, variance, and burn-rate gauges.
   - Supports inter-line budget reallocation (e.g., moving contingency funds with audit justification) and a cross-module disbursements ledger rolling up `FinanceTransaction` and `PayrollRun` spend.

6. **Finance, Progress Billings & Petty Cash (`/finance`)**
   - Tracks project inflows (Client Progress Billings / Interim Payment Certificates — IPCs) and outflows (vendor payments, operating expenses, site petty cash) linked to `project_id`, `site_id`, and `budget_line_id` with live remaining-budget checks.
   - Features cash-flow analytics, budget-impact alerts, attachment previews, and role-guarded ledger posting approvals.

7. **Procurement, Three-Tier Inventory & Inter-Site Fleet Transfers (`/procurement`, `/main-store`, `/site-store`, `/inventory-hub`, `/material-transfers`)**
   - **Procurement (`/procurement`):** 5-stage sequential chain (`submitted` → `verified` by Office Engineer → `ordered` by Main Purchaser → `dispatched` by Main Store → `received` by Site Store) with rejection handling and full handoff timeline.
   - **Main Store (`/main-store`) & Site Store (`/site-store`):** Goods-in receipts, direct site dispatches, crew consumption logging, automated restock requisitions, and surplus `"done using"` release workflows.
   - **Cross-Site Inventory Hub (`/inventory-hub`) & Material Transfers (`/material-transfers`):** Multi-location stock balance matrix comparing the Central Depot against every jobsite, one-click inter-site stock rebalancing, Kanban dispatch stages (`requested` → `staged` → `in_transit` → `transferred`), carrier/gate-pass assignment, goods-inward receipt confirmation crediting destination stock, and printable Gate-Pass Waybills / Bills of Lading.

8. **HR, Workforce Credentials & Multi-Cycle Payroll (`/hr`, `/payroll`)**
   - Workforce roster supporting `monthly`, `daily`, and `contract` compensation models, safety induction & trade certification expiry tracking, and inter-site crew reallocation with audit logging.
   - 3-cycle payroll batching (`monthly`, `daily_15`, `contract`) with chained multi-department sign-off (`submitted` → `reviewed` by Main HR → `posted` by Senior Accountant → `approved` by Senior Finance) and per-line payment tracking.

9. **Document Repository, Analytics & Unified Governance Approvals (`/documents`, `/reports`, `/approvals`)**
   - **Documents (`/documents`):** Auto-incrementing revision versioning per `(title, category, scope, site)`, 30-day expiry alerts, and Record Manager review workflow.
   - **Reports (`/reports`):** Cross-module Recharts analytics covering Budget vs. Actual by project, project status distribution, finance by transaction type, and salaried vs. daily-wage headcount.
   - **Unified Approvals Queue (`/approvals`):** Aggregates pending sign-offs across 6 departments (`Finance`, `Budget`, `Procurement`, `Payroll`, `Bidding`, `Material Transfers`) with cumulative monetary exposure KPIs, SLA age badges, high-value confirmation (> \$50k), multi-select bulk approve/reject actions, and a full decision audit drawer.

---

## 3. Full-Stack Tech Stack & System Architecture

### Frontend Layer
- **Core Framework & Build:** React 18, Vite 8, JavaScript (JSX) + TypeScript UI primitives, path aliases (`@/*`).
- **UI & Design System:** Tailwind CSS 3.4, `tailwindcss-animate`, shadcn/ui (Radix UI primitives), `lucide-react` icons, `input-otp` verification UI, `sonner` / Radix Toast notifications.
- **Routing, State & Data Visualization:** `react-router-dom` v6 (`ProtectedRoute` + `RouteGuard`), React Context (`AuthContext`, `PermissionsProvider`), `@tanstack/react-query` v5, and `recharts` across 12 analytics-enabled operational views, plus browser print styling for Gate-Pass Waybills.

### Backend Core (Python / Django + DRF)
- **Framework & Auth:** Python 3.12, Django 5.x, Django REST Framework (`djangorestframework`), JWT authentication (`djangorestframework-simplejwt`), `django-filter`, and OpenAPI schema generation (`drf-spectacular`).
- **Modular Django Apps & Models:**
  - `accounts_rbac`: `User` (with `cms_role`, `scope_type`, and M2M `assigned_sites`), `Permission` (role × module clearance matrix), OTP & password-reset tokens.
  - `projects`: `Client`, `ProjectCategory`, `Project`, `Site`.
  - `bidding`: `Bid` (cost breakdown, overhead/margin calculation, bond metadata, project handoff link).
  - `budget_finance`: `BudgetLine`, `FinanceTransaction` (IPCs, vendor disbursements, petty cash).
  - `site_ops_schedules`: `DailyLog`, `Schedule`, `ProgressReport`.
  - `procurement_inventory`: `MaterialRequest`, `MainInventory`, `SiteInventory`, `MaterialTransfer`.
  - `hr_payroll`: `Employee`, `PayrollRun`, `PayrollLine`.
  - `documents_workflows`: `Document` (versioned records + expiry tracking), `WorkflowStep` (immutable audit trail across all modules).
- **API & Security Enforcement:**
  - Server-side `ModulePermission` and queryset scoping (`ScopedQuerysetMixin`) enforcing the 17-role × 13-module matrix and site-level row isolation (`company_wide`, `cross_site`, `central`, `project_scoped`, `site_scoped`).
  - Atomic transactional endpoints (`@transaction.atomic` + `SELECT ... FOR UPDATE`) for tender-to-project handoffs, WBS budget reallocations, inter-site inventory rebalancing, goods-inward transfer receipts, multi-cycle payroll generation, and bulk approval execution.

### Database, Cache, Async Jobs & Storage
- **PostgreSQL:** Relational source of truth providing ACID guarantees for financial ledgers, budget transfers, payroll batches, and concurrent stock adjustments, with `JSONField` columns for trade breakdowns, milestone arrays, and worker certifications.
- **Redis:** In-memory cache for the RBAC permission matrix and session/OTP state, plus message broker and result backend for Celery.
- **Celery & Celery Beat:** Asynchronous worker queues handling:
  - Scheduled daily alerts for expiring permits/contracts (`Document`) and safety/trade certifications (`Employee`).
  - SLA breach notifications for overdue items in the Unified Approvals Queue.
  - Background PDF rendering for Progress Reports, IPC vouchers, and Gate-Pass Waybills, plus bulk payroll batch generation.
- **Object Storage:** S3-compatible storage (MinIO in containerized dev / S3 in production) serving pre-signed URLs for blueprints, contracts, and daily site-inspection attachments.

### Containerization & Deployment Topology
- **Docker & Docker Compose Multi-Service Stack:**
  - `frontend`: Multi-stage Node 20 build (`npm run build`) served via `nginx:alpine`, reverse-proxying `/api/` and `/media/` to the backend.
  - `backend`: Python 3.12 + Django + Gunicorn WSGI workers (`collectstatic` + `migrate` entrypoint).
  - `celery_worker` & `celery_beat`: Asynchronous task execution and periodic scheduling containers.
  - `db`: `postgres:16-alpine` with persistent named volume and health checks.
  - `redis`: `redis:7-alpine` broker & cache container.
- **CI/CD:** Automated pipeline running `npm run lint`, `npm run typecheck`, `npm run build`, backend `pytest` + migration checks, and Docker image builds for zero-downtime deployment.

---

## 4. Key Engineering Contributions

- **Full-Stack Delivery (May 2026 – July 2026):** Delivered StructuraCMS end-to-end for **Global Construction** as Full Stack Developer, taking the platform from initial domain modeling and core RBAC architecture through full multi-module expansion and containerized deployment readiness.
- **Enterprise Module Modernization:** Built and upgraded 13 operational modules into tri-mode command centers (tables, Kanban/grid boards, and Recharts analytics), adding hierarchical Project Categories, Project Mission Control (7-tab workspace), WBS-to-Finance ledger integration, Cross-Site Inventory Hub, Fleet Material Transfers, and the Unified Corporate Approvals Queue.
- **Least-Privilege Security Architecture:** Implemented strict role-based route guards (`RouteGuard`), navigation group isolation (`ModuleGroup`), live permission-matrix editing, and an admin Role Simulator supporting rapid verification across all 17 construction roles.

---

## 5. CV Bullet Points (Ready to Copy)

- **Architected and delivered an enterprise Construction Management ERP (React 18, Django/DRF, PostgreSQL, Redis, Celery, Docker) for Global Construction**, unifying 13 operational modules and 21 domain entities across bidding, WBS budgeting, site operations, 3-tier inventory, fleet transfers, HR/payroll, and document control.
- **Engineered a 17-role × 13-module RBAC and multi-scope isolation engine** (`View`/`Edit`/`Approve`/`Full` across company-wide, cross-site, central, project, and site scopes) with live permission-matrix editing, route/hub guards, role-tailored command dashboards, and an interactive Role Simulator.
- **Built cross-module transactional workflows backed by an immutable `WorkflowStep` audit trail**, including tender-to-project handoffs with automated WBS budget seeding, 5-stage procurement chains, 3-cycle payroll runs, inter-site stock rebalancing with printable waybills, and a bulk-action Approvals Queue with SLA/financial exposure analytics.
- **Designed asynchronous processing and containerized deployment infrastructure** leveraging PostgreSQL for ACID financial/inventory integrity, Redis + Celery for scheduled expiry alerts and background PDF/payroll jobs, and Docker Compose (Nginx, Gunicorn, Postgres, Redis, Celery) for reproducible environments.

---

## 6. Portfolio Visuals Checklist

> Add your local screenshots here when publishing to your portfolio site or PDF case study:
- `[Screenshot 1]` Role-Scoped Executive Dashboard & Unified Approvals Queue (`/`, `/approvals`)
- `[Screenshot 2]` Portfolio Command Center & 7-Tab Project Mission Control (`/projects`, `/projects/:id`)
- `[Screenshot 3]` Tender Pipeline Kanban & Estimating Calculator (`/bids`)
- `[Screenshot 4]` WBS Budget Worksheet & Finance Cash-Flow Analytics (`/budget`, `/finance`)
- `[Screenshot 5]` Cross-Site Inventory Balance Matrix & Material Transfer Waybill (`/inventory-hub`, `/material-transfers`)
- `[Screenshot 6]` 17-Role × 13-Module Permission Matrix & Role Simulator (`/settings`, `/role-simulator`)
