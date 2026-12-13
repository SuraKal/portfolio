# Feature-Focused CV & Portfolio Dossier — Multi-Branch Restaurant Management System

> **Implementation Boundary Notice:** Sections **1, 2, 3, and 5** document code **actually implemented and verified in this repository**. Section **4** documents the **Target / External Backend & Deployment Architecture (Django + Docker)** confirmed for the system—no Django, PostgreSQL, Redis, Celery, or Docker configuration files exist inside this frontend repository.

---

## 1. Project Identity & Problem Solved

- **Project Name:** Multi-Branch Restaurant Management System (`restaurant-management-system` in `package.json`; seeded sample organization: `"Gourmet Haven Restaurant Group"` / `"Gourmet Haven Hospitality PLC"`, default currency `ETB` / `Br`, timezone `Africa/Addis_Ababa`)
- **Client:** TMar Restaurants
- **Timeline:** June 2026 – July 2026
- **Live Demo:** None (repository-based)
- **Domain:** Hospitality & Multi-Location Restaurant ERP / POS Operations
- **Real-World Problem & Target Users:** Multi-branch restaurant groups struggle with fragmented point-of-sale, kitchen ticket tracking, inventory, staff scheduling, and head-office finance tools across locations. This application unifies front-of-house ordering, kitchen fulfillment, cashier settlement, recipe costing, procurement, workforce operations, CRM/loyalty, and executive analytics inside a single permission-scoped workspace. It supports **14 distinct operational and management roles**: Organization Owners, System Administrators, Head Office Managers, Operations Managers, Finance Managers, Branch Managers, Chefs, Kitchen Staff, Waiters, Cashiers, Warehouse Staff, Cleaners, Security Staff, and Delivery Drivers (`src/lib/permissions.js`).

---

## 2. Implemented Business Features & User Workflows (Primary Focus)

### A. Navigation, Multi-Branch Scoping & Role-Based Experience
- **Frappe-Style Module Workspaces & Dynamic Sidebar:** `src/lib/navigation.js` organizes operations into 10 permission-filtered module groups (`orders`, `menu`, `inventory`, `purchasing`, `workforce`, `operations`, `finance`, `crm`, `reports`, `admin`), each opening a quick-link workspace via `src/pages/hq/ModuleWorkspace.jsx` (`/hq/workspace/:groupKey`).
- **Branch Switcher & Effective Permissions:** `src/lib/AppContext.jsx` resolves effective permissions dynamically from org-wide roles (`branch_id: null`) and branch-scoped roles matching `activeBranchId`, spanning **63 granular permission keys** across 12 groups (`src/lib/permissions.js`).
- **8 Role-Adaptive Dashboards & Operational Auto-Routing:** `src/pages/hq/Dashboard.jsx` routes single-purpose operational staff directly to their primary screen (`kitchen.view` → `/hq/kitchen`, `shift.open`/`shift.close` → `/hq/cashier`, `order.create` → `/hq/pos`), while managerial and support roles are classified via `classifyDashboard()` (`src/lib/dashboard-roles.js`) into:
  1. `ExecutiveDashboard.jsx` — 14-day revenue/orders/AOV KPIs, revenue trend area chart, branch and payment method bar charts, pending approvals, and audit activity feed.
  2. `BranchManagerDashboard.jsx` — Today's trade, 7-day trend, active orders, and staff on shift.
  3. `FinanceDashboard.jsx` — Revenue vs. collected totals, payment method breakdown, and pending expense approvals.
  4. `OpsDashboard.jsx` — Open alerts, purchase approvals, maintenance, security, and cleaning counts.
  5. `WarehouseDashboard.jsx` — Pending PO receipts, low-stock reorder alerts, and recent stock movements.
  6. `CleanerDashboard.jsx` — Pending, overdue, and in-progress cleaning tasks.
  7. `SecurityDashboard.jsx` — Open, investigating, critical, and resolved security incidents.
  8. `DriverDashboard.jsx` — Delivery order queue and ready-to-dispatch status.
- **Live Action Center & Role Simulator:** `src/lib/LiveCountsContext.jsx` pairs 30s polling with debounced entity subscriptions (`subscribe()`) to drive sidebar badges, `Topbar.jsx` notifications, and `PriorityTasks.jsx`. `src/pages/hq/RoleSimulator.jsx` (`/hq/role-simulator`) lets admins preview navigation and effective permissions for any role without altering stored access.

