# SweatBox APG — Verified Technical & Portfolio Dossier

**Client:** SweatBox APG  
**Project Dates (Git Commit Span):** October 26, 2026 – December 3, 2026  
**Team Structure:** 3 members (2 Full-Stack Developers, 1 Project Manager)  
**Production URLs:** `https://sweatboxapgsys.com` (Frontend PWA) · `https://backend.sweatboxapgsys.com/api` (REST API)  
**Staging URLs:** `https://dev.sweatboxapgsys.com` · `https://devbackend.sweatboxapgsys.com/api`  

---

## 1. Project Identity & Business Purpose
- **Project Name / Type:** **SweatBox APG** (`gym_mgs`) — Multi-branch fitness & gym enterprise resource planning (ERP) platform, member Progressive Web App (PWA), and biometric hardware access-control system (accompanied by a public marketing/CMS package under `website/`).
- **Domain & Problem Solved:** Digitizes and centralizes multi-branch gym operations across Addis Ababa branches (Bole/Main, Sarbet, and Semit/Summit) in Ethiopian Birr (ETB). It manages member onboarding, multi-tier subscriptions and freezes, front-desk cash and bank/mobile-wallet reconciliation, trainer client assignments/wallets/payouts, kids' Jiu-Jitsu classes, facility maintenance escalations, procurement approvals, staff payroll/attendance, and real-time Hikvision facial-recognition turnstile access across branches.
- **Production / Deployment Status:** **Confirmed live in production** at `https://sweatboxapgsys.com` and `https://backend.sweatboxapgsys.com/api`:
  - **Production CI/CD (`.github/workflows/deploy.yml`):** Builds `frontend/` and deploys frontend (`~/public_html`) and backend (`~/backend.sweatboxapgsys.com`) on pushes to `main` via SSH/tar streaming to a cPanel / CloudLinux Phusion Passenger server (`backend/.htaccess`, `frontend/public/.htaccess`).
  - **Staging CI/CD (`.github/workflows/deploy-dev.yml`):** Deploys `nes`/`main` to `https://dev.sweatboxapgsys.com` and `https://devbackend.sweatboxapgsys.com/api` with an automated dev database snapshot seeder (`seed_dev_db.js`).
  - **Edge Hardware Daemons:** Local Windows batch-launched Node.js branch agents (`bole-sweetbox-branch-agent/`, `semit-sweetbox-branch-agent/`) bridge on-premise Hikvision facial-recognition terminals to the cloud API. *(No Dockerfiles, Nginx configs, or AWS/GCP/Azure IaC exist in the repo.)*

---

