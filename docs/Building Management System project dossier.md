# Rogetco BMS — Verified CV & Portfolio Project Dossier

#### 1. Project Identity & Business Purpose
- **Project Name / Type:** **Rogetco BMS (Building Management System)** — Client contract engagement delivered at **Michot IT Solution** for **Rogetco** (`Kliff-Ventures/Building-Management-System`), built as a full-stack commercial & mixed-use Property Management ERP, Accounting, HR/Payroll, and Building Operations platform.
- **Domain & Problem Solved:** Manages end-to-end operations for a live commercial/mixed-use building (**1 building, 48 units, 45 tenants**), unifying spatial unit inventory, multi-unit leasing, contract-driven billing and late-interest, double-entry general ledger accounting, Ethiopian statutory payroll (**ETB 108,000/month**), HR/shift attendance, facility maintenance, multi-store inventory, and gate/visitor security. Replaces fragmented manual processes with role-scoped desks for executives, contract administrators, finance officers, HR managers, operations supervisors, storekeepers, security personnel, and a dedicated tenant self-service portal (`/portal`).
- **Production / Deployment Status:** Containerized Docker/Nginx production and staging stack (`Dockerfile.backend`, `Dockerfile.frontend`, `docker-compose.prod.yml`, `nginx/default.conf`, `.github/workflows/deploy-vps.yml`), plus cPanel Phusion Passenger WSGI support (`passenger_wsgi.py`, `.github/workflows/deploy-cpanel.yml`). Publicly accessible live demo URL: **https://demo.rogetcobms.online**.

---