### B. Order-to-Cash & Kitchen Fulfillment Pipeline (FOH / BOH)
- **POS Ordering (`src/pages/hq/POS.jsx`):** Supports `dine_in`, `takeaway`, and `delivery` order types; table and guest count selection; scheduled/ready-by timestamps; org-wide + branch-specific menu filtering; modifier group selection (`max_select` radio vs. multi-select, `price_delta`, item notes via `ModifierDialog.jsx`); permission-gated discounts (`order.discount`); live "ready to serve" indicator; and `computeTotals()` (`src/lib/orders.js`) handling tax-inclusive/exclusive tax calculation, branch service charge %, and voided-item exclusion. Submitting creates an `Order` (`sent`) and marks the assigned `Table` `occupied`.
- **Kitchen Display System (`src/pages/hq/Kitchen.jsx`):** 3-column Kanban board (`New` / `sent` → `Preparing` / `preparing` → `Ready` / `ready`) powered by `@hello-pangea/dnd` drag-and-drop plus status buttons (`kitchen.advance`), live elapsed ticket timers, modifier/note display, 15s polling, and real-time toast alerts on incoming orders.
- **Waiter Active Orders Board (`src/pages/hq/ActiveOrders.jsx`):** Real-time subscription alerts waiters when orders become `ready`; supports `Mark Served` (`served`), direct payment capture, or `Transfer to Cashier`.
- **Floor & Table Management (`src/pages/hq/Floor.jsx`):** Visual floor plan grouped by `FloorArea` (`round` vs. rectangular tables, capacity, color-coded status: `available`, `occupied`, `reserved`, `cleaning`), live linked order cards on occupied tables, and dialogs (`AreaDialog.jsx`, `TableDialog.jsx`, `AssignOrderDialog.jsx`).
- **Cashier & Tipping (`src/pages/hq/Cashier.jsx`, `src/components/cashier/PaymentDialog.jsx`):** Pending vs. paid check tabs; checkout discount application (amount/percent + reason); payment methods (`cash`, `card`, `telebirr`, `coupon`, `split` defined in `src/lib/orders.js`); cash tendered/change calculation with one-click `"Add change as tip"`; automatic creation of `Payment` and waiter `Tip` records; and automatic release of the occupied `Table` back to `available`.

### C. Menu, Recipe Costing & Inventory / Procurement Lifecycle
- **Menu & 86 Availability (`src/pages/hq/Menu.jsx`):** Category and item CRUD (`org-wide` or branch-scoped), station routing (`kitchen`/`bar`/`dessert`/`none`), modifier group configuration, and instant `86` availability toggling (`menu.availability`).
- **Menu Engineering Matrix (`src/pages/hq/MenuEngineering.jsx`):** Joins paid `Order` items with `MenuItem` and `Recipe` costs (`getMenuEngineering()` in `src/lib/reporting.js`) to classify dishes into **Star**, **Plowhorse**, **Puzzle**, and **Dog** quadrants with interactive scatter matrix, tabular view, and CSV/PDF export.
- **Recipe Costing (`src/pages/hq/Recipes.jsx`):** Maps menu items to ingredient quantities and `waste_pct` via `computeRecipeCost()` (`src/lib/inventory.js`), calculating real-time food cost and margin %.
- **Inventory, Stock Movements & Suppliers (`Inventory.jsx`, `StockMovements.jsx`, `Suppliers.jsx`):** Tracks stock levels, SKUs, reorder points, stock valuation, and typed stock movements (`receive`, `issue`, `transfer_in`, `transfer_out`, `adjust`, `waste`, `count`).
- **Procurement Workflow (`PurchaseRequests.jsx` → `PurchaseOrders.jsx`):** Multi-line purchase request builder (`PR-...`) with approval/rejection (`purchase.approve`), conversion of approved PRs into `PurchaseOrder` drafts (`PO-...`), sending to suppliers, and `"Receive All"` goods receipt that automatically creates `StockMovement` entries (`receive`) and updates `Ingredient.current_stock` and `unit_cost`.

### D. Workforce, Facility Operations & Finance
- **Employees & Waiter Tips (`Employees.jsx`, `EmployeeDetail.jsx`, `TipsManagement.jsx`):** Staff directory with branch/status filters, detail profiles, and aggregated per-waiter tip ledger supporting batch `"Mark paid out"`.
- **Shifts & Attendance (`Shifts.jsx`, `Attendance.jsx`):** Branch shift rostering (`morning`, `afternoon`, `evening`, `night`, `split`, `custom` + status lifecycle) and daily attendance tracking with quick clock-in/out and automatic `hours_worked` calculation.
- **Cleaning, Security & Maintenance (`Cleaning.jsx`, `Security.jsx`, `Maintenance.jsx`):** Two-step cleaning lifecycle (`pending` → `done` → `verified`), categorized security incident reporting/investigation, and asset maintenance request tracking (`MR-...`).
- **Expenses (`Expenses.jsx`):** Expense claim submission (`EXP-...`) across categories (`supplies`, `travel`, `meals`, `equipment`, `utilities`, `maintenance`, `miscellaneous`) with manager/finance approval workflow.