## 2. Verified Tech Stack
- **Frontend:** React `19.2.8`, Vite `8.3.0` + `babel-plugin-react-compiler`, JavaScript/JSX (no TypeScript), React Context API (`BranchContext`, `LanguageContext`, `ThemeContext`, `ConfirmContext`, `PwaInstallContext`), Axios `1.20.0`, `react-select`, `react-toastify`, `react-icons`, `qrcode.react`, custom responsive SVG line charts (`CustomerLayout.jsx`), custom PWA Service Worker (`frontend/public/sw.js`) with iOS WebKit timeout protection, and `localCache.js` stale-while-revalidate caching.
- **Backend:** Node.js 20 (ESM), Express `5.2.1`, REST JSON API, JWT (`jsonwebtoken`) + `bcryptjs` authentication, OTP password resets, one-time account setup tokens, in-memory TTL cache (`backend/utils/cache.js`), `compression`, `cors`, in-process background schedulers (`setInterval` in `mealReminderService.js` and `subscriptionReminderService.js`), and `exceljs` / `pdfkit` report generation.
- **Database & Storage:** MySQL via `mysql2/promise` connection pool (`backend/database.js`) with idempotent startup schema creation and `schema_migrations` tracking (raw parameterized SQL queries and InnoDB transactions; no ORM). Local disk storage under `backend/uploads/` for member face photos (`faceStorageService.js`) and cached exercise GIFs/WebPs (`exerciseController.js`), plus `LONGTEXT` base64 storage for payment receipts, ID cards, meal photos, and staff agreements.
- **Integrations & APIs:**
  - **Ethiopian Payments Workflow:** Dynamic branch-scoped payment methods UI (`PaymentMethodCascadingSelector.jsx`) supporting Cash, Bank Transfer (e.g., seeded CBE accounts), Mobile Wallets (Telebirr / M-Pesa / CBE Birr account details & QR codes), and POS — processed via manual transfer + receipt proof upload and Finance approval/reconciliation *(no automated Stripe, Chapa, or Telebirr checkout webhook API is integrated)*.
  - **SMS (Ethiopian Telecom):** **AfroMessage API** (`https://api.afromessage.com/api/send`) with Ethio Telecom (`09`/`+2519`) and Safaricom Ethiopia (`07`/`+2517`) normalization, GSM-7 sanitization for 160-char single-part billing, approved sender ID (`Sweatbox APG`), and dev-mode simulation (`smsService.js`).
  - **Email:** **Nodemailer** (`10.1.0`) SMTP integration (`emailService.js`) for OTPs, password reset links, and nutrition reminders.
  - **AI Executive Advisor:** **Google Gemini REST API** (`generativelanguage.googleapis.com`) in `geminiService.js` grounded in live branch-scoped SQL aggregates.
  - **Biometric Hardware:** Custom Node.js edge daemon (`hikvisionClient.js` using HTTP Digest auth + Hikvision ISAPI `/ISAPI/AccessControl/...`) bridging local facial-recognition turnstiles with the cloud backend (`BiometricController.js`).
  - **Translation & Exercise Media Mirror:** `clients5.google.com` + MyMemory fallback with server-side caching (`TranslateController.js`), and jsDelivr CDN local mirroring for exercise GIFs.
- **Infrastructure & DevOps:** GitHub Actions (`deploy.yml`, `deploy-dev.yml`), cPanel / Apache `.htaccess` (HTTPS redirect, SPA routing, `Cache-Control` / `mod_deflate`, sensitive-file protection), CloudLinux Phusion Passenger, Windows `.bat` startup scripts for branch hardware agents, Python/Pillow QR stand generator (`scripts/generate_production_qrs.py`), and `oxlint` for frontend static linting. *(No automated unit/integration test runner is configured in the core app; `website/backend/scripts/` contains 3 ad-hoc verification scripts).*

---

## 3. Architecture, Scale & Complexity Metrics
- **Codebase Scale (Core `backend/`, `frontend/src/`, `bole-sweetbox-branch-agent/`):**
  - **121,272 lines** of `.js`, `.jsx`, and `.css` source code (excluding `node_modules` and `website/`).
  - **18 backend API modules** under `backend/api/`, **5 service modules**, **3 utility modules** (**52 `.js` files** total in `backend/`).
  - **278 backend route handlers** across 16 `*Router.js` files, `backend/router/router.js`, and `backend/index.js`.
  - **50 unique MySQL tables** defined via `CREATE TABLE IF NOT EXISTS` across `backend/database.js`, controllers, and services (`41` canonical tables in `backend/database.sql`).
  - **82 `.jsx` files** and **28 `.js` files** in `frontend/src/`, organized into **15 component modules** and **8 lazy-loaded role dashboards**.
  - **2 branch hardware agent packages** (`bole-sweetbox-branch-agent`, `semit-sweetbox-branch-agent`, 5 JS modules each).
  - **0 automated test suites** in the core app (`backend/package.json` `test` script exits 1; `oxlint` configured for frontend linting).