#### 2. Verified Tech Stack
- **Frontend:** JavaScript (JSX, ES Modules), **React 18.2**, **Vite 8.2**, **React Router DOM v6**, **TanStack React Query v5**, **Tailwind CSS 3.4**, **Radix UI** (27 `@radix-ui/react-*` primitives), **Lucide React**, **Recharts**, **ExcelJS** (styled multi-sheet `.xlsx` & CWE-1236 formula-sanitized CSV exports in `frontend/src/lib/exportUtils.js`), **React Hook Form**, **Sonner**, **date-fns**, React Contexts (`AuthContext`, `BmsDataContext`, `TenantContext`, `I18nContext`, `PwaInstallContext`), PWA Service Worker + Web Manifest (`frontend/public/sw.js`, `frontend/public/manifest.json`), and `@media print` / `window.print()` printable documents. *(Unused starter packages in `frontend/package.json` such as `@stripe/react-stripe-js`, `three`, `react-leaflet`, `jspdf`, `zod`, and `framer-motion` have 0 imports in `frontend/src`.)*
- **Backend:** **Python 3.11**, **Django (5.2–<6.1)**, **Django REST Framework**, custom `accounts.User` (`AbstractBaseUser`) with DRF **TokenAuthentication** & SessionAuthentication, dual Ethiopian Phone/Email auth backend (`backend/accounts/backends.py`), **Celery 5.4** + **django-celery-beat** (`DatabaseScheduler`, 7 periodic cron jobs) + **django-celery-results**, **Redis 7** (Celery broker; `django.core.cache` is also invoked in `human_resources` tasks/views for attendance cache invalidation, while `CACHES` in `backend/bms_backend/settings.py` uses Django's default backend), **Gunicorn** WSGI.
- **Database & Storage:** **MySQL 8.4** (`docker-compose.yml`) / **MariaDB 10.11 LTS** (`docker-compose.prod.yml`) with `utf8mb4_unicode_ci` & `PyMySQL` (`STRICT_TRANS_TABLES`), plus SQLite fallback for local dev/testing; Django ORM migrations across 18 apps; persistent Docker volumes (`staticfiles`, `media`, `demo_media`) served via Nginx.
- **Integrations & APIs:**
  - **Afro Message SMS Gateway** (`backend/notifications/sms_service.py`): Live HTTP integration with `https://api.afromessage.com/api/send`, Ethiopian MSISDN normalization (`2519...`/`2517...`), custom legacy TLS `HTTPAdapter`, singleton `SmsGatewayConfig` (on/off switch, mock mode, delivery/failure telemetry), and async thread/Celery dispatch.
  - **Email Dispatch:** Django `send_mail` in `backend/notifications/alert_service.py` (console backend by default in `settings.py`).
  - **Ethiopian Banking & Payment Reconciliation (No live payment gateway webhook API):** `billing.PaymentClaim` supports proof-of-payment uploads and Finance verification across `transfer` (CBE, Awash, Dashen, Bank of Abyssinia), `cheque`, `cash`, and `telebirr`; `backend/payroll/cbe_export.py` generates bulk wire transfer schedules (JSON/CSV) across 17 Ethiopian banks.
  - **QR Code Passes:** Visitor invitations (`visitors`) and security asset/material gate passes (`security`).
- **Infrastructure & DevOps:** **Docker** (non-root UID 10001 `bmsuser` backend image, multi-stage Node 22 + Nginx Alpine frontend image), **Docker Compose** (8-service production + isolated `demo-backend` stack), **Nginx** (TLS 1.2/1.3, HSTS, gzip, `/api/` & `/admin/` reverse proxy, SPA fallback), **Certbot** (Let's Encrypt auto-renewal), **GitHub Actions** CI/CD (build/syntax checks, **GHCR** container publishing, SSH/SCP VPS deployment with `/api/health/` verification; plus incremental `lftp` cPanel pipeline), **Django `TestCase`** and **Node.js `node --test`**.

---

#### 3. Architecture, Scale & Complexity Metrics
- **Codebase & Operational Scale:**
  - **18 Django apps:** `accounts`, `core`, `properties`, `leases`, `billing`, `maintenance`, `security`, `human_resources`, `finance`, `payroll`, `recruitment`, `documents`, `performance`, `notifications`, `surveillance`, `visitors`, `commercial`, `inventory`.
  - **106 concrete Django models** (plus 1 abstract `TimeStampedModel` in `core`).
  - **517 unique `/api/` URL patterns** (966 including DRF `.json` format-suffix routes).
  - **30 Django management commands** (idempotent `seed_bms_*` seeders, `setup_production`, `audit_budget_accounts`, `audit_payroll_gl`, `reconcile_gl_from_db`, `auto_generate_cycle_invoices`, etc.).
  - **104 frontend page files**, **310 component files**, **21 frontend API client modules** (`frontend/src/lib/*Api.js`), **122 routes** in `frontend/src/App.jsx`.
  - **Bilingual i18n:** 16 English + 16 Amharic locale JSON files with **12,271 symmetric leaf translation keys** each.
  - **Automated Tests:** **984 backend `test_*` methods** across all 18 Django apps + **11 frontend test files** (**90 unit tests** verified passing `90/90` via `node --test frontend/src/lib/*.test.js`). *(Note: running `billing.tests.test_lease_invoicing_engine` under SQLite `:memory:` hit a `django_celery_beat` `CrontabSchedule` `timezone` `FieldError` in `billing/migrations/0003_sync_late_interest_periodic_task.py`, so the full Django backend suite was not executed during this audit.)*
  - **Live Deployment Scope:** **1 building**, **48 rentable units**, **45 tenants**, and **ETB 108,000 monthly payroll** (with lease billing distributed across multi-month/multi-year contract schedules).
- **Architectural Highlights:**
  - **10-Persona RBAC & Granular Privilege Matrix:** `UserRole` (`admin`, `manager`, `lease_manager`, `finance`, `hr`, `operations`, `store_manager`, `security`, `security_guard`, `tenant`) with JSON-backed `custom_privileges` overrides (`backend/accounts/privileges.py`), DRF object/role permissions, monetary field masking, and frontend `<ProtectedRoute>`, `<ActionGuard>`, and `<RevenueGuard>` boundaries.
  - **Double-Entry General Ledger & Fiscal Locking:** Strict `Debits == Credits` invariant across `JournalEntry`/`JournalEntryLine`, fiscal `AccountingPeriod` close-outs, and automated cross-app GL bridges (`backend/billing/gl_bridge.py`, `backend/payroll/gl_bridge.py`) handling revenue accruals, VAT/WHT splits, late-interest posting, invoice cancellation reversals, and payroll liabilities.
  - **Decimal Financial & Statutory Engines:** Pure-`Decimal` contract pricing, compounded escalation, pro-rata capping, VAT-exempt incremental late-interest accrual, and Ethiopian PAYE/POESSA/overtime payroll calculations.
  - **Background Scheduling & Isolation:** 7 Celery Beat cron jobs (06:00 lease covenants, 07:00 cycle invoicing, 07:05 late-interest accrual, 07:15 vendor bills, 07:30 patrol digest, 23:55 attendance reconciliation, 1st-of-month payroll provisioning) and an isolated `demo-backend` container with separate DB (`rogetco_bms_demo`), Redis DB index, cookie namespace, and `SMS_MOCK_MODE=True`.
  - **Security & Audit Hardening:** Non-root Docker user (`bmsuser`), Nginx TLS 1.2/1.3 + HSTS + `nosniff`, CWE-1236 Excel/CSV formula-injection neutralization, path-traversal checks in `spa_view`, and audit trails (`EmployeeEvent`, `NotificationDispatchLog`, `StockMovement`, `JournalEntry`).

---

#### 4. Core Features & Business Workflows Implemented
- **Spatial Portfolio & Leasing:** 5-level hierarchy (`Organization` -> `Building` -> `Branch` -> `Floor` -> `Unit`), combined multi-unit suites, tenant KYC dossiers (Fayda ID/TIN), contract lifecycles (`active`, `pending`, `expired`, `terminated`, `to_be_sealed`, `sealed`), automated notice letters, and interactive floor plans.
- **Automated Rental Billing, Late-Interest & Claims:** Contract-interval cycle invoicing (`backend/billing/lease_invoicing_engine.py`) with fit-out grace, compounded annual escalations, 15% VAT (inclusive/exclusive) & 2% WHT math; standalone VAT-exempt late-interest engine (`daily`/`monthly`/`flat_once`/`annual` policies in `backend/billing/interest_engine.py`) with executive waiver & GL reversal; and tenant `PaymentClaim` submission/reconciliation.
- **Double-Entry Finance, Procurement & Tax:** Chart of Accounts, manual/auto Journal Entries, Trial Balance, Balance Sheet, Income Statement, Cash Flow, AR/AP aging, Vendor/Contract/PO/AP Bill workflows, departmental OpEx budgets with burn-rate tracking, MoR VAT/WHT tax declarations, and HR/Finance `SalaryStopRequest` clearance.
- **Ethiopian Statutory Payroll & HR Operations:** Date-effective `StatutoryRule` tables (Income Tax Proc. 1395/2025 PAYE brackets, POESSA Proc. 1268/2022 7%/11% pension, Labor Proc. 1156/2019 Art. 68 overtime tiers & 2,200 ETB transport exemption), 5-stage payroll run (`open` -> `calculated` -> `approved` -> `posted` -> `paid`), What-If simulations, multi-bank CBE/telebirr export schedules, 24/7 rotating shifts, biometric attendance with midnight Celery reconciliation, statutory leave, recruitment ATS (applicant-to-employee conversion), and performance appraisals.
- **Facilities, Multi-Store Inventory & Security:** Maintenance `WorkOrder` SLA & equipment schedules, CCTV/NVR surveillance camera & footage logs, multi-warehouse stock/transfers/SIV material exits (`Store`, `StockMovement`), gate checkpoint QR asset scanning, temporary material passes, permanent move-out evacuation clearance letters, floor patrol sweeps, visitor QR pre-registration & watchlist screening, and a dedicated Tenant Self-Service Portal (`/portal/*`).
- **Reporting & Bilingual UX:** Styled multi-sheet Excel & CSV exports, printable `@media print` official letters/payslips/vouchers, Recharts executive dashboards, and live Amharic/English switching (`I18nContext`).

---

#### 5. Developer's Specific Contributions (from `git log` & Team Context)
- **Role, Timeline & Team:** Served as **Lead Full-Stack Developer** at **Michot IT Solution** for client **Rogetco** (**October 5, 2026 – December 11, 2026**), collaborating with a **Project Manager** and a **Tester**. `git shortlog -sn --all` records **1,032 commits**, **100% authored by Surafel Kaleab** (`2026-10`: 253 commits, `2026-11`: 470 commits, `2026-12`: 309 commits) across branches `dev`, `main`, `staging`, and `production`.
- **Base44 Decoupling & Full-Stack Ownership:** Removed initial Base44 SDK dependencies (`d18e5a8`) immediately after the initial commit (`322ebe6`) and architected/built the standalone Django + DRF + MySQL + Celery + Redis backend and React frontend across all 18 domain apps (`feat`: 606 commits, `fix`: 146, `docs`: 141, `refactor`: 43, `chore`: 35, `test`: 9, `style`: 6, `i18n`: 5).
- **Major Owned Modules (by commit scope):** `finance` (211 commits), `hr` (117), `tasks` (56), `security` (45), `payroll` (45), `billing` (32), `tenancy` (28), `leases` (24), `properties` (20), `reports` (16), `inventory` (15), `visitors` (15), plus Docker/Nginx/GHCR VPS CI/CD, Afro Message SMS integration, bilingual i18n, and Phase 19–20 late-interest and GL hardening.

---

#### 6. Transferable Relevance to Property, Rental & Enterprise Systems
- **Property & Rental ERP Fit:** Directly implements commercial/residential property hierarchies, multi-unit lease lifecycles, fit-out grace periods, rent escalations, automated cycle invoicing, overdue interest/waivers, tenant self-service portals, and maintenance/security workflows.
- **Enterprise Financial & Regulatory Engineering:** Demonstrates audit-grade `Decimal` arithmetic, double-entry GL bridges, fiscal period locking, VAT/WHT tax compliance, statutory payroll engines, and multi-stage approval state machines transferable to fintech, SaaS billing, or accounting ERPs.
- **Multi-Role Platforms & Production Operations:** Transfers cleanly to any multi-persona B2B/SaaS platform requiring granular RBAC, role-scoped dashboards, asynchronous Celery/Redis workers, SMS/email notification pipelines, bilingual i18n, and containerized Nginx/Docker Linux VPS CI/CD.

---

#### 7. Ready-to-Use CV & Portfolio Snippets

**1-Paragraph Portfolio Summary**
> As **Lead Full-Stack Developer** at **Michot IT Solution** (Oct 2026 – Dec 2026), I partnered with a Project Manager and QA Tester to architect and deliver **Rogetco BMS** (https://demo.rogetcobms.online), a full-stack Property Management ERP and Building Operations platform for **Rogetco** supporting **1 live building, 48 units, 45 tenants, and ETB 108,000 in monthly payroll**. Using **React 18, Vite, Tailwind CSS, Radix UI, Django, Django REST Framework, MySQL/MariaDB, Redis, and Celery**, I decoupled an initial Base44 prototype and authored all **1,032 commits** across **18 Django apps (106 ORM models, 517 unique API endpoints)** and **104 React pages (122 routes)**—delivering 10-persona RBAC with custom privilege overrides, multi-interval lease invoicing and VAT-exempt late-interest accrual, a double-entry General Ledger with cross-module accounting bridges, an Ethiopian statutory payroll and multi-bank CBE export engine, bilingual Amharic/English i18n (12,271 keys per locale), Afro Message SMS alerts, and Docker/Nginx/GHCR CI/CD pipelines.

**Impact-Driven CV Bullet Points**
- **Architected and delivered a full-stack Property Management ERP** as **Lead Full-Stack Developer** at **Michot IT Solution** for **Rogetco** (**1 building, 48 units, 45 tenants**; live demo: `https://demo.rogetcobms.online`), authoring **1,032 commits** across **18 Django apps (106 models, 517 REST endpoints)** and **104 React 18 pages** in collaboration with a PM and QA Tester.
- **Built a double-entry General Ledger and contract-driven lease billing engine** using `Decimal` arithmetic, fiscal period locking, multi-interval cycle & escalation invoicing, VAT-exempt late-interest accrual with GL reversal waivers, and idempotent cross-module accounting bridges.
- **Engineered an Ethiopian statutory Payroll & HR subsystem** processing **ETB 108,000/month** across progressive PAYE brackets, POESSA 7%/11% pension rules, Labor Proclamation No. 1156/2019 overtime tiers, multi-bank CBE bulk wire schedules, 24/7 shift rosters, and midnight Celery Beat attendance reconciliation.
- **Implemented 10-persona RBAC, security hardening, and bilingual UX** combining DRF token auth, dual phone/email login, per-user JSON privilege overrides, monetary field masking, CWE-1236 formula-sanitized ExcelJS exports, and Amharic/English i18n (**12,271 symmetric keys per locale**).
- **Automated background pipelines and containerized VPS deployments** using **Celery + Redis + Celery Beat** (7 scheduled cron jobs), **Afro Message SMS API** integration with mock-mode telemetry, and **GitHub Actions CI/CD** shipping non-root Docker/Nginx containers via GHCR.

**Reference (For CV / Portfolio Attachment)**
- **Elias Elgaco** — Phone: `+251963999539`

---

#### 8. Needs Human Confirmation
- All core project, deployment, team, scale, title, and reference details have been confirmed (`Michot IT Solution`, `Rogetco`, `Lead Full-Stack Developer`, `Oct 5, 2026 – Dec 11, 2026`, `https://demo.rogetcobms.online`, `1 building / 48 units / 45 tenants`, `ETB 108,000/month payroll`, Reference: `Elias Elgaco, +251963999539`).
- *(Optional minor detail)*: **Elias Elgaco's role/title** and email address, if a job application form requires them alongside his phone number.
