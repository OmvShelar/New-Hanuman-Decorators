# New Hanuman Decorators (`न्यू हनुमान डेकोरेटर्स`)

A full-stack luxury event decoration platform and owner-controlled CMS built with **React (Vite + Tailwind CSS + GSAP + Framer Motion + Swiper)** and **Node.js (Express + MongoDB + Mongoose + Cloudinary + JWT + Nodemailer)**.

---

## Project Structure

```text
e:\Hanuman Decorators\
├── backend/
│   ├── config/          # MongoDB & Cloudinary configuration
│   ├── controllers/     # Public API, Auth, CMS, Media & Enquiry controllers
│   ├── middleware/      # JWT auth guard, Zod validation, rate limiters, Multer, error handling
│   ├── models/          # 12 Mongoose schemas (Admin, SiteSettings, HomepageContent, AboutContent, Service, Project, GalleryImage, Testimonial, Enquiry, FAQ, NavigationItem, SEOSettings)
│   ├── routes/          # /api/public, /api/admin/auth, /api/admin
│   ├── scripts/         # seedAdmin.js (owner setup) & seedContent.js (initial CMS data)
│   ├── services/        # Cloudinary/local media upload & Nodemailer email notifications
│   ├── uploads/         # Curated seed visuals & local dev upload fallback
│   ├── utils/           # ApiError, ApiResponse, Zod validators
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── public/          # Bespoke SVG favicon
│   ├── src/
│   │   ├── admin/       # Owner-only SaaS CMS (/admin/login, /admin/dashboard, all modules)
│   │   ├── components/  # Brand SVG logo, CinematicLoader, GSAP scroll primitives, Navbar, Footer, EnquiryForm, Lightbox
│   │   ├── context/     # SiteContext, AuthContext, ToastContext
│   │   ├── layouts/     # PublicLayout
│   │   ├── pages/       # Home, About, Services, ServiceDetail, Projects, ProjectDetail, Gallery, Contact, FAQ, Legal
│   │   ├── services/    # Axios API client
│   │   └── utils/       # Cloudinary responsive URL & WhatsApp link helpers
│   ├── .env.example
│   └── vercel.json
└── README.md
```

---

## Local Setup Instructions

### 1. Prerequisites
- Node.js 18+ (tested on Node v21.7.3)
- MongoDB running locally (`mongodb://127.0.0.1:27017`) or a **MongoDB Atlas** cluster URI

### 2. Configure Backend Environment
```bash
cd backend
cp .env.example .env
```
Edit `backend/.env`:
- Set `MONGO_URI` (local or MongoDB Atlas connection string)
- Set a strong random `JWT_SECRET` (64+ characters)
- Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- Optionally set `SMTP_*` and `ADMIN_NOTIFICATION_EMAIL` for enquiry & password-reset emails

### 3. Install Dependencies & Seed Initial CMS Content
```bash
# Backend
cd backend
npm install
npm run seed:content

# Frontend
cd ../frontend
cp .env.example .env
npm install
```

### 4. Initialize the Owner Administrator Account (One-Time Setup)
No default admin password is ever hardcoded in the source code. Run the interactive CLI setup script to create your owner account:
```bash
cd backend
npm run seed:admin
```
Or pass via environment variables (`INITIAL_ADMIN_EMAIL`, `INITIAL_ADMIN_PASSWORD`, `INITIAL_ADMIN_NAME`) or flags:
```bash
node scripts/seedAdmin.js --name="Owner" --email="owner@yourdomain.com" --password="YourStrongPassword"
```

### 5. Run Development Servers
In two terminals:
```bash
# Terminal 1 (Backend on :5000)
cd backend
npm run dev

# Terminal 2 (Frontend on :5173)
cd frontend
npm run dev
```
- Public Website: `http://localhost:5173/`
- Owner Admin Login: `http://localhost:5173/admin/login`

---

## Production Deployment Guide

### MongoDB Atlas
1. Create a free/dedicated M0/M10 cluster in MongoDB Atlas.
2. Create a database user and allow IP access for your backend hosting provider.
3. Copy the SRV URI into `MONGO_URI`.

### Cloudinary Setup
1. Create a Cloudinary account and obtain `Cloud Name`, `API Key`, and `API Secret`.
2. Add them to backend environment variables (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`).
3. All CMS image/video uploads automatically stream to Cloudinary under `new-hanuman-decorators/` with automatic WebP/AVIF & quality optimization.

### Backend (Render / Railway)
- Root Directory: `backend`
- Build Command: `npm install`
- Start Command: `npm start`
- Set environment variables: `NODE_ENV=production`, `PORT`, `MONGO_URI`, `JWT_SECRET`, `FRONTEND_URL` (your Vercel domain), `PUBLIC_SITE_URL`, `CLOUDINARY_*`, `SMTP_*`.
- After first deploy, run `npm run seed:content` and `npm run seed:admin` once from the Render/Railway shell.

### Frontend (Vercel)
- Root Directory: `frontend`
- Build Command: `npm run build`
- Output Directory: `dist`
- Environment Variables:
  - `VITE_API_BASE_URL=https://your-backend-domain.onrender.com/api`
  - `VITE_MEDIA_BASE_URL=https://your-backend-domain.onrender.com`
  - `VITE_SITE_URL=https://your-frontend-domain.vercel.app`
- `frontend/vercel.json` handles SPA route rewrites automatically.