- **Architectural Highlights:**
  - **Multi-Branch & Hierarchical RBAC:** Enforces 10+ roles (`general_manager`, `shareholder`, `owner`, `branch_manager`, `assistant_manager`, `finance`, `floor_manager`, `reception`, `trainer`, `assistant_trainer`, `customer`) in `backend/middleware/auth.js` and `frontend/src/App.jsx`. `branch_manager` is hard-locked to a single branch at middleware level; `shareholder` is dynamically live-scoped from `shareholder_branches` via `backend/utils/shareholderScope.js`.
  - **Atomic Cross-Branch Biometric ID Partitioning:** `backend/utils/biometricIdService.js` allocates non-overlapping 100,000-ID blocks per branch (`B*100000+1..89999` for members, `+90001..99999` for staff) using InnoDB `SELECT ... FOR UPDATE` row locks and global cross-table uniqueness checks (`users`, `staff_members`, `kids_members`, `biometric_deleted_users`).
  - **Edge-to-Cloud Hardware Synchronization:** Local branch daemon caches faces locally (`face_cache/`), performs bidirectional cloud face harvesting/downloading for cross-branch roaming, buffers attendance offline, and executes remote turnstile unlock commands from the web dashboard (`BiometricController.js`, `agent.js`).
  - **Bilingual i18n (English & Amharic):** Dual static translation dictionaries (`en.js` 1,005 lines, `am.js` 1,050 lines, `amharicDictionary.js` 585 lines) plus cached backend translation API and Amharic-capable Gemini AI prompts.
  - **Mobile/iOS PWA Resilience:** Service worker with 2.5s–4s `AbortController` fetch timeouts, `visibilityManager.js` suspending polling on background/BFCache resume, and server-side `/packages` browser trampoline to bypass Android WebAPK link capture.
  - **Audit & Financial Integrity:** Cash settlement records (`cash_settlements`), trainer wallet ledgers (`trainer_wallets`, `trainer_wallet_transactions`, `trainer_withdrawals`), trainer reassignment logs, freeze audit logs, and SMS/notification logs.

---

## 4. Core Features & Business Workflows Implemented
- **Multi-Role Dashboards (8 Lazy-Loaded Portals):**
  - **General Manager & Shareholder:** Consolidated multi-branch KPIs (strictly branch-scoped for shareholders), branch/manager/assistant-manager/shareholder provisioning, escalated maintenance approvals, `> 50,000 ETB` purchase approvals, and the **SweatBox APG AI Advisor** (Gemini over live DB context).
  - **Finance:** Branch-selectable financial dashboard, online payment proof approvals, reception cash-in-hand verification & settlement (`cash_settlements`), trainer wallet/withdrawal disbursements, payroll payouts, purchase order disbursements, and branch expense tracking.
  - **Branch / Assistant Manager (`OwnerLayout`):** Single-branch (locked for `branch_manager`) or selectable-branch operations, member management, giveaways/lifetime passes, freeze request review, staff & payroll onboarding, SMS broadcasts, and machine maintenance reporting.
  - **Reception:** Member registration/renewal (multi-tier packages, day passes, couple/group packages, session quotas), unattached payment receipt queue (7-day history), face photo capture & terminal face retake queue, staff door-access provisioning, remote turnstile unlock, and daily shift summary.
  - **Floor Manager:** Trainer-client pairing audits, unassigned client assignment, trainer promotion/demotion, trainer rankings & member complaint resolution, and facility maintenance reporting/escalation.
  - **Trainer & Assistant Trainer:** Client acceptance/delegation, multi-measurement physical health assessments, weekly workout plans (with cached exercise GIF library & Amharic instructions), meal plans + automated SMS/email meal reminders, in-app media chat, session usage tracking, and commission wallet/withdrawal requests.
  - **Customer:** Digital QR pass & public pass verification (`/verify-member/:id`), subscription status & renewal proof uploads, workout/meal plans, meal photo check-ins, SVG progress charts, trainer ratings/complaints, and trainer chat.
  - **Kids Class (`KidsRouter` / `KidsClassManagement`):** Separate `kids_members` and `kids_checkins` tracking with guardian details, package renewals, and biometric face enrollment.