### E. CRM, Loyalty & Reservations
- **Customers (`Customers.jsx`):** Guest directory with search, tier filtering, visit count, total spend, and points balance.
- **Loyalty Program (`Loyalty.jsx`):** Configurable loyalty tiers (`bronze`, `silver`, `gold`, `platinum`) with `min_points`, `points_per_birr`, and `discount_pct`; transaction history (`earn`, `redeem`, `adjust`, `expire`); and manual point adjustments.
- **Reservations (`Reservations.jsx`):** Date/status-filtered bookings (`RES-...`) with source tracking (`phone`, `walk_in`, `online`, `app`), table assignment, and status progression (`pending` → `confirmed` → `seated` → `completed` / `cancelled` / `no_show`).

### F. Reporting, Automated Alerts & Governance
- **Operational Reports & Exports (`Reports.jsx`, `BranchDashboard.jsx`, `BranchComparison.jsx`):** 8 report types (`sales_summary`, `sales_by_item`, `payment_methods`, `order_types`, `expenses`, `inventory_valuation`, `labor`, `reservations`) with preset/custom date ranges, branch filtering, multi-branch revenue/expense/profit/labor comparison charts, and client-side **CSV** (`Blob`) and **PDF** (`jsPDF`) exports.
- **Rule-Based Alerts Engine (`Alerts.jsx`, `src/lib/alerts.js`):** Configurable rules across 7 rule types (`low_stock`, `stockout`, `security_critical`, `cleaning_overdue`, `maintenance_urgent`, `expense_high`, `sales_low`) with on-demand `"Run Checks"` evaluation, deduplication against open alerts, and resolve/dismiss actions.
- **Administration, Approvals, Audit & Auth UI:**
  - `Branches.jsx` & `BranchDetail.jsx`: Multi-branch tax override, service charge %, order prefix, and receipt header/footer configuration.
  - `Users.jsx`: User invitation, org/branch role assignment, and live role permission matrix editing.
  - `Approvals.jsx` & `Audit.jsx`: Approval inbox (writing `AuditLog` entries on approve/reject) and searchable, CSV-exportable audit log.
  - `Settings.jsx`: Organization settings, approval thresholds, and approval rules.
  - Auth UI pages: `Login.jsx`, `Register.jsx` (with 6-digit `InputOTP` verification UI), `ForgotPassword.jsx`, `ResetPassword.jsx`, plus `OAuthConsent.jsx` (present on disk, unrouted in `App.jsx`).

*(42 routed paths are configured in `src/App.jsx`: 4 public auth routes, 37 protected `/hq/*` & `/` routes inside `AppShell`, and a wildcard `PageNotFound` fallback.)*

---

## 3. Actually Implemented Tech Stack & Architecture

- **Frontend Stack (Verified Imports & Config):**
  - **Core & Build:** React `18.2.0`, Vite `8.2.0` (`vite.config.js`), JavaScript/JSX with JS typechecking (`checkJs: true` in `jsconfig.json`) plus TypeScript `.tsx`/`.ts` shadcn/ui primitives (`src/components/ui/*`, `src/hooks/use-toast.ts`). Route-level `React.lazy` + `Suspense` code-splitting (`src/App.jsx`) and Vite `manualChunks` (`vendor-charts`, `vendor-pdf`, `vendor-ui`).
  - **Routing & State:** `react-router-dom` `6.26.0`, React Contexts (`AuthContext`, `AppContext`, `LiveCountsContext`), `@tanstack/react-query` `5.84.1` (`QueryClientProvider`).
  - **Styling & UI Primitives:** Tailwind CSS `3.4.17` + `tailwindcss-animate` (`tailwind.config.js`), Radix UI (`@radix-ui/react-*`), `lucide-react`, `class-variance-authority`, `clsx`, `tailwind-merge`, `cmdk`, `vaul`, `embla-carousel-react`, `input-otp`, `sonner`, `next-themes`, `react-day-picker`, `react-resizable-panels`, `react-hook-form` (in `ui/form.tsx`).
  - **Domain Libraries Actively Used:** `@hello-pangea/dnd` (KDS Kanban), `recharts` (area & bar charts in `RevenueChart.jsx`), `jspdf` (PDF exports in `src/lib/reporting.js`).
  - **Unused Template Dependencies in `package.json`:** `@stripe/react-stripe-js`, `@stripe/stripe-js`, `three`, `react-leaflet`, `zod`, `@hookform/resolvers`, `html2canvas`, `canvas-confetti`, `lodash`, `moment`, `date-fns`, `react-hot-toast`, `react-markdown`, `react-quill-new` are listed in `package.json` but not imported in `src/`.
