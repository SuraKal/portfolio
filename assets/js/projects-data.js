window.PORTFOLIO_PROJECTS = [
  {
    slug: "building-management-system",
    title: "Building Management System",
    subtitle: "Comprehensive Property, Rental, Real Estate & Building Operations Management System (PMS) with Double-Entry Accounting, Telebirr/Bank Collection Workflows, Facility Maintenance, and Role-Based Dashboards.",
    category: "system",
    categoryLabel: "Internal System",
    hasDossier: true,
    client: "Rogetco (via Michot IT Solution)",
    role: "Lead Full-Stack Developer (with PM & QA Tester)",
    timeline: "Oct 2026 - Dec 2026",
    status: "Production & Live Demo",
    liveUrl: "https://demo.rogetcobms.online",
    image: "assets/images/projects/bms.png",
    tags: ["PMS", "Rental ERP", "Accounting", "Facility Ops"],
    metrics: [
      { value: "18 / 106", label: "Django Apps & Models" },
      { value: "517", label: "Unique REST Endpoints" },
      { value: "104", label: "React Pages (122 Routes)" },
      { value: "10 Roles", label: "Owner, Manager & Tenant Desks" }
    ],
    overview:
      "Designed and built from scratch for Rogetco to run end-to-end commercial and mixed-use building operations (1 live building, 48 rentable units, 45 active tenants, and ETB 208,000/month payroll). Commercial buildings, condominiums, and multi-unit properties often rely on disconnected spreadsheets for property registration, lease contracts, rental collections, outstanding balances, maintenance requests, and general ledger accounting—creating revenue leakage, delayed invoicing, and poor visibility for owners, managers, and tenants.",
    solution:
      "Replaced initial prototype scaffolding in close collaboration with a Project Manager and QA Tester to architect a scalable, production-grade Property & Rental Management System using React 18, Vite, Tailwind CSS, Django, Django REST Framework, MySQL/MariaDB, Redis, and Celery. The platform unifies spatial property & unit registration, multi-unit leasing, automated invoicing and late-interest accrual, Telebirr and Ethiopian bank payment claim reconciliation, double-entry property accounting, facility maintenance work orders, 10-persona RBAC with audit trails, bilingual English/Amharic UI, and a dedicated Tenant Self-Service Portal (/portal).",
    features: [
      {
        title: "Property Registration, Ownership & Unit Management",
        description: "Models a 5-level spatial & ownership hierarchy (Organization, Building, Branch, Floor, Unit) supporting individual and combined multi-unit suites, interactive floor plans, occupancy status tracking, and structured unit inventories across 48 commercial/mixed-use spaces."
      },
      {
        title: "Rental Contracts, Tenant & Owner Management",
        description: "Manages tenant KYC dossiers (Fayda ID / TIN), multi-unit leasing, full contract lifecycles (active, pending, expired, terminated, to_be_sealed, sealed), automated notice and move-out clearance letters, and owner/executive oversight."
      },
      {
        title: "Rental Invoicing, Receipts & Outstanding Balances",
        description: "Contract-interval billing engine with fit-out grace periods, compounded annual escalations, 15% VAT & 3% WHT math, standalone VAT-exempt late-interest accrual (daily, monthly, flat, annual) with executive waivers, printable receipts/vouchers, and live AR aging & balance tracking."
      },
      {
        title: "Telebirr & Local Bank Payment Reconciliation",
        description: "Tenant PaymentClaim workflow supporting proof-of-payment uploads and finance verification across Telebirr, Commercial Bank of Ethiopia (CBE), Awash Bank, Dashen Bank, Bank of Abyssinia, cheque, and cash—plus bulk wire schedule exports across 17 Ethiopian banks."
      },
      {
        title: "Double-Entry Property Accounting & Regulatory Reporting",
        description: "Strict Debits == Credits General Ledger, Chart of Accounts, automated cross-app GL bridges, fiscal period locking, Trial Balance, Income Statement, Balance Sheet, Cash Flow, departmental OpEx budgets, and MoR VAT/WHT institutional tax declarations."
      },
      {
        title: "Facility, Maintenance & Service Management",
        description: "Tracks tenant and internal maintenance WorkOrders with SLA monitoring, preventive equipment schedules, CCTV/NVR surveillance logs, multi-store spare-parts/SIV inventory, QR visitor pre-registration with watchlist screening, and gate asset passes."
      },
      {
        title: "Role-Specific Dashboards & Tenant Portal",
        description: "Tailored command dashboards for property owners/executives, property & lease managers, finance officers, HR managers, operations supervisors, storekeepers, and security staff, paired with a self-service Tenant Portal (/portal) for invoices, claims, and service requests."
      },
      {
        title: "Authentication, 10-Persona RBAC & Audit Logs",
        description: "Dual Ethiopian Phone/Email authentication, DRF token & session auth, 10-persona RBAC with per-user JSON custom_privileges overrides, monetary field masking, CWE-1236 formula-sanitized exports, and immutable audit trails (JournalEntry, EmployeeEvent, StockMovement, NotificationDispatchLog)."
      },
      {
        title: "Ethiopian Statutory Payroll, Bilingual UX & SMS Alerts",
        description: "Date-effective PAYE brackets (Proc. 1395/2025), POESSA 7%/11% pension, overtime rules, 24/7 rotating shifts, live English/Amharic switching (12,271 symmetric keys per locale), and Afro Message SMS gateway integration for payment and operational alerts."
      }
    ],
    architecture: [
      {
        layer: "Frontend Architecture & Dashboards",
        items: [
          "React 18.2 & Vite 8.2 SPA with PWA Service Worker",
          "React Router DOM v6 (122 routes) & Role/Action/Revenue Guards",
          "TanStack React Query v5 & Contexts (Auth, BMS, Tenant, I18n)",
          "Tailwind CSS 3.4, Radix UI (27 primitives), Recharts & ExcelJS",
          "Bilingual English / Amharic UI (12,271 keys per locale) & print layouts"
        ]
      },
      {
        layer: "Backend, Accounting & Async Workers",
        items: [
          "Python 3.11, Django 5.2 & Django REST Framework (517 API endpoints)",
          "18 modular domain apps & 106 ORM models with Decimal financial math",
          "Dual Ethiopian Phone/Email auth + 10-persona RBAC privilege engine",
          "Celery 5.4 + Celery Beat (7 automated billing, interest, patrol & payroll crons)",
          "Redis 7 message broker & Gunicorn WSGI application server"
        ]
      },
      {
        layer: "Database, Cloud Infra & Integrations",
        items: [
          "MySQL 8.4 / MariaDB 10.11 LTS (utf8mb4, STRICT_TRANS_TABLES)",
          "8-service Docker Compose production stack + isolated demo-backend",
          "Nginx reverse proxy with TLS 1.2/1.3, HSTS, gzip & path-traversal protection",
          "GitHub Actions CI/CD -> GHCR container registry -> VPS & cPanel WSGI",
          "Afro Message SMS API + Telebirr & Ethiopian bank reconciliation workflows"
        ]
      }
    ],
    stack: [
      "Property Management (PMS)",
      "Rental & Lease ERP",
      "React 18",
      "Vite",
      "Tailwind CSS",
      "Radix UI",
      "Django",
      "DRF",
      "Python",
      "MySQL / MariaDB",
      "Celery & Redis",
      "Docker & Nginx",
      "GitHub Actions CI/CD",
      "Telebirr & Bank Workflows",
      "Double-Entry GL",
      "RBAC & Audit Logs",
      "Bilingual EN/AM"
    ],
    contributions: [
      {
        title: "End-to-End Property & Rental Platform From Scratch",
        detail: "Replaced early prototype scaffolding and authored all 1,032 commits across 18 Django apps (106 models, 517 API endpoints) and 104 React pages—covering property/unit registration, leasing lifecycles, facility work orders, security, and tenant self-service."
      },
      {
        title: "Rental Collections, Accounting & Ethiopian Payment Workflows",
        detail: "Engineered pure-Decimal contract invoicing, rent escalations, late-interest accrual/waivers, double-entry General Ledger bridges, MoR VAT/WHT tax declarations, and Telebirr + Ethiopian banking (CBE, Awash, Dashen, Abyssinia) payment claim verification."
      },
      {
        title: "Multi-Role Dashboards, RBAC Security & Auditability",
        detail: "Implemented 10 role-scoped dashboards (owners, managers, finance, HR, operations, security, tenants) with JSON privilege overrides, dual phone/email auth, monetary masking, CWE-1236 export sanitization, and 984 backend + 90 frontend tests."
      },
      {
        title: "Production Deployment & Cross-Functional Delivery",
        detail: "Containerized the 8-service Docker/Nginx/MySQL/Redis/Celery stack with GitHub Actions CI/CD to VPS and cPanel, working closely with the Project Manager and QA Tester across staging, UAT, and live production operations."
      }
    ],
    galleryCategories: [
      {
        id: "executive",
        label: "Executive & Ops",
        summary: "Role-scoped command desks for the General Manager and Operations Supervisor uniting executive approvals, capital health, SLA maintenance escalations, and building-wide risk radar."
      },
      {
        id: "leasing-finance",
        label: "Leasing & Finance",
        summary: "Dedicated Lease Manager and Finance Officer workspaces governing vacant unit pipelines, 90-day renewal tracking, contract cycle invoicing, payables, tax rules, and double-entry General Ledger accounting."
      },
      {
        id: "hr",
        label: "HR & Workforce",
        summary: "People operations and 24-hour shift attendance tracking built around Ethiopian Labor Proclamation No. 1156/2019 statutory leave governance, rotating rosters, and departure salary-stop clearances."
      },
      {
        id: "security-facilities",
        label: "Security & Facilities",
        summary: "Physical perimeter, multi-branch spare-parts inventory, daily 07:30 floor lock audits, guard checkpoints, and QR-stickered asset/tool gate control."
      },
      {
        id: "tenant",
        label: "Tenant Portal",
        summary: "Self-service Tenant Portal giving occupants real-time visibility into their leased unit, tenure milestones, billing cycles, payment claim uploads, repair reporting, and QR gate passes."
      }
    ],
    gallery: [
      {
        category: "executive",
        role: "General Manager",
        title: "General Manager Executive Dashboard",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 192812.png",
        caption: "Cross-module executive cockpit surfacing urgent approvals (85,000 ETB budget allocation, statutory leave reviews, and departure salary-stop clearances) alongside live KPIs for occupancy rate, monthly rent collected vs. expected, budget burn rate, and overdue SLA tickets.",
        highlights: ["Needs Your Attention triage", "Occupancy & Rent Collected KPIs", "Budget burn & SLA radar"]
      },
      {
        category: "executive",
        role: "General Manager",
        title: "Financial Health & Capital Oversight",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 192833.png",
        caption: "Fiscal-year capital control view tracking Cash Inflow (195,000 ETB), Outflow (70,000 ETB), Net Cash Flow (125,000 ETB), and 49% budget utilization, with one-click executive approval for HVAC maintenance budgets, exit clearances, overdue payables (1,258,500 ETB), and certified payroll batches.",
        highlights: ["FY cash flow pulse", "One-click budget & payroll sign-off", "Overdue payables exposure"]
      },
      {
        category: "executive",
        role: "General Manager",
        title: "Operations & Facilities Oversight",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 192857.png",
        caption: "Executive exception feed consolidating SLA-escalated maintenance work orders (Unit 831 overdue leaks), tenant security material exit passes (#REQ-144-02) with direct Approve/Reject controls, and floor security incident escalations (#SEC-2026-B019).",
        highlights: ["SLA escalation alerts", "Material gate-pass approval", "Security incident inspection"]
      },
      {
        category: "executive",
        role: "Operations Supervisor",
        title: "Operations & Facilities Command Desk",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193306.png",
        caption: "Branch-scoped supervisor desk for Semay Tower (89 Units, 22 Floors) displaying active shift supervisor status, critical SLA breaches, security escalations with one-click Work Order conversion, flagged floor-sweep door lock issues, and pending outbound cargo exits.",
        highlights: ["Branch-scoped ops queue", "Escalation-to-WorkOrder link", "Patrol & exit clearance desk"]
      },
      {
        category: "leasing-finance",
        role: "Lease Manager",
        title: "Lease Management Cockpit",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 192939.png",
        caption: "Contract administration cockpit combining a 90-day / 30-day Lease Expiry & Renewal Radar, Vacant Space Pipeline (75 available units representing 3,094,000 ETB/mo capacity with instant + Lease actions), spatial padlock tracking, and Excel (.xlsx) desk exports.",
        highlights: ["Lease Expiry Radar", "Vacant Space Pipeline", "Notice templates & Excel export"]
      },
      {
        category: "leasing-finance",
        role: "Lease Manager",
        title: "Tenancy & Leasing Module Hub",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 192955.png",
        caption: "Structured 8-module directory organizing Tenant Profiles, Active/Historical Leases, dynamic Notice Letter Templates, Document Vault & Addenda, Invoices, Automated Contract Invoicing, Payment Claims, and Official Landlord Remittance Payment Methods.",
        highlights: ["8-module leasing directory", "Dynamic letter variable templates", "Remittance & claim governance"]
      },
      {
        category: "leasing-finance",
        role: "Finance Officer",
        title: "Finance Operations Dashboard",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193025.png",
        caption: "Real-time financial radar comparing Rent Collected vs. Demand (195,000 / 1,511,243 ETB), Overdue Payables (650,500 ETB across 16 vendor bills), live COA cash balances (1000/1010/1020), and segmented queues for inflow claims, maintenance PRs, expenses, and exit clearances.",
        highlights: ["Rent vs. Demand tracking", "Payables Radar & Outflow", "Inflow claims & PR review"]
      },
      {
        category: "leasing-finance",
        role: "Finance Officer",
        title: "Finance & Double-Entry Accounting Hub",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193039.png",
        caption: "12-module accounting hub linking Financial Overview, Accounts Payable, Vendors & Contractors, Expenses, Building Budgets, Payroll Runs, Income & Expenses (NOI/P&L), General Ledger, VAT/WHT Tax Management, Payment Methods, Ethiopian Statutory Rules, and Salary Stop Clearances.",
        highlights: ["General Ledger & P&L (NOI)", "VAT/WHT & Statutory Rules", "Payroll & Salary Stop clearance"]
      },
      {
        category: "hr",
        role: "General Manager / HR",
        title: "Attendance & Time Tracking Hub",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 192921.png",
        caption: "Live 24-hour shift attendance hub featuring a real-time clock, roster coverage KPIs (5/20 scheduled, active on duty, completed shifts, pending/late), department-grouped punch controls, automated Reconcile Day trigger, 24h archives, and monthly attendance rollups.",
        highlights: ["Live 24-hour shift tracker", "Department punch roster", "Daily reconciliation engine"]
      },
      {
        category: "hr",
        role: "HR Manager",
        title: "HR Operations & Workforce Cockpit",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193213.png",
        caption: "Workforce cockpit tracking KYC-verified headcount (19 Active, 84% KYC), shift coverage, Ethiopian Labor Proclamation No. 1156/2019 statutory leave review queue (with inline Approve/Decline actions), and department staffing quotas against targets.",
        highlights: ["Proc. 1156/2019 leave queue", "KYC verification tracking", "Department staffing quotas"]
      },
      {
        category: "hr",
        role: "HR Manager",
        title: "Human Resources Module Hub",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193224.png",
        caption: "Centralized people workspace connecting HR Overview, rotating 24/7 Shift Roster, Attendance logs, Employee records & profiles, Departments, Leave Requests, and cross-module Salary Stop Requests initiating payroll freezes upon employee departure.",
        highlights: ["Rotating Shift Roster", "Employee & Dept directory", "Departure Salary Stop bridge"]
      },
      {
        category: "security-facilities",
        role: "Operations Supervisor",
        title: "Patrols, Alerts & Security Problems",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193329.png",
        caption: "Daily 07:30 floor lock compliance monitor tracking 22 building levels (Basement B3 through Floor 18) with an 86% lock compliance score, missed-floor drilldowns, guard mismatch alerts, active security problems, and an interactive Floor Patrol Inspection Launcher.",
        highlights: ["07:30 Patrol Compliance digest", "22-floor interactive checklist", "Unlocked door escalation"]
      },
      {
        category: "security-facilities",
        role: "Operations Supervisor",
        title: "Building Gates & Guard Roster",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193342.png",
        caption: "Perimeter control board managing physical checkpoints (Main Lobby Gate, Basement Parking Barrier, North Cargo & Loading Bay), guard post allocations, understaffed checkpoint warnings, and branch-wide security coverage metrics.",
        highlights: ["Physical gate checkpoints", "Understaffed post alerts", "Live guard post assignments"]
      },
      {
        category: "security-facilities",
        role: "Operations Supervisor",
        title: "Material Catalog & Stock Inventory",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193359.png",
        caption: "Multi-branch inventory control managing 54 SKUs (ETB 602,900.00 total valuation) across depots with a Low Stock Radar (6 alerts), immutable StockMovement bin cards, inter-branch transfer requests, SIV material exits, replenishment PRs, and Excel exports.",
        highlights: ["Multi-depot SKU valuation", "Low Stock Radar & PRs", "StockMovement bin cards & SIV"]
      },
      {
        category: "security-facilities",
        role: "Security Guard",
        title: "Security Guard Gate Desk",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193426.png",
        caption: "Checkpoint operations console with QR & barcode scanner supporting outbound exit passes (EXT-...), temporary tool passes (TMP-...), and staff device stickers (BMS-AST-...), alongside carrier verification, overdue tool alerts, and floor-by-floor patrol triggers.",
        highlights: ["QR & pass code scanner", "Outbound cargo checkout", "Overdue contractor tool alerts"]
      },
      {
        category: "security-facilities",
        role: "Security Guard",
        title: "Staff Devices & QR Asset Passports",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193451.png",
        caption: "Gate asset registry pairing staff identity (name, unit, phone, Fayda ID, photo) with device brand, model, and serial number to generate printable BMS-AST-... QR stickers for rapid gate entry and exit verification.",
        highlights: ["Fayda ID & serial binding", "Printable QR asset stickers", "Saved staff device registry"]
      },
      {
        category: "tenant",
        role: "Tenant",
        title: "Tenant Self-Service Portal Overview",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193529.png",
        caption: "Dedicated tenant workspace (Unit 831 · Michot It Solution) surfacing outstanding dues (0.00 ETB), active lease status, open maintenance issues, active material gate passes, meeting room bookings, QR device passports, and move-out surrender clearance.",
        highlights: ["Live dues & lease summary", "Pay Rent & Upload Slip CTA", "Repairs, passes & amenities"]
      },
      {
        category: "tenant",
        role: "Tenant",
        title: "Tenant Lease Agreement & Billing Schedule",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193541.png",
        caption: "Transparent contract dossier detailing demised suite specs (95 m2, Floor 8), monthly base rent (65,000 ETB at 684 ETB/m2), quarterly billing cycle (195,000 ETB), 60-day renewal notice covenant timeline (40% elapsed), escrow security deposit (130,000 ETB), and printable lease dossier.",
        highlights: ["Contract tenure progress bar", "Statutory notice milestones", "Escrow & tranche breakdown"]
      },
      {
        category: "tenant",
        role: "Tenant",
        title: "Tenant Payments, Invoices & Claim Proofs",
        image: "assets/images/projects/BMS/Screenshot 2026-12-13 193600.png",
        caption: "Tenant billing ledger tracking total invoiced (195,000 ETB), outstanding dues (0 ETB), submitted payment claims, status filters (All, Unpaid, Overdue, Paid), quarterly invoice records, and the + Submit Payment Proof workflow for Telebirr and bank transfer slips.",
        highlights: ["Invoice status ledger", "Submitted proofs & receipts", "Payment proof upload flow"]
      }
    ]
  },
  {
    slug: "sweatbox-apg",
    title: "SweatBox APG",
    subtitle: "Multi-branch fitness & gym ERP platform, member Progressive Web App (PWA), and Hikvision facial-recognition turnstile access-control system.",
    category: "system",
    categoryLabel: "Internal System",
    hasDossier: true,
    client: "SweatBox APG",
    role: "Full-Stack Developer (Team of 3)",
    timeline: "Oct 2026 - Dec 2026",
    status: "Live Production PWA & ERP",
    liveUrl: "https://sweatboxapgsys.com",
    image: "assets/images/projects/SweatBox/Thumbnail.png",
    tags: ["Multi-Branch ERP", "React 19 PWA", "Express & MySQL", "Biometrics"],
    metrics: [
      { value: "50", label: "MySQL Relational Tables" },
      { value: "278", label: "Backend REST Endpoints" },
      { value: "8", label: "Lazy-Loaded Role Portals" },
      { value: "3 Branches", label: "Biometric Roaming Access" }
    ],
    overview:
      "Multi-branch fitness operations across Addis Ababa (Bole/Main, Sarbet, and Semit/Summit) require tight synchronization between front-desk onboarding, subscription renewals and freezes, cash and bank/mobile-wallet reconciliation, trainer commission wallets, facility maintenance, staff payroll, and physical turnstile entry across branches.",
    solution:
      "Co-engineered a live production full-stack platform (https://sweatboxapgsys.com) in a 3-person team (2 Full-Stack Developers, 1 Project Manager) powered by React 19, Vite 8, Node.js 20, Express 5, and MySQL, paired with on-premise Node.js Hikvision ISAPI edge agents, AfroMessage SMS alerts, Nodemailer SMTP, Google Gemini AI executive insights, bilingual English/Amharic UI, and GitHub Actions CI/CD to CloudLinux Phusion Passenger.",
    features: [
      {
        title: "8 Lazy-Loaded Role Portals & Multi-Branch RBAC",
        description: "Middleware-enforced permissions across 10+ roles (General Manager, dynamic branch-scoped Shareholders, branch-locked Branch Managers, Finance, Floor Manager, Reception, Trainers, Assistant Trainers, Members, and Kids Class management)."
      },
      {
        title: "Hikvision Biometric Turnstiles & Edge Hardware Agent",
        description: "Node.js ISAPI hardware daemons bridge on-premise facial-recognition terminals to the cloud API with HTTP Digest auth, offline attendance buffering, bidirectional face vault roaming, atomic 100,000-ID branch block partitioning (SELECT ... FOR UPDATE), and sub-3-second remote gate unlocks."
      },
      {
        title: "Ethiopian Payment Reconciliation, Cash & Trainer Wallets",
        description: "Dynamic branch-scoped payment method selector supporting Cash, CBE bank transfer, Telebirr, M-Pesa, CBE Birr, and POS receipt proof uploads verified by Finance—alongside reception cash_settlements and trainer commission wallets/withdrawals."
      },
      {
        title: "Subscription Freezes, Renewals & AfroMessage SMS",
        description: "Manages multi-tier packages, day passes, couple/group plans, customer/staff freeze state machines with extension math, and automated daytime (08:00-20:00) subscription expiry reminders (7/4/2/0 days) and meal reminders via AfroMessage SMS and Nodemailer."
      },
      {
        title: "Facility Maintenance Escalations & >50k Procurement",
        description: "Routes facility_maintenance_reports from floor managers through branch and general managers with urgency tracking, and enforces threshold-based purchase approvals requiring General Manager sign-off above 50,000 ETB before Finance disbursement."
      },
      {
        title: "Google Gemini AI Advisor, Bilingual PWA & Exports",
        description: "Provides a live SQL-grounded Gemini AI business advisor in English and Amharic, an iOS WebKit-hardened PWA Service Worker, digital QR member passes with public verification, and role-scoped ExcelJS (.xlsx) and PDFKit financial reports."
      }
    ],
    architecture: [
      {
        layer: "Frontend & Mobile PWA",
        items: [
          "React 19.2 & Vite 8.3 with babel-plugin-react-compiler",
          "React Context API (Branch, Language, Theme, Confirm, PWA Install)",
          "iOS WebKit timeout-guarded Service Worker & stale-while-revalidate caching",
          "Bilingual English / Amharic dictionaries, qrcode.react & SVG progress charts"
        ]
      },
      {
        layer: "Backend API & Biometric Edge Agents",
        items: [
          "Node.js 20 (ESM) & Express 5.2 across 18 API modules (278 route handlers)",
          "JWT + bcryptjs auth, OTP password resets & in-memory TTL caching",
          "ExcelJS & PDFKit financial reporting + scheduled SMS/meal reminders",
          "On-premise Node.js Hikvision ISAPI agents for Bole & Semit turnstiles"
        ]
      },
      {
        layer: "Database, Integrations & CI/CD",
        items: [
          "MySQL (mysql2/promise, 50 tables, InnoDB row locks & schema_migrations)",
          "AfroMessage SMS API, Nodemailer SMTP & Google Gemini REST API",
          "GitHub Actions CI/CD (deploy.yml & deploy-dev.yml) with dev DB snapshot seeding",
          "CloudLinux Phusion Passenger & cPanel Apache .htaccess production hosting"
        ]
      }
    ],
    stack: [
      "React 19 PWA",
      "Vite 8",
      "Node.js 20",
      "Express 5",
      "MySQL",
      "Hikvision ISAPI",
      "Multi-Branch RBAC",
      "AfroMessage SMS",
      "Google Gemini AI",
      "ExcelJS & PDFKit",
      "GitHub Actions CI/CD",
      "Bilingual EN/AM"
    ],
    contributions: [
      {
        title: "Full-Stack Multi-Branch ERP & 8 Role Portals",
        detail: "Co-engineered the 18-module Express/MySQL backend (50 tables, 278 endpoints) and 8 lazy-loaded React 19 portals with branch-locked managers, dynamic shareholder branch scoping, and audit-logged financial workflows."
      },
      {
        title: "Biometric Turnstile Edge Integration",
        detail: "Built and integrated the Node.js Hikvision ISAPI edge agent with atomic branch-partitioned ID allocation, bidirectional cloud face synchronization, offline attendance buffering, and remote gate unlocking."
      },
      {
        title: "Payments, AI Advisor, Bilingual PWA & CI/CD",
        detail: "Delivered Ethiopian bank/Telebirr receipt reconciliation, reception cash settlements, >50,000 ETB procurement approvals, ExcelJS/PDFKit financial reporting, AfroMessage SMS, Gemini AI executive advisor, and automated GitHub Actions prod/staging deployments."
      }
    ],
    galleryCategories: [
      {
        id: "executive",
        label: "Executive & Shareholder",
        summary: "Branch-scoped Shareholder and General Manager workspaces combining the SQL-grounded Gemini 2.5 Flash AI Advisor, branch revenue/member analytics, expense tracking, >50,000 ETB purchase approvals, and escalated facility maintenance authorizations."
      },
      {
        id: "floor-reception",
        label: "Floor Ops & Reception",
        summary: "Day-to-day branch supervision and front-desk gate control covering member retention tracking, trainer promotion & quality rankings, cash drawer management, face-retake queues, and sub-3-second remote Hikvision turnstile unlocks."
      },
      {
        id: "trainer",
        label: "Trainer Portal",
        summary: "Personal coach workspace linking assigned member rosters, net commission wallets (ETB), weekly hypertrophy/strength routine builders, 2400-kcal meal planners with AfroMessage SMS reminders, and assistant trainer delegation contracts."
      },
      {
        id: "member-portal",
        label: "Member PWA & Auth",
        summary: "Bilingual English/Amharic Progressive Web App for members featuring dual phone/email sign-in, multi-service subscription tracking (Gym, Jiu-Jitsu, PT), weekly workout splits, animated exercise GIF form loops, and rest timers."
      }
    ],
    gallery: [
      {
        category: "executive",
        role: "Shareholder",
        title: "SweatBox APG AI Advisor (Gemini 2.5 Flash)",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195514.png",
        caption: "Database-grounded Google Gemini executive advisor embedded in the Shareholder portal, pre-wired with live SQL prompts for Today's & Monthly Revenue, Multi-Branch Comparisons, Urgent Maintenance, and Active Trainers Roster with bilingual EN/AM support.",
        highlights: ["Gemini 2.5 Flash BI", "Live SQL branch context", "Bilingual EN/AM prompts"]
      },
      {
        category: "executive",
        role: "Shareholder",
        title: "Branch Shareholder Overview (Bole Operations)",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195527.png",
        caption: "Branch-scoped executive intelligence view for SweatBox APG Bole (BR-MAIN) tracking monthly revenue (833,977.00 ETB), total members (683 / 303 active subscriptions), branch trainers (5), daily biometric check-ins, and GM-escalated maintenance alerts.",
        highlights: ["Branch-scoped KPIs", "833,977 ETB monthly revenue", "Escalated maintenance alerts"]
      },
      {
        category: "executive",
        role: "Shareholder",
        title: "Branch Expenses & Petty Cash Ledger",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195544.png",
        caption: "Branch spending ledger tracking period, daily, and monthly expenses in ETB with category/date filters, vendor attribution, payment method references, uploaded receipt proof inspection, and + Register New Expense controls.",
        highlights: ["Period & daily spend KPIs", "Vendor & receipt proof logs", "Branch-scoped filtering"]
      },
      {
        category: "executive",
        role: "Shareholder / GM",
        title: "Threshold Purchase Approvals (> 50,000 ETB)",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195559.png",
        caption: "Multi-stage procurement approval workflow (e.g., PR#4 Commercial Treadmill AC Inverter Motor & Belt at ETB 84,000) automatically escalating requisitions above 50,000 ETB through Assistant Manager and General Manager sign-off before Finance payout.",
        highlights: ["50,000 ETB escalation threshold", "Multi-stage PR audit trail", "Disbursed payout tracking"]
      },
      {
        category: "executive",
        role: "Shareholder / GM",
        title: "Maintenance Escalations & Branch Reports",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195613.png",
        caption: "Executive facility oversight console reviewing branch-manager escalations (#8 Q4 Locker Room Renovation & Ventilation Upgrade with contractor quotes, urgency levels, and Take GM Action authorization controls).",
        highlights: ["Facility escalation workflow", "Contractor quote notes", "GM budget authorization"]
      },
      {
        category: "floor-reception",
        role: "Floor Manager",
        title: "Floor Pulse & Membership Expiration Tracker",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195756.png",
        caption: "Real-time floor operations cockpit surfacing 271 active passes, 412 expired, 33 expiring within 7 days, 10 paired vs. 673 unassigned members, coaching staff counts, facility hygiene score (5/5.0), and searchable biometric member directory.",
        highlights: ["Live pass & expiry pulse", "Coach pairing queue", "Hygiene & facility counters"]
      },
      {
        category: "floor-reception",
        role: "Floor Manager",
        title: "Trainer Roster & Promotion Governance",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195807.png",
        caption: "Coaching governance desk displaying Assistant and Main Personal Trainers with client load, assistant drill counts, 30-day checkups, and one-click promotion/demotion authority.",
        highlights: ["Assistant vs. Main PT tiers", "Client load & drill metrics", "Role promotion controls"]
      },
      {
        category: "floor-reception",
        role: "Floor Manager",
        title: "Coach Rankings & Member Quality Center",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195849.png",
        caption: "Trainer quality leaderboard grading coaches across Overall Rating, Neatness/Hygiene (5/5), Punctuality Index (5/5), and Guidance/Technique alongside active client counts, customer reviews, and the Member Complaints Center.",
        highlights: ["Coach quality leaderboard", "Hygiene & punctuality index", "Customer reviews & complaints"]
      },
      {
        category: "floor-reception",
        role: "Reception",
        title: "Front Desk, Cash Drawer & Remote Door Control",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 200034.png",
        caption: "Reception desk featuring live Drawer Cash totals, instant Open Door remote Hikvision turnstile unlock, Face Retake biometric queue, unattached payment receipts, Kids Class, Staff Door Access, and 683 filterable member records.",
        highlights: ["Remote turnstile Open Door", "Face Retake biometric queue", "Cash drawer & Kids Class"]
      },
      {
        category: "trainer",
        role: "Trainer",
        title: "Assigned Clients & Commission Wallet",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195637.png",
        caption: "Coach management console displaying available net commission balance (ETB 200,000.00), assigned client list with remaining workout sessions (9/10 Left), expiry countdowns, biometric status, check-in actions, and direct client chat.",
        highlights: ["ETB commission wallet", "Session quota & expiry tracking", "Assessments & check-ins"]
      },
      {
        category: "trainer",
        role: "Trainer",
        title: "Weekly Workout Routine Builder",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195646.png",
        caption: "Structured workout routine creator allowing trainers to assign titled programs (Hypertrophy & Strength Program), progressive overload instructions, and day-by-day Monday-Sunday exercise schedules per client.",
        highlights: ["7-day split scheduler", "Client-targeted programs", "Progressive overload notes"]
      },
      {
        category: "trainer",
        role: "Trainer",
        title: "Meal & Nutrition Plan + AfroMessage SMS",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195700.png",
        caption: "Nutrition planning workspace configuring daily target calories (2400 kcal), meal breakdowns (Monday Breakfast), client food photo proof inspection, and instant Send SMS / Send Reminder Now triggers via AfroMessage.",
        highlights: ["2400 kcal macro planner", "Client food photo proofs", "AfroMessage SMS reminders"]
      },
      {
        category: "trainer",
        role: "Trainer",
        title: "Assign Assistant Trainer & Delegations",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195722.png",
        caption: "Trainer delegation ledger tracking active/completed delegations (7), Permanent Monthly (ETB 4,500/mo) vs. Per-Session (300 Birr/session) agreements, session counting, routine readiness flags, and Revoke controls.",
        highlights: ["Per-session & monthly splits", "Automated session counting", "Delegation status & revoke"]
      },
      {
        category: "member-portal",
        role: "Public / PWA",
        title: "Bilingual Smart Member & Staff Portal Sign-In",
        image: "assets/images/projects/SweatBox/Thumbnail.png",
        caption: "Dark-mode PWA entry screen offering Phone/Email sign-in, customer self-registration, light/dark theme switching, live English/Amharic toggle, public branch package pricing preview, and one-tap Install App PWA prompt.",
        highlights: ["Phone & Email auth", "EN / Amharic live toggle", "Installable PWA entry"]
      },
      {
        category: "member-portal",
        role: "Member",
        title: "Member Journey & Multi-Service Subscriptions",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195910.png",
        caption: "Member PWA overview consolidating live validity across multiple memberships—Gym & Spa Access, MatBlazers Jiu-Jitsu (Bole & Summit Included · 53 Days Remaining), and Personal Coach (7 Sessions Remaining)—with direct trainer chat.",
        highlights: ["Multi-branch & class validity", "PT session counter", "End subscription & renewals"]
      },
      {
        category: "member-portal",
        role: "Member",
        title: "Member Personalized Training (Today's Drills)",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195935.png",
        caption: "Daily workout view filtering Today's scheduled exercises (Lever Seated Hip Abduction · 3 Sets · 10 Reps · 60s Rest) with access to the locally mirrored Exercise GIF Library and interactive View GIF & Timer launch.",
        highlights: ["Today's workout focus", "Mirrored Exercise GIFs", "Set / Rep / Rest badges"]
      },
      {
        category: "member-portal",
        role: "Member",
        title: "Complete Weekly Training Split",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195946.png",
        caption: "All-days routine overview (9 Exercises Scheduled across Monday through Sunday) rendering anatomical drill cards with day tags, drill ordering, set/rep targets, and quick GIF timer previews.",
        highlights: ["7-day drill overview", "Anatomical form cards", "Structured drill order"]
      },
      {
        category: "member-portal",
        role: "Member",
        title: "Interactive Exercise Form Loop & Rest Timer",
        image: "assets/images/projects/SweatBox/Screenshot 2026-12-13 195959.png",
        caption: "Focused exercise modal pairing the animated Form Loop visual with target Sets (3), Reps (10), Target Rest (60s), and a built-in Rest Interval Timer (1:00 countdown) for real-time gym floor execution.",
        highlights: ["Animated Form Loop GIF", "Built-in Rest Interval Timer", "Mobile-ready gym modal"]
      }
    ]
  },
  {
    slug: "construction-management-system",
    title: "Construction Management System",
    subtitle: "StructuraCMS — Enterprise Construction, Multi-Site Property & Operations ERP unifying project registration, WBS budgeting, invoicing/IPCs, 3-tier inventory, payroll, and 17-role governance.",
    category: "system",
    categoryLabel: "Internal System",
    hasDossier: true,
    client: "Global Construction",
    role: "Full Stack Developer (Team of 3)",
    timeline: "May 2026 - Jul 2026",
    status: "Live Production ERP",
    liveUrl: "https://globalconstructionerp.com/",
    image: "assets/images/projects/Construction System/Thumbnail.png",
    tags: ["ERP", "Payroll", "Inventory", "RBAC"],
    metrics: [
      { value: "17 x 13", label: "Role x Module RBAC Matrix" },
      { value: "5", label: "Clearance & Data Scopes" },
      { value: "21", label: "Domain Entities" },
      { value: "12", label: "Recharts Analytics Views" }
    ],
    overview:
      "Multi-site construction contractors often rely on fragmented spreadsheets across tender estimating, site and project registration, WBS cost control, progress billings, central and jobsite warehouses, fleet transfers, labor payroll, and executive sign-offs. StructuraCMS unifies the entire construction and facility delivery lifecycle—from preconstruction bidding and mobilization through execution, financial control, and closeout.",
    solution:
      "Designed and delivered an enterprise role-scoped full-stack ERP (React 18, Vite, Django/DRF, PostgreSQL, Redis, Celery, Docker) enforcing a strict Principle of Least Privilege default across 17 specialized operational roles (General Manager, Operational Manager, Project Manager, Bid Manager, Site Engineer, Storekeepers, HR, Senior Accountant, Finance, and Record Manager) and 5 row-level data scopes.",
    features: [
      {
        title: "17-Role x 13-Module RBAC & Role Simulator",
        description: "Live-editable permission matrix (/settings) across 5 clearance levels (none, View, Edit, Approve, Full Control) and 5 data scopes (company-wide, cross-site, central, project-scoped, site-scoped), paired with RouteGuard diagnostics and an interactive Role Simulator."
      },
      {
        title: "Project Registration, Categories & 7-Tab Mission Control",
        description: "Portfolio Command Center (/projects), hierarchical project categories, and a 7-tab unified Mission Control (/projects/:id) tracking lifecycle stages (Bidding, Mobilization, Execution, Closeout), sites, budgets, site ops, schedules, documents, and audit history."
      },
      {
        title: "Financial Reporting, Progress Billings (IPCs) & WBS Control",
        description: "Work Breakdown Structure cost-code worksheets (01 Preliminaries to 08 Contingency) tracking revised budgets, PO commitments, Client Progress Billings / Interim Payment Certificates (IPCs), vendor disbursements, petty cash, and live remaining-budget checks."
      },
      {
        title: "Daily Site Ops, Maintenance & 3-Week Lookahead",
        description: "Structured daily field logs (shift, weather, trade headcount, equipment utilization, HSE incidents), critical-path schedules with 3-week tactical lookaheads, and aggregated executive progress reports."
      },
      {
        title: "5-Stage Procurement & 3-Tier Inventory Transfers",
        description: "Sequential procurement chain (submitted -> verified -> ordered -> dispatched -> received), Central Depot vs. Site Store stock matrices, one-click inter-site rebalancing, Kanban fleet transfers, and printable Gate-Pass Waybills."
      },
      {
        title: "Unified Corporate Approvals Queue, Payroll & Document Control",
        description: "Aggregates pending sign-offs across 6 departments with SLA age badges and >$50k high-value confirmation, 3-cycle payroll batches (monthly, daily-15, contract), safety certification expiry alerts, and versioned document control."
      }
    ],
    architecture: [
      {
        layer: "Frontend Architecture & Dashboards",
        items: [
          "React 18 & Vite 8 with Tailwind CSS 3.4 & shadcn/ui (Radix UI)",
          "React Router DOM v6 (ProtectedRoute + RouteGuard) & Role Simulator",
          "TanStack React Query v5 & PermissionsProvider context",
          "Recharts analytics across 12 views + printable Gate-Pass Waybills"
        ]
      },
      {
        layer: "Backend Core & Security",
        items: [
          "Python 3.12, Django 5.x & Django REST Framework + SimpleJWT",
          "8 modular Django apps with server-side ModulePermission & ScopedQuerysetMixin",
          "@transaction.atomic + SELECT FOR UPDATE for financial & stock integrity",
          "Immutable WorkflowStep audit trail & OpenAPI schema via drf-spectacular"
        ]
      },
      {
        layer: "Database, Cloud Infra & Async Jobs",
        items: [
          "PostgreSQL 16 (ACID financial ledgers, budget transfers & JSONField specs)",
          "Redis 7 cache & Celery + Celery Beat (expiry alerts, SLA checks, PDF jobs)",
          "S3-compatible / MinIO object storage with pre-signed document URLs",
          "Docker Compose (Nginx, Gunicorn, Postgres, Redis, Celery) + CI/CD checks"
        ]
      }
    ],
    stack: ["React 18", "Vite", "Tailwind CSS", "shadcn/ui", "Django", "DRF", "PostgreSQL", "Redis", "Celery", "Docker", "RBAC & Audit Logs"],
    contributions: [
      {
        title: "End-to-End Multi-Module Delivery",
        detail: "Built and upgraded 13 operational modules into tri-mode command centers (tables, Kanban/grid boards, and Recharts analytics), including the 7-tab Project Mission Control and WBS-to-Finance ledger integration."
      },
      {
        title: "Least-Privilege RBAC, Audit Trails & Role Simulator",
        detail: "Implemented server-side ModulePermission and row-level queryset scoping alongside frontend RouteGuard diagnostics, live permission editing, immutable WorkflowStep audit logs, and the 17-role Simulator."
      },
      {
        title: "Transactional Integrity, Deployment & Team Collaboration",
        detail: "Engineered atomic tender-to-project handoffs, IPC/finance approvals, inter-site stock transfers, and containerized Docker/Postgres/Redis/Celery deployment while collaborating closely in a 3-developer team with product and QA stakeholders."
      }
    ],
    galleryCategories: [
      {
        id: "governance",
        label: "Executive & Governance",
        summary: "Company-wide operational oversight and unified multi-department corporate approvals tracking high-value capital commitments, SLA risk ages, and tender/IPC handoffs."
      },
      {
        id: "portfolio",
        label: "Portfolio & Analytics",
        summary: "Executive project portfolio monitoring (ETB 115.8M value, active sites, milestone progress, labor count) paired with cross-module Budget vs. Actual and status analytics."
      },
      {
        id: "ops-workforce",
        label: "Procurement & Workforce",
        summary: "Three-tier procurement and inter-site inventory hub alongside labor deployment tracking monthly, daily-wage, and subcontract crews with 100% HSE safety certification."
      }
    ],
    gallery: [
      {
        category: "governance",
        role: "Operational Manager",
        title: "Operations Overview Command Dashboard",
        image: "assets/images/projects/Construction System/Thumbnail.png",
        caption: "Company-wide Operational Manager cockpit highlighting active projects (4), logs to review, open requests, and pending approvals alongside the 'ITEMS ON YOU' action queue (Federal Highway Overpass tender $12.5M, client progress billings IPC-2026-005/006, and MEP payment $375k) and full 13-module RBAC navigation including Permission Matrix and Role Simulator.",
        highlights: ["ITEMS ON YOU action queue", "Client Progress Billings (IPCs)", "13-module RBAC & Role Simulator"]
      },
      {
        category: "governance",
        role: "Operational Manager",
        title: "Unified Corporate Approvals & Governance",
        image: "assets/images/projects/Construction System/Screenshot 2026-12-13 195235.png",
        caption: "Cross-department decision queue aggregating 7 pending items across Finance, Bidding, and Material Transfers with $19,986,960 total financial exposure, 5 critical high-value (>$50k) flags, 23d/62d SLA aging badges, Exposure Analytics tabs, and inline Inspect/Approve/Reject controls.",
        highlights: ["$19.98M financial exposure", ">$50k high-value confirmation", "SLA age & department filters"]
      },
      {
        category: "portfolio",
        role: "Operational Manager",
        title: "Projects & Sites Portfolio Command Center",
        image: "assets/images/projects/Construction System/Screenshot 2026-12-13 194536.png",
        caption: "Executive portfolio monitor tracking ETB 115.8M total contract value, 4 active sites online, 73% average milestone progress, and 192 reported field workers, with phase/search filtering and project cards (Metro Tower Complex at 64%, Highland Regional Hospital Phase II at 81%).",
        highlights: ["ETB 115.8M portfolio KPIs", "Milestone & budget burn bars", "Phase & multi-site filtering"]
      },
      {
        category: "portfolio",
        role: "Operational Manager",
        title: "Cross-Module Reports & Financial Analytics",
        image: "assets/images/projects/Construction System/Screenshot 2026-12-13 195224.png",
        caption: "Cross-module analytics dashboard summarizing 4 projects, 24,760,000 budget variance, 6 daily logs, and 17 transactions alongside Recharts visualizations for Budget vs. Actual by project, Project Status distribution, Finance by type, and workforce headcount.",
        highlights: ["Budget vs. Actual charts", "24.76M variance tracking", "Project & finance breakdowns"]
      },
      {
        category: "ops-workforce",
        role: "Operational Manager",
        title: "Procurement & Three-Tier Inventory Hub",
        image: "assets/images/projects/Construction System/Screenshot 2026-12-13 194556.png",
        caption: "Centralized workspace hub unifying the 5-stage Procurement workflow (material requests to purchase), Site Store (jobsite inventory), Main Store (central warehouse), Inventory Hub (cross-site stock balances & alerts), and Material Transfers (relocating surplus materials across sites).",
        highlights: ["5-stage Procurement", "Main Store vs. Site Store", "Inter-site Material Transfers"]
      },
      {
        category: "ops-workforce",
        role: "Operational Manager",
        title: "Workforce & Human Resources Hub",
        image: "assets/images/projects/Construction System/Screenshot 2026-12-13 194611.png",
        caption: "Labor and HR management console tracking 12 active personnel (6 field craft vs. 6 staff), ETB 295k monthly labor burn rate, 100% site deployment, and 100% HSE safety induction certification across Salaried (Monthly), Daily Wage, and Subcontract crews with direct Payroll Cycles integration.",
        highlights: ["Monthly / Daily / Subcontract", "100% HSE induction tracking", "Site deployment & payroll link"]
      }
    ]
  },
  {
    slug: "restaurant-management-system",
    title: "Restaurant Management System",
    subtitle: "Multi-Branch Hospitality ERP & POS Operations platform unifying multi-location management, invoicing & Telebirr/card settlement, Kitchen Display, recipe costing, workforce, and 8 role-adaptive dashboards.",
    category: "system",
    categoryLabel: "Internal System",
    hasDossier: true,
    client: "TMar Restaurants",
    role: "Full Stack Developer",
    timeline: "Jun 2026 - Jul 2026",
    status: "Production Full-Stack Platform",
    liveUrl: null,
    image: "assets/images/projects/Restaurant/Thumbnail.png",
    tags: ["POS & KDS", "Multi-Branch", "63 Permissions", "Django & React"],
    metrics: [
      { value: "37", label: "Protected HQ Modules" },
      { value: "14 / 63", label: "Roles & Permission Keys" },
      { value: "8", label: "Role-Adaptive Dashboards" },
      { value: "38", label: "Relational Entity Models" }
    ],
    overview:
      "Multi-branch hospitality groups struggle with disconnected point-of-sale terminals, kitchen ticket tracking, branch inventory, staff rostering, and head-office finance tools across locations. Built for TMar Restaurants, this platform unifies multi-branch administration, front-of-house ordering, kitchen fulfillment, cashier invoicing and settlement, recipe costing, procurement, facility operations, CRM/loyalty, and executive financial reporting.",
    solution:
      "Architected and delivered a complete full-stack multi-branch ERP & POS system combining a 42-route React 18 + Vite 8 + Tailwind CSS frontend with a Django REST Framework, PostgreSQL, Redis + Django Channels, Celery, and Docker backend. Supports 14 hospitality roles, 63 granular permission keys across organization-wide and branch-scoped assignments, real-time WebSocket kitchen/cashier sync, Telebirr and card/cash checkout, and 8 role-adaptive dashboards.",
    features: [
      {
        title: "8 Role-Adaptive Dashboards & Multi-Branch RBAC",
        description: "Resolves organization-wide and branch-scoped permissions across 63 granular keys and 14 roles—serving tailored Executive, Branch Manager, Finance, Ops, Warehouse, Cleaner, Security, and Driver dashboards plus operational auto-routing and a live Role Simulator."
      },
      {
        title: "Order-to-Cash POS, Invoicing & Telebirr Settlement",
        description: "Supports dine-in, takeaway, and delivery ordering with modifier groups, tax-inclusive/exclusive calculation, branch service charge %, split checks, receipts, waiter tip ledgers, and payment reconciliation across Telebirr, card, cash, and coupon."
      },
      {
        title: "Real-Time Kitchen Display (KDS) & Floor Management",
        description: "3-column drag-and-drop Kitchen Display (@hello-pangea/dnd) with live elapsed timers pushed via Redis + Django Channels WebSockets, waiter ready-to-serve boards, and visual floor/table plans tracking table occupancy and cleaning states."
      },
      {
        title: "Menu Engineering Matrix, Recipe Costing & Inventory",
        description: "Instant 86 availability toggles, ingredient-level recipe costing with waste %, Star/Plowhorse/Puzzle/Dog menu engineering analytics, multi-warehouse stock movements, and Purchase Request -> Purchase Order -> Goods Receipt workflows."
      },
      {
        title: "Workforce Rostering, Facility Maintenance & Security Ops",
        description: "Covers shift scheduling, clock-in/out attendance tracking, two-step cleaning verification, categorized security incident logs, asset maintenance requests, expense claim approvals, and multi-tier CRM loyalty & reservations."
      },
      {
        title: "Financial Reporting, Automated Alerts & Audit Logs",
        description: "Delivers 8 operational and financial report types with CSV and PDF (jsPDF) exports, multi-branch profit/expense comparison charts, a 7-rule Celery-backed alert engine, OTP verification, and an append-only AuditLog trail."
      }
    ],
    architecture: [
      {
        layer: "Frontend Architecture & Dashboards",
        items: [
          "React 18.2 & Vite 8.2 (React.lazy code-splitting + vendor manualChunks)",
          "React Router DOM v6 (42 routes) & TanStack React Query v5",
          "Tailwind CSS 3.4, Radix UI / shadcn/ui, Lucide icons & @hello-pangea/dnd",
          "Recharts revenue/branch analytics & client-side CSV / jsPDF exports",
          "Reactive client store & 38 entity schemas synced with REST/WebSocket APIs"
        ]
      },
      {
        layer: "Backend Core & Real-Time Services",
        items: [
          "Python / Django & Django REST Framework with SimpleJWT auth & OTP verification",
          "Modular domain apps (accounts, tenancy, menu_pos, inventory, workforce_ops, crm, analytics)",
          "Atomic checkout & PO receipt transactions (transaction.atomic + select_for_update)",
          "DRF permission enforcement across 63 org-wide & branch-scoped permission keys",
          "Redis + Django Channels branch-scoped WebSockets for live POS/KDS updates"
        ]
      },
      {
        layer: "Database, Async Jobs & Deployment",
        items: [
          "PostgreSQL relational database with row-level locking & indexed reporting",
          "Celery + Celery Beat (alert rule evaluation, recurring tasks, async emails, Telebirr webhooks)",
          "Docker & Docker Compose (Nginx, Gunicorn/Uvicorn ASGI, Postgres, Redis, Celery)",
          "GitHub Actions CI/CD running lint, typecheck, build & pytest suites"
        ]
      }
    ],
    stack: ["React 18", "Vite", "Tailwind CSS", "Radix UI", "Django & DRF", "PostgreSQL", "Redis & Channels", "Celery", "Docker & Nginx", "Telebirr & POS"],
    contributions: [
      {
        title: "37-Module Multi-Branch ERP & POS Architecture",
        detail: "Built the full-stack ordering, KDS, floor management, Telebirr/card/cash cashier settlement, recipe costing, procurement, workforce, facility ops, and CRM platform across 8 adaptive role dashboards."
      },
      {
        title: "Reactive Data Layer, RBAC & Real-Time Workflows",
        detail: "Replaced early prototype SDK dependencies with a 1,007-line reactive repository/aggregation layer aligned to 38 entity schemas, 63-key branch-scoped RBAC, WebSocket live ticket updates, and append-only audit logging."
      },
      {
        title: "Performance, Security & Production Readiness",
        detail: "Implemented atomic inventory/payment transactions, React.lazy route splitting, Vite manualChunks optimization, and containerized Docker/Nginx/PostgreSQL/Celery deployment passing lint, typecheck, and build verification."
      }
    ],
    galleryCategories: [
      {
        id: "executive",
        label: "Executive & Branch Views",
        summary: "Organization-wide Head Office analytics, single-branch performance dashboards, and multi-branch governance across locations, roles, approvals, and audit trails."
      },
      {
        id: "pos-kds",
        label: "POS & Kitchen Display",
        summary: "End-to-end order-to-cash pipeline linking customizable POS ordering, real-time 3-column Kitchen Display (KDS), and waiter active-order settlement handoffs."
      },
      {
        id: "supply-chain",
        label: "Inventory & Purchasing",
        summary: "Ingredient stock and recipe yield control paired with two-stage Purchase Request -> Purchase Order procurement and supplier goods receipt."
      },
      {
        id: "workforce-ops",
        label: "Workforce, Ops & Finance",
        summary: "Branch shift rostering and attendance, cleaning/security/maintenance operations, and branch expense claim approval workflows."
      }
    ],
    gallery: [
      {
        category: "executive",
        role: "System Admin",
        title: "Multi-Branch Head Office Dashboard",
        image: "assets/images/projects/Restaurant/Screenshot 2026-12-13 201557.png",
        caption: "Consolidated 14-day organization dashboard tracking Br 260,969.50 revenue, 130 orders, Br 2,007.46 average order value, and 3 open alerts alongside 4 priority task queues (Orders needing attention, Pending approvals, Open security incidents, Expense claims) and Revenue by Branch comparisons.",
        highlights: ["Multi-branch revenue KPIs", "Priority Task triage", "14-day trend & branch bars"]
      },
      {
        category: "executive",
        role: "Branch Manager",
        title: "Branch Performance Dashboard (Bole Lounge)",
        image: "assets/images/projects/Restaurant/Screenshot 2026-12-13 201753.png",
        caption: "Single-branch operations dashboard for Bole Medhanialem Lounge displaying Today's Revenue (Br 4,053.50), Today's Orders (2), 14-day Avg Order Value (Br 1,975.47), Low Stock Alerts (3), daily revenue curves, and Order Types distribution (takeaway, dine-in, delivery).",
        highlights: ["Branch-scoped KPIs", "Order Types breakdown", "Low stock & status alerts"]
      },
      {
        category: "executive",
        role: "System Admin",
        title: "Administration & Governance Hub",
        image: "assets/images/projects/Restaurant/Screenshot 2026-12-13 201801.png",
        caption: "Centralized 5-module governance workspace linking Branches (tax & service charge overrides), Users & Roles (63-key permission matrix), Approvals, Audit Log (sensitive action tracking), and organization-wide Settings alongside the live Role Simulator.",
        highlights: ["Branch tax & fee overrides", "63-key RBAC & Role Simulator", "Append-only Audit Log"]
      },
      {
        category: "pos-kds",
        role: "Waiter / Cashier",
        title: "Point of Sale (POS) Ordering Terminal",
        image: "assets/images/projects/Restaurant/Screenshot 2026-12-13 201843.png",
        caption: "Fast POS workspace supporting Dine-In, Takeaway, and Delivery orders, table and guest count selection, Ready-By scheduling, category filters (Traditional Ethiopian, Steaks & Grills, Burgers & Pasta, Artisan Desserts), item customization, automated tax & service charge math (Br 748.00), and Send to Kitchen dispatch.",
        highlights: ["Dine-in / Takeaway / Delivery", "Item modifiers & table pickers", "Auto tax & service charge"]
      },
      {
        category: "pos-kds",
        role: "Kitchen / Chef",
        title: "Drag-and-Drop Kitchen Display System (KDS)",
        image: "assets/images/projects/Restaurant/Screenshot 2026-12-13 201813.png",
        caption: "Three-column Kanban kitchen board (New -> Preparing -> Ready) showing ticket codes (BM-01), live elapsed timers (24m), guest count, itemized modifiers, and one-click Ready to serve progression pushed in real time.",
        highlights: ["3-column Kanban KDS", "Live elapsed ticket timers", "Real-time ready alerts"]
      },
      {
        category: "pos-kds",
        role: "Waiter",
        title: "Waiter Active Orders & Settlement Handoff",
        image: "assets/images/projects/Restaurant/Screenshot 2026-12-13 201612.png",
        caption: "Waitstaff active orders board highlighting tickets marked Ready to Serve (BM-01 · 3 guests) with instant actions to Mark Served, collect direct payment (Take Payment · Br 759.00), or Transfer to Cashier for split/Telebirr/card settlement.",
        highlights: ["Ready-to-Serve notifications", "Direct payment or cashier handoff", "Waiter order ownership"]
      },
      {
        category: "supply-chain",
        role: "Warehouse / Ops",
        title: "Inventory & Recipe Costing Hub",
        image: "assets/images/projects/Restaurant/Screenshot 2026-12-13 201622.png",
        caption: "Four-module inventory hub connecting Ingredients (multi-warehouse stock & reorder points), Recipes (dish-to-ingredient yields and waste % costing), Stock Movements (receives, transfers, waste, counts), and Suppliers.",
        highlights: ["Multi-warehouse ingredients", "Recipe yield & waste costing", "Typed Stock Movements"]
      },
      {
        category: "supply-chain",
        role: "Procurement / Ops",
        title: "Purchasing Module Hub",
        image: "assets/images/projects/Restaurant/Screenshot 2026-12-13 201659.png",
        caption: "Structured procurement gateway separating Purchase Requests (ingredient requisitions submitted for manager approval) from Purchase Orders (supplier dispatch and goods-inward receiving).",
        highlights: ["Two-stage PR -> PO flow", "Role-gated approval chain", "Supplier order dispatch"]
      },
      {
        category: "supply-chain",
        role: "Procurement / Finance",
        title: "Purchase Orders & PR-to-PO Conversion",
        image: "assets/images/projects/Restaurant/Screenshot 2026-12-13 201648.png",
        caption: "Purchase order desk listing approved requisitions (PR-20261213-1088 · Green Valley Fresh Produce · Br 8,500.00) ready for one-click Create PO conversion and automatic stock receipt updates.",
        highlights: ["Approved PR queue", "One-click Create PO", "Auto stock & cost updates"]
      },
      {
        category: "workforce-ops",
        role: "HR / Branch Manager",
        title: "Workforce & Shift Operations Hub",
        image: "assets/images/projects/Restaurant/Screenshot 2026-12-13 201717.png",
        caption: "Workforce module workspace connecting Shifts / Roster (per-branch shift scheduling), Attendance (clock-ins, hours worked, and overtime), and Employees (staff directory and branch/role assignments).",
        highlights: ["Per-branch shift rostering", "Clock-in & overtime hours", "Employee role directory"]
      },
      {
        category: "workforce-ops",
        role: "Ops / Support",
        title: "Facility Operations Hub",
        image: "assets/images/projects/Restaurant/Screenshot 2026-12-13 201743.png",
        caption: "Hospitality facility workspace uniting Cleaning (two-step task scheduling and verification), Security (incident logging and investigation), and Maintenance (kitchen and facility equipment issue tracking).",
        highlights: ["Two-step cleaning sign-off", "Security incident logs", "Equipment maintenance tracking"]
      },
      {
        category: "workforce-ops",
        role: "Finance Manager",
        title: "Branch Expense Approvals",
        image: "assets/images/projects/Restaurant/Screenshot 2026-12-13 201952.png",
        caption: "Branch expense review queue (Bole Medhanialem Lounge) displaying pending vs. approved claims (EXP-20261212-0005 · Br 4,500 · Miscellaneous) with submitter attribution and inline Approve / Reject governance actions.",
        highlights: ["Branch expense queue", "Status & spend KPIs", "Inline Approve / Reject"]
      }
    ]
  },
  {
    slug: "dachi-distributors",
    title: "Dachi Distributors System",
    subtitle: "End-to-end distributor operations platform governing multi-store inventory, invoicing, customer credit exposure, dispatches, and 4-role financial accountability.",
    category: "system",
    categoryLabel: "Internal System",
    hasDossier: false,
    client: "Dachi Distributors",
    role: "Full Stack Developer",
    timeline: "2025",
    status: "Private Client Deployment",
    liveUrl: null,
    image: "assets/images/projects/distributor.png",
    tags: ["Distribution", "Credit", "Sales", "4 Roles"],
    metrics: [
      { value: "4", label: "Accountable User Roles" },
      { value: "E2E", label: "Invoice to Settlement" },
      { value: "Live", label: "Credit Balance Checks" },
      { value: "100%", label: "Audit-Linked Transfers" }
    ],
    overview:
      "Wholesale and regional distributors face revenue leakage when warehouse dispatches, credit sales, invoicing, and cash collections live in separate ledgers. Dachi Distributors System centralizes multi-store inventory, credit limits, outstanding balances, delivery dispatches, and financial reporting in one accountable operational platform.",
    solution:
      "Designed and deployed a full-stack Laravel + Livewire + MySQL operations system enforcing a four-role separation of duties across store custody, sales invoicing, dispatch verification, and credit/finance reconciliation so every stock movement and receivable carries a clear audit trail.",
    features: [
      {
        title: "Four-Role RBAC & Separation of Duties",
        description: "Enforces distinct dashboards and permissions across Administrator, Storekeeper, Sales/Dispatcher, and Finance/Credit roles so inventory issuance, invoicing, and payment clearance stay strictly accountable."
      },
      {
        title: "Invoicing, Receipts & Outstanding Credit Balances",
        description: "Generates itemized sales invoices and payment receipts while monitoring buyer credit ceilings, aging balances, and partial settlements—automatically flagging dispatches that exceed approved exposure limits."
      },
      {
        title: "Multi-Store Inventory & Dispatch Control",
        description: "Tracks incoming supplier stock, store-level quantities, gate-pass dispatches, deliveries, and returns with real-time visibility into reserved vs. available inventory."
      },
      {
        title: "Financial Reporting & Local Payment Reconciliation",
        description: "Records cash, local bank transfer, and credit collections against customer accounts, producing daily shift summaries, collection logs, and receivable aging statements for finance teams."
      },
      {
        title: "Immutable Transaction & Stock Audit Logs",
        description: "Logs user attribution, timestamps, and quantity/balance deltas across every store transfer, credit approval, and settlement adjustment for long-term maintainability and auditability."
      }
    ],
    architecture: [
      {
        layer: "Frontend & Role Dashboards",
        items: ["Laravel Blade & Livewire reactive operational tables", "Tailwind CSS responsive interfaces for store, sales & finance desks", "Role-based navigation and action guards across 4 user personas"]
      },
      {
        layer: "Backend, Database & Security",
        items: ["Laravel MVC backend with policy gates & middleware RBAC", "MySQL relational schema for stores, invoices, credit ledgers & dispatches", "Transactional stock & balance updates deployed on production Linux servers"]
      }
    ],
    stack: ["Laravel", "Livewire", "Tailwind CSS", "MySQL", "RBAC & Audit Logs", "Invoicing & Credit"],
    contributions: [
      {
        title: "4-Role Architecture & Financial Accountability",
        detail: "Worked closely with operations stakeholders to map distributor handoffs into strict role-gated workflows separating warehouse custody, sales invoicing, and credit approval."
      },
      {
        title: "Credit Safeguards, Reporting & Production Delivery",
        detail: "Implemented real-time credit balance checks prior to dispatch release, automated receivable aging reports, and deployed the production MySQL-backed platform."
      }
    ]
  },
  {
    slug: "michot-marefiya",
    title: "Michot Marefiya",
    subtitle: "Multi-vertical property, hotel, guest house, pension, and vehicle booking platform with dedicated landlord/owner portals, payment tracking, and mobile APIs.",
    category: "system",
    categoryLabel: "Internal System",
    hasDossier: false,
    client: "Michot IT Solution",
    role: "Full Stack Developer (Hotels & Owners Platform, Mobile Backend)",
    timeline: "May 2026 - Sep 2026",
    status: "Live Production Platform",
    liveUrl: "https://michotmarefia.com/",
    image: "assets/images/projects/michotmarefiya.png",
    tags: ["Django", "Node.js", "React.js", "TypeScript"],
    metrics: [
      { value: "5", label: "Property & Rental Verticals" },
      { value: "E2E", label: "Landlord & Hotel Portals" },
      { value: "REST", label: "Mobile App API Contracts" },
      { value: "v2", label: "Legacy-to-Prod Modernization" }
    ],
    overview:
      "Michot Marefiya is a comprehensive booking and rental marketplace connecting guests and tenants with hotels, guest houses, pensions, properties, and vehicles. An earlier legacy implementation suffered from unreliable data handling, fragmented owner/landlord workflows, and inconsistent API contracts for mobile clients.",
    solution:
      "Modernized and scaled the platform end to end using Django, React.js, TypeScript, and Node.js—owning the hotel and individual property owner management portals, stabilizing booking/payment tracking and role-based access, and maintaining clean REST backend contracts for the mobile engineering team.",
    features: [
      {
        title: "Property Owner, Landlord & Hotel Portals",
        description: "Dedicated management dashboards enabling hotels, guest houses, and individual property owners to register properties and units, configure pricing, manage availability calendars, and approve bookings."
      },
      {
        title: "Multi-Vertical Property & Rental Discovery",
        description: "Unified search, filtering, and reservation workflows covering hotels, guest houses, pensions, residential/commercial properties, and rental cars with real-time availability."
      },
      {
        title: "Booking Invoicing, Payment Tracking & Payouts",
        description: "Structured reservation pricing, booking receipts, payment status tracking, and owner settlement visibility designed for dependable day-to-day financial operations."
      },
      {
        title: "Mobile-Ready Backend APIs & Role Security",
        description: "Designed, secured, and documented REST endpoints powering the mobile application team, enforcing authenticated owner/guest permissions and reliable database validation."
      },
      {
        title: "Legacy System Modernization & Cloud Deployment",
        description: "Migrated brittle legacy modules into modular React/TypeScript views and scalable Django services deployed to production with cleaner workflows and long-term maintainability."
      }
    ],
    architecture: [
      {
        layer: "Frontend & Owner Console",
        items: ["React.js & TypeScript modular owner and booking dashboards", "Responsive property/unit configuration & calendar workflows", "Typed API client layer collaborating closely with UI/UX designers"]
      },
      {
        layer: "Backend Services & Production Infra",
        items: ["Python / Django REST Framework APIs & Node.js service integrations", "Role-based authentication for guests, property owners & admins", "Relational database modeling & production server deployment"]
      }
    ],
    stack: ["Django", "Node.js", "React.js", "TypeScript", "REST API", "Property & Booking", "RBAC"],
    contributions: [
      {
        title: "End-to-End Hotels & Property Owners Platform",
        detail: "Owned the hotelier and individual property owner web platform from relational schema and API design through React/TypeScript management dashboards."
      },
      {
        title: "Cross-Team Mobile Backend & Legacy Migration",
        detail: "Collaborated closely with mobile developers, product managers, and UI/UX designers to replace legacy bottlenecks with dependable production APIs and booking workflows."
      }
    ]
  },
  {
    slug: "arsema-clinic",
    title: "Arsema Clinic Management System",
    subtitle: "Comprehensive healthcare ERP connecting reception, patient records, doctors, lab, pharmacy, radiology, invoicing/financial reporting, HR, and facility management.",
    category: "system",
    categoryLabel: "Internal System",
    hasDossier: false,
    client: "Arsema Clinic / Fanos",
    role: "Backend Developer",
    timeline: "2025 - 2026",
    status: "Live Production ERP",
    liveUrl: "https://clinic.fanoshomecaretreatment.com/",
    image: "assets/images/projects/placeholder.jpg",
    tags: ["Backend", "Clinic ERP", "Finance"],
    metrics: [
      { value: "9", label: "Clinical & Admin Modules" },
      { value: "REST", label: "Role-Scoped APIs" },
      { value: "Billing", label: "Invoices & Balance Tracking" },
      { value: "ERP", label: "HR, Finance & Facility Ops" }
    ],
    overview:
      "Multi-department clinics depend on tight synchronization across front-desk reception, physicians, diagnostic labs, radiology, pharmacy inventory, billing, and facility administration. Disconnected records cause care delays, stock discrepancies, and uncollected balances.",
    solution:
      "Architected and deployed the scalable backend ERP powering Arsema Clinic Management System—unifying clinical workflows with itemized invoicing, payment receipts, outstanding balance tracking, HR, and clinic property/asset management behind strict role-based access control.",
    features: [
      {
        title: "Reception, Patient Registration & Card Management",
        description: "Centralizes patient registration, digital medical card histories, visit queuing, and real-time handoffs from reception desks to doctors."
      },
      {
        title: "Doctor, Laboratory, Radiology & Pharmacy Sync",
        description: "Connects clinical consultations directly to lab and radiology order/result pipelines and pharmacy dispensing with automated stock deduction."
      },
      {
        title: "Invoicing, Receipts, Balances & Financial Reporting",
        description: "Generates itemized service, diagnostic, and medication invoices, tracks partial/full payment settlements and outstanding balances, and produces departmental revenue reports."
      },
      {
        title: "HR, Clinic Property & Facility Management",
        description: "Administers staff records, practitioner schedules, and internal clinic property, room, and equipment maintenance workflows within one ERP."
      },
      {
        title: "Role-Based Access Control & Audit Protection",
        description: "Enforces department-scoped API permissions across 9 operational desks with authenticated access and traceable clinical and financial audit trails."
      }
    ],
    architecture: [
      {
        layer: "Scalable Backend & Database",
        items: ["Modular RESTful API architecture serving multi-department web clients", "Role-based authentication & permission enforcement across 9 desks", "Transactional MySQL/SQL schema for visits, pharmacy stock & billing ledgers", "Production server deployment, API management & performance tuning"]
      }
    ],
    stack: ["Backend", "REST API", "Clinic ERP", "Invoicing & Finance", "MySQL", "RBAC & Security"],
    contributions: [
      {
        title: "Multi-Department ERP Backend Architecture",
        detail: "Designed and implemented the REST APIs linking reception, doctors, lab, radiology, pharmacy, finance, HR, and clinic property management."
      },
      {
        title: "Financial Integrity, RBAC & Production Operations",
        detail: "Enforced transactional consistency across billing and pharmacy inventory alongside strict department-level permissions and production database management."
      }
    ]
  },
  {
    slug: "zappa-virtual-game",
    title: "Zappa Virtual Game",
    subtitle: "High-concurrency real-time gaming platform serving 500,000+ daily players with atomic wallet/ticket accounting, audit logging, and scalable cloud architecture.",
    category: "system",
    categoryLabel: "Internal System",
    hasDossier: false,
    client: "Rogetco",
    role: "Full Stack Developer",
    timeline: "2025 - 2026",
    status: "Live High-Traffic Platform",
    liveUrl: "https://bingo.rogetco.com/",
    image: "assets/images/projects/placeholder.jpg",
    tags: ["Gaming", "High Traffic", "Realtime"],
    metrics: [
      { value: "500K+", label: "Daily Players Supported" },
      { value: "3", label: "Game Modes (Keno/Bingo/Avatar)" },
      { value: "Low-Latency", label: "Realtime Round Sync" },
      { value: "ACID", label: "Ticket & Balance Ledger" }
    ],
    overview:
      "Real-time virtual gaming platforms experience intense concurrency bursts during synchronized draw intervals. Supporting more than 500,000 daily players requires deterministic round timing, responsive UIs, rock-solid wallet/balance accounting, and resilient production infrastructure.",
    solution:
      "Engineered scalable full-stack game modules for fast Keno, Bingo, and Avatar experiences backed by low-latency real-time round broadcasting, atomic ticket/payout ledger accounting, role-gated operator dashboards, and high-availability production server tuning.",
    features: [
      {
        title: "Fast Keno, Bingo & Avatar Game Clients",
        description: "Responsive full-stack player interfaces delivering rapid draw cycles, live number calling, and smooth real-time visual feedback across devices."
      },
      {
        title: "High-Concurrency Real-Time Synchronization",
        description: "Event-driven WebSocket and cached API architecture keeping countdowns, active tickets, and draw outcomes synchronized for 500,000+ daily players."
      },
      {
        title: "Atomic Wallet, Receipts & Financial Reporting",
        description: "Strict transactional validation for ticket purchases, balance updates, payout settlements, and operator financial reconciliation without race conditions."
      },
      {
        title: "Security, Operator Dashboards & Audit Logs",
        description: "Authenticated sessions, role-gated administrative monitoring dashboards, round history verification, and immutable transaction audit logs."
      }
    ],
    architecture: [
      {
        layer: "High-Scale Full-Stack Engine",
        items: ["Real-time WebSocket / event-driven round synchronization", "High-throughput backend APIs with in-memory caching", "ACID relational database ledger for tickets, balances & payouts", "Production server deployment tuned for high-concurrency uptime"]
      }
    ],
    stack: ["Full Stack", "Realtime", "High Traffic", "WebSockets", "ACID Ledger", "Production Infra"],
    contributions: [
      {
        title: "High-Traffic Full-Stack & Ledger Delivery",
        detail: "Built player-facing game flows, operator monitoring views, and atomic ticket/balance settlement services supporting 500K+ daily players in production."
      },
      {
        title: "Performance, Security & Team Delivery",
        detail: "Optimized query throughput, concurrency locks, and real-time broadcast latency in close coordination with backend, UI/UX, and QA teammates."
      }
    ]
  },
  {
    slug: "fanos-home-care",
    title: "Fanos Home Care",
    subtitle: "Patient care and home-health platform uniting appointment/service management, medical e-commerce invoicing, practitioner KYC onboarding, and role-gated admin dashboards.",
    category: "system",
    categoryLabel: "Internal System",
    hasDossier: false,
    client: "Fanos Home Care",
    role: "Full Stack Developer",
    timeline: "2025 - 2026",
    status: "Live Production Platform",
    liveUrl: "https://fanoshomecaretreatment.com/admin",
    image: "assets/images/projects/placeholder.jpg",
    tags: ["Patient Care", "E-Commerce", "Appointments"],
    metrics: [
      { value: "Live", label: "Admin & Care Portal" },
      { value: "4", label: "Core Care Workflows" },
      { value: "E-Com", label: "Medical Supply Billing" },
      { value: "KYC", label: "Doctor Application Flow" }
    ],
    overview:
      "Home healthcare operations require coordinating patients, visiting doctors, appointment schedules, medical supply orders, and practitioner credential verification inside a secure, easy-to-use system.",
    solution:
      "Built and deployed a unified full-stack care operations and admin portal combining patient service management, appointment scheduling, medical product invoicing and checkout, practitioner KYC onboarding, and role-based access control.",
    features: [
      {
        title: "Service Management & Appointment Scheduling",
        description: "End-to-end scheduling and dispatch tracking connecting patients requesting home care visits with qualified medical professionals."
      },
      {
        title: "Practitioner KYC & Application Workflows",
        description: "Structured onboarding portal enabling doctors to submit credentials and licenses for administrative review, verification, and activation."
      },
      {
        title: "Medical E-Commerce, Invoicing & Order Tracking",
        description: "Integrated medical supplies storefront with itemized order invoicing, payment tracking, stock management, and fulfillment status updates."
      },
      {
        title: "Role-Based Admin Dashboards & Data Protection",
        description: "Authenticated administrative workspace to manage appointments, approve doctor applications, track payments, and safeguard sensitive patient records."
      }
    ],
    architecture: [
      {
        layer: "Full-Stack Platform & Security",
        items: ["Full-stack web application & centralized admin portal", "Role-gated authentication & sensitive patient data protection", "MySQL relational schema for appointments, practitioners & orders", "Production server deployment & ongoing maintenance"]
      }
    ],
    stack: ["Full Stack", "Service Management", "Appointments", "E-Commerce", "MySQL", "RBAC & Security"],
    contributions: [
      {
        title: "Unified Care, Onboarding & Commerce Platform",
        detail: "Delivered the patient service scheduling, medical product ordering, and doctor KYC application approval workflows from end to end."
      },
      {
        title: "Security & Production Maintenance",
        detail: "Implemented authenticated admin controls, structured database validation, and production server deployment in collaboration with clinical coordinators."
      }
    ]
  },
  {
    slug: "kangaroo-developments",
    title: "Kangaroo Developments",
    subtitle: "Real estate and property management platform featuring property registration, unit search/filtering, ownership/project showcases, and Filament lead & admin dashboards.",
    category: "client",
    categoryLabel: "Client Site",
    hasDossier: false,
    client: "Kangaroo Developments",
    role: "Full Stack Developer",
    timeline: "2025",
    status: "Live Production Site",
    liveUrl: "https://kangaroodevelopments.com/",
    image: "assets/images/projects/kangaroodevelopments.png",
    tags: ["Real Estate", "Laravel", "Filament", "MySQL"],
    metrics: [
      { value: "Live", label: "Real Estate Platform" },
      { value: "Filament", label: "Property & Lead Admin" },
      { value: "Multi", label: "Search & Filter Criteria" },
      { value: "RBAC", label: "Secure Admin Access" }
    ],
    overview:
      "Real estate developers need a scalable digital platform where prospective buyers and tenants can discover properties and available units effortlessly, while internal property managers maintain accurate ownership, specification, and inquiry records.",
    solution:
      "Built and deployed a full-stack Laravel + Filament + MySQL real estate platform uniting a responsive public property portal with an internal Filament management dashboard for property/unit registration, media galleries, availability tracking, and client inquiry pipelines.",
    features: [
      {
        title: "Property Registration & Unit Management",
        description: "Structured catalog modeling real estate developments, buildings, available units, pricing, floor specifications, and occupancy/sale statuses."
      },
      {
        title: "Advanced Property Search & Filtering",
        description: "Allows buyers and renters to filter properties by location, property type, price bracket, bedrooms, and development status with fast indexed queries."
      },
      {
        title: "Property Manager & Admin Dashboards",
        description: "Filament back-office dashboard empowering staff to publish listings, update unit availability, manage galleries, and track client inquiries through resolution."
      },
      {
        title: "Secure Auth, SEO & Production Reliability",
        description: "Role-gated admin authentication, clean SEO metadata for organic property discovery, and optimized production server deployment."
      }
    ],
    architecture: [
      {
        layer: "Frontend & Filament Admin",
        items: ["Laravel Blade & Tailwind CSS responsive property storefront", "Filament Admin Panel for property, unit & lead management", "UI/UX-aligned listing cards, galleries & inquiry capture flows"]
      },
      {
        layer: "Backend, Database & Deployment",
        items: ["Laravel PHP backend with authenticated RBAC admin routes", "MySQL indexed property, unit & client inquiry tables", "Production web server & database deployment"]
      }
    ],
    stack: ["Real Estate Platform", "Laravel", "Filament", "MySQL", "Tailwind CSS", "RBAC"],
    contributions: [
      {
        title: "Full-Stack Real Estate & Admin Delivery",
        detail: "Built both the public property discovery portal and the internal Filament property/inquiry management workspace in close alignment with design and business requirements."
      },
      {
        title: "Database Modeling & Production Deployment",
        detail: "Designed the indexed MySQL property/unit schema, structured lead routing, and deployed the live production site."
      }
    ]
  },
  {
    slug: "melat-perfume",
    title: "Melat Perfume",
    subtitle: "Custom e-commerce platform featuring product personalization, invoicing & checkout tracking, real-time inventory control, and admin management dashboards.",
    category: "client",
    categoryLabel: "Client Site",
    hasDossier: false,
    client: "Melat Perfume",
    role: "Full Stack Developer",
    timeline: "2025",
    status: "Live Client Platform",
    liveUrl: null,
    image: "assets/images/projects/melat.png",
    tags: ["Laravel", "Livewire", "Tailwind"],
    metrics: [
      { value: "Livewire", label: "Reactive Storefront" },
      { value: "Custom", label: "Product Variants & Notes" },
      { value: "Realtime", label: "Stock & Order Tracking" },
      { value: "Admin", label: "Secure Operations Desk" }
    ],
    overview:
      "Specialty retail brands require reliable e-commerce workflows where customers can customize variants on mobile devices while operators track invoices, payment statuses, and variant inventory in real time.",
    solution:
      "Developed and deployed a full-stack Laravel + Livewire + Tailwind CSS + MySQL e-commerce platform offering interactive customization, reactive cart and checkout, automated stock deduction, order invoicing, and secure admin dashboards.",
    features: [
      {
        title: "Product Customization & Variant Pricing",
        description: "Interactive selection for bottle volumes, concentration tiers, and custom gift notes with live price and availability calculation."
      },
      {
        title: "Invoicing, Payment Tracking & Reactive Checkout",
        description: "Zero-reload Livewire cart drawer and streamlined checkout generating itemized order invoices, receipts, and payment status tracking."
      },
      {
        title: "Variant Inventory & Fulfillment Control",
        description: "Tracks SKU stock levels per size and automatically reserves/deducts inventory upon confirmed checkout to prevent overselling."
      },
      {
        title: "Authenticated Admin & Store Dashboard",
        description: "Role-protected administration tools for launching collections, monitoring sales reports, and managing order fulfillment stages."
      }
    ],
    architecture: [
      {
        layer: "Full-Stack TALL Architecture",
        items: ["Laravel backend with authenticated admin & checkout validation", "Livewire reactive storefront & cart components", "Tailwind CSS mobile-first UI built with UI/UX precision", "MySQL relational product, variant, invoice & order tables"]
      }
    ],
    stack: ["Laravel", "Livewire", "Tailwind CSS", "MySQL", "E-Commerce", "Invoicing"],
    contributions: [
      {
        title: "End-to-End Storefront & Order Engine",
        detail: "Built the reactive Livewire shopping flow, variant customization, itemized checkout/invoicing, and automated stock tracking."
      },
      {
        title: "Security, Performance & Maintainability",
        detail: "Implemented authenticated admin management, clean database migrations, and responsive mobile optimization."
      }
    ]
  },
  {
    slug: "the-amen-trading",
    title: "The Amen Trading",
    subtitle: "Commercial trading and e-commerce platform uniting product catalog management, order invoicing, payment tracking, and end-to-end fulfillment.",
    category: "client",
    categoryLabel: "Client Site",
    hasDossier: false,
    client: "The Amen Trading",
    role: "Full Stack Developer",
    timeline: "2025",
    status: "Live Production Site",
    liveUrl: "https://theamentrading.com/",
    image: "assets/images/projects/amentrading.png",
    tags: ["Laravel", "Alpine.js", "MySQL"],
    metrics: [
      { value: "Live", label: "Commercial Storefront" },
      { value: "E2E", label: "Order to Fulfillment" },
      { value: "Alpine", label: "Fast Client Interactions" },
      { value: "MySQL", label: "Structured Order Ledger" }
    ],
    overview:
      "The Amen Trading needed a dependable commercial web platform to present its multi-category inventory online, issue customer orders and invoices, and track fulfillment cleanly without operational overhead.",
    solution:
      "Engineered and deployed a scalable Laravel + Alpine.js + MySQL trading platform featuring a responsive storefront, fast interactive filtering and cart state, authenticated catalog management, and end-to-end order and payment tracking.",
    features: [
      {
        title: "Multi-Category Commercial Storefront",
        description: "Organized product catalog with fast search, structured category browsing, and responsive desktop/mobile layouts."
      },
      {
        title: "Alpine.js Interactive Cart & Order Flow",
        description: "Lightweight Alpine.js cart drawer, quick-view modals, and reactive quantity/price updates keeping page loads fast."
      },
      {
        title: "Invoicing, Receipts & Fulfillment Tracking",
        description: "Captures customer billing details, itemized order records, payment verification status, and fulfillment progression from placement to delivery."
      },
      {
        title: "Role-Protected Admin & Catalog Desk",
        description: "Authenticated backend tools to manage products, categories, pricing updates, and incoming order queues."
      }
    ],
    architecture: [
      {
        layer: "Full-Stack Implementation & Hosting",
        items: ["Laravel PHP backend with authenticated admin routes", "Alpine.js reactive UI state & Tailwind CSS styling", "MySQL relational product, order & transaction schema", "Production deployment with database & API management"]
      }
    ],
    stack: ["Laravel", "Alpine.js", "MySQL", "Tailwind CSS", "PHP", "Order Management"],
    contributions: [
      {
        title: "Commercial Storefront & Order Pipeline",
        detail: "Built the customer-facing storefront, Alpine.js shopping flow, and backend order/invoice processing pipeline."
      },
      {
        title: "Production Delivery & Maintainability",
        detail: "Structured the relational MySQL schema, authenticated admin tools, and live production deployment."
      }
    ]
  },
  {
    slug: "nael-production",
    title: "Nael Production Site",
    subtitle: "Creative agency platform engineered for scalable web architecture, technical SEO, responsive UI/UX fidelity, and lead conversion.",
    category: "client",
    categoryLabel: "Client Site",
    hasDossier: false,
    client: "Nael Production",
    role: "Web Developer",
    timeline: "2025",
    status: "Production Delivery",
    liveUrl: null,
    image: "assets/images/projects/naelproduction.png",
    tags: ["Laravel", "SEO", "Tailwind"],
    metrics: [
      { value: "SEO", label: "Semantic & Meta Setup" },
      { value: "100%", label: "Responsive Breakpoints" },
      { value: "Fast", label: "Optimized Asset Delivery" },
      { value: "UI/UX", label: "Design-System Fidelity" }
    ],
    overview:
      "Creative production agencies need a fast, discoverable web platform that showcases work cleanly across devices while funneling client inquiries reliably to the business team.",
    solution:
      "Collaborated closely with UI/UX designers and agency stakeholders to deliver a responsive Laravel + Tailwind CSS brand platform with clean semantic architecture, technical SEO, fast asset loading, and integrated lead/social workflows.",
    features: [
      {
        title: "Portfolio & Service Showcase",
        description: "Structured presentation of creative services, production reels, and case highlights with sharp typographic hierarchy."
      },
      {
        title: "Technical SEO & Performance Tuning",
        description: "Implements semantic HTML, clean routing, Open Graph/Twitter metadata, and compressed media delivery for fast load times."
      },
      {
        title: "Responsive Cross-Device Experience",
        description: "Mobile-first Tailwind CSS layout tested across phones, tablets, and studio monitors."
      },
      {
        title: "Lead Inquiry & Social Integration",
        description: "Direct inquiry capture and verified social channels converting visitors into client projects."
      }
    ],
    architecture: [
      {
        layer: "Web Architecture & Delivery",
        items: ["Laravel Blade routing & modular layout templates", "Tailwind CSS utility design system", "SEO metadata & asset performance optimization", "Production deployment & long-term maintainability"]
      }
    ],
    stack: ["Laravel", "Tailwind CSS", "SEO", "JavaScript", "HTML5 / CSS3", "Performance"],
    contributions: [
      {
        title: "UI/UX Implementation, SEO & Deployment",
        detail: "Partnered with designers to translate agency brand guidelines into a fast, maintainable Laravel + Tailwind production site."
      }
    ]
  },
  {
    slug: "ast-ecommerce",
    title: "AST E-Commerce",
    subtitle: "Interactive furniture e-commerce platform featuring 3D product visualization, room-based browsing, custom order invoicing, and Filament inventory management.",
    category: "client",
    categoryLabel: "Client Site",
    hasDossier: false,
    client: "AST Trading",
    role: "Full Stack Developer",
    timeline: "2025",
    status: "Live Production Site",
    liveUrl: "https://asttrading.org/",
    image: "assets/images/projects/asttrading.png",
    tags: ["Laravel", "3D", "Filament"],
    metrics: [
      { value: "3D", label: "Interactive Product View" },
      { value: "Room", label: "Space-Based Catalog" },
      { value: "Fabric", label: "Custom Swatch Specs" },
      { value: "Filament", label: "Inventory & Order Admin" }
    ],
    overview:
      "Selling custom furniture online requires bridging physical showroom confidence with structured digital ordering—letting buyers inspect 3D geometry, choose fabrics, and submit accurate custom specifications while staff manage stock and custom production orders.",
    solution:
      "Built and deployed a full-stack Laravel + Filament + MySQL furniture platform combining interactive 3D visualization, room-oriented browsing, real-time fabric customization, custom order invoicing, and a role-protected Filament operations dashboard.",
    features: [
      {
        title: "Interactive 3D Furniture Visualization",
        description: "Allows buyers to inspect furniture proportions, finishes, and angles in 3D before placing custom orders."
      },
      {
        title: "Room-Based Browsing & Fabric Customization",
        description: "Organizes products by living, dining, bedroom, and office spaces with live upholstery fabric and color swatch selection captured directly on the order."
      },
      {
        title: "Custom Order Invoicing & Stock Management",
        description: "Tracks base SKU stock, custom fabric selections, pricing adjustments, and order payment/fulfillment states."
      },
      {
        title: "Role-Gated Filament Operations Dashboard",
        description: "Equips internal teams with Filament admin resources to manage 3D assets, swatches, inventory levels, and customer orders securely."
      }
    ],
    architecture: [
      {
        layer: "Frontend & 3D Configurator",
        items: ["Interactive 3D model viewer integration", "Tailwind CSS & responsive swatch configurator UI", "Collaborated with product/design leads on showroom UX"]
      },
      {
        layer: "Backend, Database & Deployment",
        items: ["Laravel PHP backend & authenticated Filament Admin Panel", "MySQL relational schema for SKUs, 3D assets, swatches & orders", "Production server deployment & asset delivery optimization"]
      }
    ],
    stack: ["Laravel", "Filament", "3D Visualization", "MySQL", "Tailwind CSS", "RBAC"],
    contributions: [
      {
        title: "3D Storefront & Custom Order Engine",
        detail: "Integrated interactive 3D visualization and fabric/room customization into the Laravel shopping, invoicing, and checkout pipeline."
      },
      {
        title: "Filament Admin & Production Delivery",
        detail: "Built the Filament back-office resources for complex furniture variants, inventory control, and custom order tracking in production."
      }
    ]
  },
  {
    slug: "dari-habesha",
    title: "Dari Habesha",
    subtitle: "Cultural fashion e-commerce platform with reactive Livewire filtering, order invoicing & payment tracking, size inventory control, and admin dashboards.",
    category: "client",
    categoryLabel: "Client Site",
    hasDossier: false,
    client: "Dari Habesha",
    role: "Full Stack Developer",
    timeline: "2025",
    status: "Live Production Site",
    liveUrl: "https://darihabesha.com/",
    image: "assets/images/projects/darihabesha.png",
    tags: ["Laravel", "Livewire", "Tailwind"],
    metrics: [
      { value: "Live", label: "Fashion Storefront" },
      { value: "Livewire", label: "Reactive Filtering & Cart" },
      { value: "Mobile", label: "First Checkout Flow" },
      { value: "Admin", label: "Order & Stock Desk" }
    ],
    overview:
      "Dari Habesha needed a scalable online store capable of showcasing curated Habesha fashion collections while handling high mobile social traffic, size-level inventory, and dependable order tracking.",
    solution:
      "Built and deployed a Laravel + Livewire + Tailwind CSS + MySQL fashion e-commerce platform with reactive collection browsing, seamless mobile checkout, itemized order records, and an authenticated admin dashboard.",
    features: [
      {
        title: "Curated Collections & Reactive Filtering",
        description: "Editorial collection showcases with instant Livewire category and size filtering without full-page reloads."
      },
      {
        title: "Mobile-First Checkout & Order Invoicing",
        description: "Frictionless smartphone checkout generating structured order summaries, receipts, and payment verification tracking."
      },
      {
        title: "Size Inventory & Admin Operations",
        description: "Role-protected backend dashboard for managing garment variants, stock quantities, and order fulfillment workflows."
      }
    ],
    architecture: [
      {
        layer: "TALL Stack Commerce & Hosting",
        items: ["Laravel core backend with authenticated admin controls", "Livewire reactive catalog & cart components", "Tailwind CSS mobile-first layout", "MySQL persistence deployed in production"]
      }
    ],
    stack: ["Laravel", "Livewire", "Tailwind CSS", "MySQL", "E-Commerce", "Mobile-First UI"],
    contributions: [
      {
        title: "Full-Stack Storefront & Admin Deployment",
        detail: "Engineered the responsive collection storefront, Livewire cart/checkout flow, size-stock management, and live production deployment."
      }
    ]
  },
  {
    slug: "neqdem-newsletter",
    title: "Neqdem Newsletter",
    subtitle: "Editorial publishing CMS engineered for structured issue management, role-based editorial workflows, clean reading UX, and production reliability.",
    category: "cms",
    categoryLabel: "CMS",
    hasDossier: false,
    client: "Neqdem / The Amen Trading",
    role: "CMS Developer",
    timeline: "2025",
    status: "Live CMS Platform",
    liveUrl: "https://newsletterv1.theamentrading.com/",
    image: "assets/images/projects/neqedem.jpg",
    tags: ["Newsletter", "CMS", "Publishing"],
    metrics: [
      { value: "Live", label: "Editorial Publishing" },
      { value: "Clean", label: "Reading Typography" },
      { value: "CMS", label: "Structured Issues" },
      { value: "SEO", label: "Search-Ready Archive" }
    ],
    overview:
      "Editorial publications need a structured web-publishing CMS where editors can compose and archive issues securely while delivering distraction-free readability across desktop and mobile.",
    solution:
      "Built and deployed a tailored CMS for Neqdem Newsletter featuring role-gated editorial publishing, structured issue archives, clean typographic hierarchy, and SEO-ready metadata.",
    features: [
      {
        title: "Structured Issue & Article Publishing",
        description: "Authenticated editorial workflow enabling authors to compose, format, and publish newsletter issues with consistent branding."
      },
      {
        title: "Reader-First Typography & Responsive Layout",
        description: "Balanced reading measures and responsive grids tested across mobile and desktop screens."
      },
      {
        title: "Searchable Archive & Maintainability",
        description: "Clean URL structure and metadata ensuring past editions remain discoverable and easy to maintain."
      }
    ],
    architecture: [
      {
        layer: "CMS Architecture & Delivery",
        items: ["Structured CMS content model & authenticated editor panel", "Responsive editorial templates & SEO metadata", "Production server deployment & performance optimization"]
      }
    ],
    stack: ["CMS", "Editorial Publishing", "Responsive UI", "SEO", "Maintainability"],
    contributions: [
      {
        title: "Editorial CMS Architecture & Deployment",
        detail: "Delivered the publishing workflow, issue archive structure, responsive UI, and live production deployment in coordination with editorial stakeholders."
      }
    ]
  },
  {
    slug: "sole-safe",
    title: "Sole Safe",
    subtitle: "Brand and campaign CMS built with modular content blocks, authenticated admin management, responsive UI/UX fidelity, and fast production hosting.",
    category: "cms",
    categoryLabel: "CMS",
    hasDossier: false,
    client: "Sole Safe",
    role: "CMS Developer",
    timeline: "2025",
    status: "Live CMS Platform",
    liveUrl: "https://sole-safe-v5.theamentrading.com/",
    image: "assets/images/projects/solesafe.png",
    tags: ["CMS", "Brand", "Content"],
    metrics: [
      { value: "Live", label: "Brand Showcase" },
      { value: "Modular", label: "Campaign Blocks" },
      { value: "CMS", label: "Authenticated Editing" },
      { value: "100%", label: "Responsive Brand UI" }
    ],
    overview:
      "Consumer brands launch frequent promotional campaigns and need a maintainable CMS that lets marketing teams update pages, visuals, and business details without engineering bottlenecks.",
    solution:
      "Built and deployed a modular brand CMS for Sole Safe with authenticated content management, reusable campaign sections, responsive cross-device styling, and reliable production hosting.",
    features: [
      {
        title: "Modular Campaign Page Builder",
        description: "Reusable hero banners, product highlights, FAQs, and call-to-action sections tailored for rapid marketing launches."
      },
      {
        title: "Authenticated Brand Content Control",
        description: "Role-protected CMS interface allowing brand managers to maintain structured copy and media safely."
      },
      {
        title: "UI/UX Fidelity & Mobile Performance",
        description: "Responsive layouts optimized for mobile visitors arriving from social campaigns."
      }
    ],
    architecture: [
      {
        layer: "CMS & Production Delivery",
        items: ["Modular CMS section schema & authenticated admin access", "Responsive campaign templates aligned with brand UI/UX", "Production deployment & optimized media rendering"]
      }
    ],
    stack: ["CMS", "Brand Strategy", "Campaign Pages", "Responsive UI", "Production Hosting"],
    contributions: [
      {
        title: "Campaign CMS Build & Deployment",
        detail: "Built the modular content templates, authenticated admin workflow, and responsive production site in collaboration with brand and design teams."
      }
    ]
  },
  {
    slug: "tboss",
    title: "Tboss",
    subtitle: "Garment and apparel CMS designed for structured product catalogs, visual brand storytelling, authenticated catalog updates, and production reliability.",
    category: "cms",
    categoryLabel: "CMS",
    hasDossier: false,
    client: "Tboss Garment",
    role: "CMS Developer",
    timeline: "2025",
    status: "Live CMS Platform",
    liveUrl: "https://tboss-garment-v2.theamentrading.com/",
    image: "assets/images/projects/tboss.png",
    tags: ["CMS", "Garments", "Catalog"],
    metrics: [
      { value: "Live", label: "Garment Showcase" },
      { value: "Catalog", label: "Structured Lines" },
      { value: "CMS", label: "Role-Gated Updates" },
      { value: "Visual", label: "Brand Storytelling" }
    ],
    overview:
      "Apparel and garment manufacturers need an organized digital catalog to present production lines, fabric capabilities, and finished collections to wholesale buyers and retail partners.",
    solution:
      "Delivered and deployed a garment-focused CMS for Tboss combining strong visual brand storytelling with an authenticated, easy-to-maintain product and collection catalog.",
    features: [
      {
        title: "Structured Garment & Line Catalog",
        description: "Organizes apparel categories, product lines, and garment specifications in a clean, buyer-friendly browsing structure."
      },
      {
        title: "Visual Brand Storytelling & Responsive UI",
        description: "Highlights manufacturing quality and lookbook photography with consistent responsive styling across devices."
      },
      {
        title: "Authenticated Content & Catalog Admin",
        description: "Empowers internal staff to add collections, update product imagery, and manage inquiry touchpoints without code changes."
      }
    ],
    architecture: [
      {
        layer: "CMS & Catalog Layer",
        items: ["Structured garment catalog content model & authenticated admin", "Responsive showcase & lookbook templates", "Production deployment with fast image delivery"]
      }
    ],
    stack: ["CMS", "Garments", "Catalog", "Responsive UI", "Production Hosting"],
    contributions: [
      {
        title: "Garment CMS & Catalog Delivery",
        detail: "Built and deployed the Tboss garment showcase, structured catalog models, and maintainable admin workflows."
      }
    ]
  }
];