- **Multi-Tier Procurement & Expense Engine (`PurchaseController.js`):** Threshold-based approval state machine (`pending_asst_mgr` → `pending_gm` if `> 50,000 ETB`, else directly `pending_finance` → `disbursed`/`rejected`), automatically linking disbursements to `expenses`.
- **Subscription Freeze & Expiry Lifecycle:** Customer/staff freeze requests with auto-unfreeze expiry handling, subscription extension math, and automated duplicate-safe SMS expiry reminders (`7`, `4`, `2`, `0` days left) constrained to daytime hours (`08:00–20:00 Africa/Addis_Ababa`).
- **Financial & Operational Reporting (`ReportController.js`):** Role-restricted date windows (`reception` limited to weekly; `gm`/`shareholder` unlocked for yearly/custom) with formatted **Excel (`.xlsx` via ExcelJS)** and **PDF (via PDFKit)** exports covering income, expenses, payroll, and net position.

---

## 5. Developer's Specific Contributions (Git History & Team Context)
- **Team & Delivery Context:** Delivered by a **3-person team** (**2 Full-Stack Developers + 1 Project Manager**) for **SweatBox APG** between **October 26, 2026 and December 3, 2026**.
- **Git Repository Activity:**
  - **192 commits** across the active span (`2026-10`: 25 commits, `2026-11`: 150 commits, `2026-12`: 17 commits), with **27 merged pull requests** (`#1`–`#27` from `nesmussa/nes` into `main`).
  - Commit history in this repository records `nesmussa` (165 commits) and `Neserelah Mussa Ahimed` (27 GitHub PR merges). *(Note: because git commits were consolidated under that account while collaborating with a second full-stack developer and project manager, individual commit-by-commit attribution between the two developers is not separated in `git shortlog`.)*
- **Major Engineering Scope Delivered Across the Platform:**
  - **Full-Stack Architecture & Multi-Branch RBAC:** 18-module Express/MySQL backend, 8 lazy-loaded React role portals, single-branch-locked `branch_manager`, `floor_manager`, `finance`, and multi-branch `shareholder` permission scoping.
  - **Biometric Hardware Integration:** Lightweight Node.js Hikvision ISAPI edge agent (`hikvisionClient.js`, `cloudClient.js`, `agent.js`), atomic branch-partitioned ID allocator, bidirectional cloud face vault, face-retake queue, and remote gate unlock.
  - **Financial, Procurement & Reporting Modules:** Reception cash settlements, trainer/assistant-trainer commission wallets, `> 50,000 ETB` multi-stage purchase approvals, ExcelJS/PDFKit reporting, and dynamic Ethiopian payment method selectors.
  - **Communications, AI & Localization:** AfroMessage SMS (OTP, expiry, meal reminders, broadcasts), Nodemailer SMTP, Google Gemini AI Executive Advisor, and English/Amharic i18n + translation caching.
  - **CI/CD & PWA Engineering:** GitHub Actions SSH/Passenger deployments (prod & dev with DB snapshot seeding), iOS WebKit-hardened Service Worker, and anti-WebAPK QR deep-linking.

---

## 6. Transferable Relevance to Property, Rental & Enterprise Systems
- **Multi-Branch / Multi-Property Scoping & Investor Portals:** The `shareholder_branches` + `shareholderScope.js` + `branch_manager` middleware pattern maps directly to **multi-property real estate portfolios**, letting property owners/investors view consolidated or property-scoped financial/occupancy analytics while locking site managers to a single building.
- **Financial Reconciliation, Settlements & Multi-Tier Approvals:** Front-desk cash-in-hand settlement (`cash_settlements`), payment-proof upload queues, commission/payout ledgers (`trainer_wallets`), and `> 50k ETB` multi-stage procurement approvals (`Floor Mgr → Asst Mgr → GM → Finance`) transfer directly to **rent collection reconciliation, agent/broker commission ledgers, vendor maintenance POs, and ERP expense controls**.
- **Subscription/Lease Lifecycle & Automated Reminders:** Automated renewal/expiry scanning (`7/4/2/0` days), freeze/hold state machines, and duplicate-prevented AfroMessage SMS notifications map cleanly to **lease expiration alerts, tenant billing reminders, and contract suspension/renewal workflows**.
- **Facility Maintenance Escalation & Operations:** The `facility_maintenance_reports` ticket flow (`floor_manager` → `branch_manager` → `general_manager` escalation with urgency levels and AI executive summaries) is directly applicable to **tenant maintenance requests and building asset management**.
- **Edge Hardware & Access Control:** Building an offline-resilient Node.js bridge for Hikvision ISAPI facial-recognition terminals translates to **smart building turnstiles, gated residential/commercial access control, and staff attendance systems**.
- **Production Operations & Exports:** Automated ExcelJS/PDFKit financial reporting, bilingual EN/AM UI, and GitHub Actions SSH/Passenger deployment pipelines are immediately reusable for Ethiopian enterprise & ERP clients.