- **API / Data Readiness:**
  - **Schema Contracts:** `base44/entities/*.jsonc` defines **38 JSON Schema entity models** (`Alert`, `AlertRule`, `ApprovalRequest`, `ApprovalRule`, `Attendance`, `AuditLog`, `Branch`, `CleaningTask`, `Customer`, `Department`, `Employee`, `Expense`, `FloorArea`, `Ingredient`, `LoyaltyTier`, `LoyaltyTransaction`, `MaintenanceRequest`, `MenuCategory`, `MenuItem`, `Notification`, `Order`, `OrganizationSettings`, `Payment`, `Position`, `PurchaseOrder`, `PurchaseRequest`, `Recipe`, `Reservation`, `Role`, `SecurityIncident`, `Shift`, `StockMovement`, `Supplier`, `Table`, `Tip`, `User`, `UserRole`, `Warehouse`).
  - **Decoupled Client Store:** In commit `c3491d9`, proprietary Base44 SDK dependencies were removed and replaced with a standalone in-browser `localStorage` reactive store in `src/api/base44Client.js` (`rms_db_*` keys). It exposes a `Proxy`-based repository API (`filter`, `list`, `get`, `create`, `bulkCreate`, `update`, `delete`, `count`, `subscribe`, `aggregate`) supporting Mongo-like operators (`$in`, `$nin`, `$gte`, `$lte`, `$gt`, `$lt`), field projection, sorting, `dateBucket`/`groupBy` aggregations, and seeded 14-day historical + active operational data.
  - **Auth Stub:** `AuthContext.jsx` and `base44.auth` currently operate against `localStorage` tokens/users (`base44_access_token`, `base44_user`); no HTTP backend or server-side RBAC exists in this repository.

---

## 4. Target / Completing Stack (Django + Docker) — *Not Implemented in This Repo*

To back this frontend in production (aligned with the confirmed target stack: **Django, PostgreSQL, Redis, Celery, Docker**), replace the `localStorage` proxy in `src/api/base44Client.js` with an HTTP + WebSocket adapter communicating with:

- **Backend Core (Python / Django + Django REST Framework):**
  - **`accounts` app:** Custom `User`, `Role`, `UserRole` (nullable `branch` FK for org vs. branch scope), JWT auth (`djangorestframework-simplejwt`), OTP verification & password reset endpoints, Google OAuth2 exchange, and DRF permission classes enforcing all 63 permission keys in `src/lib/permissions.js`.
  - **`tenancy` app:** `OrganizationSettings`, `Branch`, `Department`, `Position`, `ApprovalRule`, `ApprovalRequest`, `AuditLog` (append-only), and `Notification`.
  - **`menu_pos` app:** `MenuCategory`, `MenuItem` (with modifier groups), `FloorArea`, `Table`, `Order`, `OrderItem`, `Payment`, and `Tip`. Transactional checkout (`POST /api/orders/{id}/pay/`) wrapped in `transaction.atomic()` to settle orders, record `Payment` + `Tip`, release `Table` status, and deduct recipe stock.
  - **`inventory` app:** `Warehouse`, `Supplier`, `Ingredient`, `Recipe`, `RecipeIngredient`, `StockMovement`, `PurchaseRequest`, `PurchaseOrder`. Atomic PO receipt (`POST /api/purchase-orders/{id}/receive/`) using `select_for_update()`.
  - **`workforce_ops` app:** `Employee`, `Shift`, `Attendance`, `CleaningTask`, `SecurityIncident`, `MaintenanceRequest`, `Expense`.
  - **`crm` app:** `Customer`, `LoyaltyTier`, `LoyaltyTransaction`, `Reservation`.
  - **`analytics_alerts` app:** `AlertRule`, `Alert`, and SQL/ORM aggregation endpoints (`/api/reports/daily-sales/`, `/api/reports/branch-comparison/`, `/api/reports/menu-engineering/`, `/api/live-counts/`) replacing client-side `.aggregate()` calls.
