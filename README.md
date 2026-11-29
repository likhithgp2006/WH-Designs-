# 🚍 WH DESIGNS — WORK HITS DIFFERENT
### Next-Generation 3D Bus Body Graphics, Fleet Livery & Digital Name Board Platform

[![Vite](https://img.shields.io/badge/Vite-6.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-Proprietary-E10600?style=for-the-badge)]()

---

## 📌 Project Overview & Client Recognition

This production-grade web platform was custom-designed and engineered exclusively for **WH Designs Automotive Studio**, South India's premier commercial vehicle styling and livery design powerhouse.

- **Client / Head Designer**: **Anoop C A** (`+91 79758 41156`)
- **Direct Contact / Studio**: **Ayush Chinchu** (`+91 79755 70965`)
- **Studio Operations Manager**: **Bisaj Gowda L** (`+91 80507 34895`)
- **Studio Email**: **witcherdesigne@gmail.com**
- **Client Instagram**: [@itz_anoop_ca](https://www.instagram.com/itz_anoop_ca)
- **Studio Location**: Bangalore / South India Fleet Operations
- **Tagline**: *"WORK HITS DIFFERENT"*

---

## ✨ Signature Features

### 🎨 1. Dark Automotive Aesthetic
- Pure Onyx Black (`#000000`) canvas with Racing Red (`#E10600`) neon highlights.
- Fluid sliding navigation indicator that dynamically tracks active sections.
- 3-second cinematic teaser intro with auto-fade and direct Home landing.
- Fully responsive across mobile smartphones, iPads/tablets, and high-DPI desktop screens.

### 🛡️ 2. Intellectual Property & Anti-Theft Security
- **Anti-Download Shield**: Transparent protection layers disabling right-click "Save Image As".
- **Screenshot Mitigation**: PrintScreen interception and clipboard blanking.
- **Dynamic Signature Watermarks**: High-resolution diagonal watermarks (`WH DESIGNS / WORK HITS DIFFERENT • COPYRIGHT PROTECTED`) automatically overlaid on all showcase angles and walkaround videos.
- **Shortcut Guard**: Disables source inspection shortcuts (`Ctrl+S`, `Ctrl+U`, `Ctrl+Shift+S`).

### 🔍 3. Multi-Angle Inspection Lightbox & Walkaround Video
- **5+ Perspective Showcase**: Enables viewers to inspect full vehicle angles (Front, Left Profile, Right Profile, Rear Hood, and Roof/Cowl details).
- **Optional 360° Walkaround Video**: Built-in protected video player supporting direct file uploads (`.mp4`, `.webm`, `.mov`) and video URLs.

### ⚡ 4. Supabase Cloud Database Integration
- Connected directly to **Supabase Cloud PostgreSQL** (`maxiezukvfjmvdwqnzvo`).
- Real-time client quotes, booking briefs, and enquiry tracking.
- Row-Level Security (RLS) configured for instant, secure submissions from the web client.

### 🔐 5. Armored Admin Portal
- Multi-layer password encryption utilizing an **HMAC-SHA256 server pepper** and **12-round bcrypt**.
- **Brute-Force Lockout Defense**: 5 consecutive failed attempts trigger an automated 15-minute security quarantine.
- Full CRUD for Portfolio showcase, multi-file uploads, team profiles, and enquiry triage.

---

## 🛠️ Tech Stack & Architecture

```
Anoop (WH-Designs)
├── client/                     # High-Performance Vite + React SPA
│   ├── public/assets/          # High-resolution logos, video animations, media
│   ├── src/
│   │   ├── components/         # Navbar, LightboxModal, Contact, IntroAnimation, Footer
│   │   ├── pages/              # HomePage, PortfolioPage, AboutPage, LoginPage, AdminDashboard
│   │   ├── context/            # AuthContext, ToastContext
│   │   ├── services/           # Axios API layer & fallback stores
│   │   └── supabase.js         # Supabase client connector
│   └── vercel.json             # Vercel SPA routing & rewrites configuration
├── server/                     # Node.js + Express API Backend
│   ├── src/
│   │   ├── config/             # DB & Cloudinary drivers
│   │   ├── controllers/        # Auth, Design, Team, Contact controllers
│   │   ├── middleware/         # Upload (Multer 50MB), Auth, Error handling
│   │   ├── models/             # User (PEPPER+Bcrypt), Design, Enquiry, Team
│   │   └── routes/             # RESTful API Endpoints
│   └── uploads/                # Local storage fallback for vehicle media
├── package.json                # Root build orchestrator
├── vercel.json                 # Universal Vercel deployment configuration
└── .gitignore                  # Git hygiene exclusions
```

---

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18 or v20+)
- npm or yarn

### 1. Installation
Clone the repository and install dependencies:
```bash
# Clone repository
git clone https://github.com/likhithgp2006/WH-Designs-.git
cd WH-Designs-

# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

### 2. Environment Variables
Create `.env` in `client`:
```env
VITE_SUPABASE_URL=https://maxiezukvfjmvdwqnzvo.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_8m0J8cnz3e1VEFK9STJLmg_RTkMp9xm
```

Create `.env` in `server`:
```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
JWT_SECRET=wh_designs_super_secret_jwt_key_2026_work_hits_different
```

### 3. Running Development Servers
```bash
# Terminal 1: Run client
cd client
npm run dev

# Terminal 2: Run server
cd server
npm run dev
```

- **Frontend**: [http://localhost:5173](http://localhost:5173)
- **Admin Portal**: [http://localhost:5173/login](http://localhost:5173/login)
- **Backend API**: [http://localhost:5000](http://localhost:5000)

---

## 🌐 Deploying on Vercel

1. Import this repository into **[Vercel](https://vercel.com/new)**.
2. The project is already equipped with root **`vercel.json`** for automated Vite detection.
3. In **Project Settings** → **Environment Variables**, provide:
   - `VITE_SUPABASE_URL` = `https://maxiezukvfjmvdwqnzvo.supabase.co`
   - `VITE_SUPABASE_ANON_KEY` = `sb_publishable_8m0J8cnz3e1VEFK9STJLmg_RTkMp9xm`
4. Click **Deploy**.

---

## 📞 Studio Contact & Commissioning

For bespoke 3D bus liveries, fleet overhauls, or LED display installations:

- **Head Designer**: Anoop C A — `+91 79758 41156`
- **Direct Contact**: Ayush Chinchu — `+91 79755 70965`
- **Studio Operations**: Bisaj Gowda L — `+91 80507 34895`
- **Email Inquiries**: `witcherdesigne@gmail.com`
- **WhatsApp**: [Chat directly with Anoop on WhatsApp](https://wa.me/917975841156)
- **Official Website**: *WH Designs Automotive Studio*

---

© 2026 WH Designs Automotive Studio. All rights reserved. Handcrafted for client **Anoop C A**.