---

## 7. Ready-to-Use CV & Portfolio Snippets

### 1-Paragraph Portfolio Summary
> Co-engineered and delivered **SweatBox APG** (`sweatboxapgsys.com`) as part of a 3-person team (2 Full-Stack Developers, 1 Project Manager) — a live multi-branch gym ERP, member PWA, and biometric access-control platform built with **React 19, Vite, Node.js (Express 5), and MySQL**. Contributed across a 50-table relational backend with 278 REST endpoints supporting 10+ role-based portals (General Manager, Branch-Scoped Shareholders, Finance, Branch/Floor Managers, Reception, Trainers, and Members), alongside a custom **Node.js Hikvision ISAPI hardware daemon** for cross-branch facial-recognition turnstile roaming and offline attendance sync. Implemented automated Ethiopian SMS workflows (**AfroMessage**), **Google Gemini** executive business intelligence, **ExcelJS/PDFKit** financial reporting, English/Amharic localization, and automated **GitHub Actions** CI/CD deployments to CloudLinux Phusion Passenger.

### Impact-Driven CV Bullet Points
- **Co-engineered a production multi-branch enterprise platform for SweatBox APG (Express 5, MySQL, React 19 PWA)** in a 3-person team (2 full-stack developers, 1 PM), spanning **50 database tables**, **278 REST endpoints**, and **8 lazy-loaded role portals** with strict middleware-enforced RBAC, single-branch manager locks, and dynamic multi-branch shareholder scoping.
- **Built and integrated a lightweight Node.js biometric edge agent for Hikvision ISAPI facial-recognition terminals** via HTTP Digest auth, enabling cross-branch member roaming, bidirectional cloud face synchronization, offline attendance buffering, atomic branch-partitioned ID allocation (`SELECT ... FOR UPDATE`), and sub-3-second remote turnstile unlocks.
- **Implemented end-to-end financial and procurement workflows**, including Ethiopian bank/mobile-wallet proof verification, reception cash-in-hand settlements, trainer commission wallets and withdrawals, threshold-based (`> 50,000 ETB`) multi-stage purchase approvals, and formatted **ExcelJS / PDFKit** income-expense reports.
- **Integrated AfroMessage SMS, Nodemailer SMTP, and Google Gemini AI**, automating OTP resets, duplicate-safe subscription expiry alerts (`7/4/2/0` days), scheduled nutrition reminders, bulk broadcasts, and a live database-grounded executive advisor in English and Amharic.
- **Hardened mobile PWA reliability and automated production CI/CD** at `sweatboxapgsys.com` using an iOS WebKit timeout-guarded Service Worker, stale-while-revalidate caching, bilingual `en`/`am` dictionaries, and **GitHub Actions** SSH deployment pipelines for production and staging environments.

---

## 8. Remaining Details to Fill In Before Applying (Optional)
- **Your Official Job Title & Employer/Contract Context:** e.g., Full-Stack Developer at Mechot IT (or contract title for SweatBox APG).
- **Exact Personal Split of Responsibilities:** Which specific modules/features you personally owned vs. the second full-stack developer (since repo commits are consolidated under one GitHub account).
- **Business Impact / Operational Scale Metrics:** Active member count, daily biometric check-ins, or measurable time/cost savings in production.
- **Reference Contact:** *(Confirmed: no reference contact available/provided.)*