- **Database, Real-Time & Async Services:**
  - **PostgreSQL:** Primary relational database with row-level locking on inventory/payment writes and indexed reporting columns (`paid_at`, `branch_id`, `status`).
  - **Redis + Django Channels:** Branch-scoped WebSocket rooms pushing live order/ticket/count updates to POS, Kitchen Display, Active Orders, and `LiveCountsContext` (replacing `subscribe()`).
  - **Celery + Celery Beat:** Periodic `AlertRule` evaluation, recurring `CleaningTask` generation, async OTP/password-reset emails, and Telebirr/payment webhook processing.
- **Containerization & Deployment (Docker & Compose Topology):**
  - `nginx` container: Serves the built Vite `dist/` bundle (`try_files $uri /index.html`), reverse-proxies `/api/` and `/ws/` to Django, and terminates TLS.
  - `backend` container: Django + Gunicorn/Uvicorn (ASGI for HTTP + WebSockets).
  - `celery-worker` & `celery-beat` containers: Background jobs and scheduled rule checks.
  - `postgres` & `redis` containers: Named persistent volumes and health checks.
  - **CI/CD:** GitHub Actions running `npm run lint`, `npm run typecheck`, `npm run build`, and `pytest`, followed by Docker image build/push and Compose deployment.

---

## 5. Developer's Specific Contributions (`git log`)

All commits on `main` are authored by **Surafel Kaleab** (`surafelkaleab68@gmail.com`):
1. **`5590742`** (`2026-10-14` — `withbase44dependencies`): Initial commit of **212 files (21,040 insertions)** implementing the 38 entity schemas (`base44/entities/*.jsonc`), 38 HQ/auth pages, 8 role dashboards, 63-key RBAC permission model, and domain logic modules (`orders.js`, `inventory.js`, `reporting.js`, `alerts.js`, `workforce.js`, `crm.js`).
2. **`c3491d9`** (`2026-10-14` — `removedbase44dependencies`): Modified **45 files (+10,535 / -366 lines)** to remove proprietary `@base44/sdk`, `@base44/vite-plugin`, and `nitro` dependencies; implemented the **1,007-line standalone `localStorage` reactive store, query engine, `aggregate()` rollup engine, pub/sub `subscribe()`, and multi-branch seeded dataset** in `src/api/base44Client.js`; added `MenuEngineering.jsx` and `use-toast.ts`; and updated `vite.config.js` and `package.json`.
3. **`8b24d66`** (`2026-12-12` — `chore: lazy-load routes, split vendor chunks, and remove unused MenuEngineeing duplicate`): Added route-level `React.lazy` + `Suspense` code-splitting in `src/App.jsx`, Vite `manualChunks` (`vendor-charts`, `vendor-pdf`, `vendor-ui`) in `vite.config.js`, and removed the unused duplicate `src/pages/hq/MenuEngineeing.jsx`. Verified `npm run lint`, `npm run typecheck`, and `npm run build` all pass with exit code `0`.

---

## 6. Feature-Focused CV Bullet Points

- **Multi-Branch POS & Operations Platform (TMar Restaurants, Jun–Jul 2026):** Built a 37-module restaurant ERP and POS frontend in React 18, Vite, Tailwind CSS, and Radix UI spanning dine-in/takeaway/delivery ordering, drag-and-drop Kitchen Display (`@hello-pangea/dnd`), floor/table management, cashier checkout with waiter tip ledgers, recipe costing, procurement, workforce rostering, and CRM/loyalty.
- **Role-Based Access & Adaptive Dashboards:** Implemented a 63-permission RBAC engine across 14 hospitality roles supporting org-wide vs. branch-scoped role assignments, 8 role-specific dashboards, automatic operational screen routing, and an interactive **Role Simulator** for live permission previewing.
- **Analytics, Menu Engineering & Automated Alerting:** Delivered Recharts revenue/branch comparison dashboards, popularity-vs.-profitability menu engineering quadrants (*Star / Plowhorse / Puzzle / Dog*), a 7-type rule-based alert evaluator, and client-side CSV/PDF (`jsPDF`) exports.
- **API-Ready Data & Performance Architecture:** Decoupled the UI from proprietary BaaS SDKs by building a 1,000+ line reactive repository/aggregation layer (`filter`, `aggregate`, `subscribe`) aligned to 38 JSON entity schemas for integration with a **Django REST Framework, PostgreSQL, Redis, Celery, and Docker** backend, and optimized bundle delivery via `React.lazy` route splitting and Vite `manualChunks`.
