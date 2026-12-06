# Hedge Pensions Trust — Official Web Portal & Digital Hub

[![Zero Build](https://img.shields.io/badge/Architecture-Zero--Build%20(Pure%20Vanilla)-blue.svg)](#technology-stack)
[![Act 766 Compliant](https://img.shields.io/badge/Regulatory-NPRA%20Act%20766%20Compliant-gold.svg)](#regulatory-compliance)
[![Mobile Friendly](https://img.shields.io/badge/Responsive-100%25%20Mobile%20Optimized-success.svg)](#mobile-responsiveness)
[![Deployment Ready](https://img.shields.io/badge/Deployment-XAMPP%20%2F%20Apache%20%2F%20Nginx%20Ready-emerald.svg)](#deployment)

A modern, high-performance, mobile-first web portal and digital services hub for **Hedge Pensions Trust**, a foremost licensed Corporate Trustee under Ghana's **National Pensions Act, 2008 (Act 766)**. Tailored specifically for public sector contributors (Civil and Local Government Staff Association of Ghana — CLOGSAG), corporate institutions, and individual contributors across all 16 administrative regions.

---

## 🌟 Key Highlights & Features

### 1. Career-Stage Pension Navigator (`index.html`)
- Interactive stage-based guidance categorized into **Early Career (20s–30s)**, **Mid-Career (30s–40s)**, **Pre-Retirement (50s–59)**, and **Dignified Retirement (60+)**.
- Dynamic card updates illustrating action steps, recommended tier contributions, and mortgage collateral eligibility.

### 2. Services & Schemes (`schemes.html`)
- **Retirement Planning**: Retirement guidance and transition planning for members and employers.
- **Personal Pensions**: Structured two-pocket retirement savings for informal sector traders, entrepreneurs, and sole proprietors.
- **Corporate Pensions**: Tier 2 occupational and Tier 3 corporate pension schemes for employers and institutions.
- **Pempamsie Housing Scheme**: Collateralized pension mortgage program enabling members to secure home financing using accrued Tier 2 & Tier 3 balances.
- **Scheme Comparison Matrix**: Detailed side-by-side desktop table and mobile-optimized card layout.

### 3. Statutory Downloads & Forms Center (`downloads.html`)
- **Authentic Statutory PDF Documents**: Direct native downloads of verified, NPRA-compliant enrollment kits and claim packages:
  - *Tier 2 Occupational Scheme Enrollment Form* (Form HPT-E2)
  - *Tier 3 Provident Fund Enrollment Form* (Form HPT-E3)
  - *Tier 2 Statutory Claim Form* (Form HPT-C1)
  - *Survivor's & Estate Beneficiary Claim Form* (Form HPT-SC2)
  - *Member Bio-Data & Ghana Card Update Form* (Form HPT-MU4)
  - *Pempamsie Housing Scheme Collateral Application* (Form PHS-01)
  - *Online Portal User Guide*
- **Instant Search & Category Filters**: Real-time filtering by keyword and category pills (*All Documents*, *Enrollment*, *Claims & Benefits*, *Member Records*, *Housing & Guides*).
- **Interactive Form Preview Modal**: Instant in-browser inspection with quick download links.

### 4. Nationwide Regional Secretariat Directory (`contact.html`)
- **Authentic Physical Addresses & Direct GPS**: Covers all 10 established regional secretariats across Ghana (Greater Accra Head Office, Ashanti, Bono, Central, Eastern, Northern, Upper East, Upper West, Western, and Volta).
- **Consolidated Central Postal Address**: Official postal routing (`P.O. Box M336, Ministries-Accra`) displayed on all regional desks.
- **Direct Communication Links**: One-tap telephone links (`tel:`) and direct regional email addresses (`mailto:`).
- **Interactive Branch Search**: Real-time text search filtering branches by city, street, telephone, or region name.
- **Accra Campus Enclave Map**: Authentic photograph of the **CLOGSAG National Secretariat Building** (Ministries, Accra) with live status tags and direct navigation coordinates.

### 5. Digital Access Hub & Portals (`portal.html`)
- **Member Self-Service Gateway**: Secure entry point for civil servants and contributors to track Tier 2/Tier 3 balances, view statements, and monitor claims.
- **Employer Administration Desk**: Portal for HR officers and payroll managers to submit monthly schedules, reconcile contributions, and register new staff.
- **Mobile USSD Quick-Access Guide**: Instructions for members to check accumulated balances offline on any mobile device.

### 6. News & Impact (`news.html`)
- **Photo-Led Features**: Highlights the Pempamsie Housing Scheme, member services, and HPT facilities using existing site photography.
- **Events & Programmes**: Provides a dedicated space for confirmed notices, dates, and event recaps.

---

## 📱 Mobile-First Architecture & Responsiveness

The portal is engineered to deliver a seamless experience on all screen sizes (from 320px compact phones up to 4K displays):
- **Universal Viewport & Overflow Shield**: Enforced `overflow-x: hidden; max-width: 100%` on root documents preventing horizontal scrolling or drifting.
- **Responsive Layout Grid**: All grids fluidly adapt (`grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4`) to eliminate cramped text or clipped cards.
- **iOS Safari Auto-Zoom Shield**: Form fields configured with `font-size: 16px !important` and `min-height: 44px` to prevent unexpected automatic zooming when focusing inputs on Apple devices.
- **Touch-Friendly Slide-Out Drawer**: Mobile navigation with backdrop blur, touch scrolling, and automatic drawer closing when any link is selected.
- **Accessible Tap Targets**: All buttons, chips, and links meet WCAG AA touch target dimensions (minimum 44 × 44 px).

---

## 💻 Technology Stack

This project follows a **Zero-Build Architecture**, meaning it requires **zero compilation, zero bundlers, and zero build commands** before deployment:

| Layer | Technologies Used |
|---|---|
| **Structure** | Semantic HTML5, accessible ARIA attributes, meta viewport controls |
| **Styling** | Vanilla CSS3, custom Design Tokens (CSS custom properties), Glassmorphism, Micro-animations |
| **Icons & Typography** | Google Fonts ([Inter](https://fonts.google.com/specimen/Inter)), Google Material Symbols Outlined |
| **Logic & Interactivity** | Vanilla JavaScript (ES6+ modules for navigation, homepage motion, filtering, and modals) |
| **Documents** | Authentic statutory PDF documents in `assets/docs/` |
| **Target Deployment** | Any web server: XAMPP (`htdocs`), Apache, Nginx, GitHub Pages, or cPanel |

### Color Palette ("Sovereign Trust")
- **Primary Navy Midnight**: `#0B192C` / `#1E3E62` (Authority, stability, institutional strength)
- **Sovereign Gold / Amber**: `#D4A017` / `#B8860B` (Prosperity, pension wealth, warmth)
- **Canvas / Surface**: `#F8FAFC` / `#FFFFFF` (Clarity, readability, accessibility)
- **Text & Contrast**: High-contrast slate tones adhering strictly to WCAG 2.1 AA standards

---

## 📁 Repository Directory Structure

```text
Hedge-landing/
│
├── index.html              # Homepage: Hero, Trust Metrics, Career Stages, savings and home scenes
├── about.html              # Corporate Profile: History, Board, Executive Leadership, Mission & Vision
├── schemes.html            # Schemes & Services: Tier 2, Tier 3, Personal, Master Trust, Pempamsie
├── downloads.html          # Forms & Document Center: Filterable statutory PDF downloads
├── contact.html            # Regional Secretariat Directory: 10 offices, GPS coordinates, inquiry form
├── portal.html             # Member & Employer Access Hub: Login gateways & USSD balance guide
├── news.html               # News & Impact: Scheme, member-service, facility, and programme features
├── README.md               # Project documentation and developer guide
├── .gitignore              # Git ignore configuration
│
└── assets/
    ├── css/
    │   ├── style.css       # Core design system, CSS variables, typography, global layout, responsive rules
    │   ├── components.css  # Bento cards, modal popups, badges, form controls, toast alerts
    │   └── news.css        # Responsive News & Impact page layouts and story cards
    │
    ├── js/
    │   ├── main.js         # Mobile drawer, navigation highlight, scroll physics, back-to-top button
    │   ├── downloads.js    # Document search, category filter pills, modal preview, download toast
    │   ├── contact.js      # Regional branch search filter, FAQ accordion, contact form validation
    │   └── schemes.js      # Scheme filter tabs and quick navigation
    │
    ├── docs/               # Official statutory PDF forms & guides
    │   ├── Tier_2_Enrollment_Form.pdf
    │   ├── Tier_3_Enrollment_Form.pdf
    │   ├── Tier_2_Claim_Form.pdf
    │   ├── Survivors_Claim_Form.pdf
    │   ├── Member_Update_Form.pdf
    │   ├── Pempamsie_Housing_Scheme_Application_Form.pdf
    │   └── Online_Portal_Guide.pdf
    │
    └── images/             # Logos, leadership portraits, building photos, and scheme graphics
```

---

## 🚀 Getting Started & Local Development

Because this project uses a pure zero-build architecture, no installation of `npm` packages or build tools is necessary.

### 1. Clone the Repository
```bash
git clone git@github.com:ekafui07/Hedge-landing.git
cd Hedge-landing
```

### 2. Run Locally

#### Option A: Python Built-in Server (Recommended)
```bash
# Python 3
python3 -m http.server 8080
```
Open your browser and navigate to:
```text
http://localhost:8080/
```

#### Option B: PHP Built-in Server
```bash
php -S localhost:8080
```

#### Option C: Node.js `npx serve`
```bash
npx serve . -l 8080
```

#### Option D: VS Code Live Server
1. Open the project folder in Visual Studio Code.
2. Right-click on `index.html` and select **"Open with Live Server"**.

---

## 🌐 Production Deployment

### 1. Deploying to XAMPP / WAMP / MAMP
1. Copy the entire `Hedge-landing` folder into your web root directory (e.g., `C:\xampp\htdocs\hedge` or `/var/www/html/hedge`).
2. Start the Apache service in the XAMPP Control Panel.
3. Access the site at `http://localhost/hedge/`.

### 2. Deploying to GitHub Pages
1. Go to your repository on GitHub (`ekafui07/Hedge-landing`).
2. Navigate to **Settings** > **Pages**.
3. Under **Branch**, select `main` and root folder `/ (root)`.
4. Click **Save**. Your site will be published at `https://ekafui07.github.io/Hedge-landing/`.

### 3. Deploying to Apache / Nginx / cPanel
- Upload all root files and the `assets/` directory directly to your `public_html/` folder via SFTP or cPanel File Manager.
- Ensure proper MIME types for `.pdf`, `.svg`, and web fonts are configured on your web server.

## ⚡ Urgent Help WhatsApp

Edit `assets/js/urgent-help-config.js` to update the WhatsApp number, office days and hours, timezone, response-time text, offline reply estimate, and topic messages. Run the focused office-hours tests with `node --test tests/urgent-help-hours.test.cjs`.

## 🌿 Homepage showcase, cultural artwork & motion

- The “Trusted by” marquee sits directly above the footer and stays hidden while the `employers` array in `assets/js/home-experience.js` is empty. Current entries use logos located on official organization websites; ambiguous or unverified entries are omitted rather than shown as placeholders. Add or remove partners in that array, with approved logo files under `assets/employers/` and an optional official-site link.
- Homepage colors and motion settings are CSS custom properties near the top of `assets/css/style.css`, including the Ghana-inspired green, red, gold and warm canvas tokens, plus the employer marquee's direction and duration.
- The Adinkra symbol names, meanings and intended placements are documented in `assets/images/adinkra-symbols.svg`. Have the stylised interpretations reviewed by a knowledgeable designer and replace them with official or licensed artwork where appropriate.
- The homepage scenes, optional logo loop, scroll reveals and remaining counters respect the visitor's reduced-motion preference.

---

## 🏛️ Regulatory & Statutory Information

- **Governing Regulator**: National Pensions Regulatory Authority (NPRA), Ghana.
- **Primary Legislation**: National Pensions Act, 2008 (Act 766) and National Pensions (Amendment) Act, 2014 (Act 883).
- **Mandatory Requirements**: All submitted member enrollment and claim applications must be accompanied by a certified biometric Ghana Card ID copy and employer endorsement stamp.

---

## 🛡️ License & Copyright

&copy; Hedge Pensions Trust. All Rights Reserved.  
All brand identities, statutory schemes, and official documents belong to Hedge Pensions Trust and the Civil and Local Government Staff Association of Ghana (CLOGSAG).
