# 🚀 Pick Tech - Premium Software Development Company Website

<div align="center">

![Pick Tech Banner](https://img.shields.io/badge/Pick%20Tech-Software%20Development-blue?style=for-the-badge&logo=code)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-blue?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green?style=for-the-badge&logo=mongodb)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)]()

*A modern, full-featured software company website built with Next.js 16, featuring authentication, dashboard, and internationalization support.*

[**Live Demo**](https://pick-tech.vercel.app) | [**Report Bug**](https://github.com/ahmedAbdelal96/pick-tech/issues) | [**Request Feature**](https://github.com/ahmedAbdelal96/pick-tech/issues)

</div>

---

## ✨ Features

### 🎨 Design & UI
- **Modern UI** with Tailwind CSS 4 and Radix UI components
- **Dark/Light Mode** with seamless theme switching
- **Responsive Design** - Fully optimized for mobile, tablet, and desktop
- **Smooth Animations** - Framer Motion style transitions
- **Shadcn/UI Components** - Beautiful, accessible component library

### 🔐 Authentication & Users
- **NextAuth.js** authentication with multiple providers
  - Email/Password credentials
  - Google OAuth integration
- **JWT Session** management with 30-day expiry
- **Protected Routes** for dashboard and admin areas
- **Role-based Access Control** (user, admin)

### 📊 Dashboard
- **User Dashboard** with profile management
- **Projects Showcase** management
- **Reviews & Testimonials** system
- **Analytics-ready** architecture

### 🌐 Internationalization
- **Multi-language Support** (English & Arabic ready)
- **next-intl** for seamless translations
- **RTL Layout** support

### 📧 API & Backend
- **RESTful API** routes with Next.js
- **MongoDB** database with Mongoose ODM
- **Contact Form** with email notification via Nodemailer
- **Projects API** for portfolio management
- **Reviews API** for testimonials

### 🚀 Performance
- **Next.js 16** with Turbopack
- **Image Optimization** with next/image
- **Font Optimization** with next/font
- **Server-Side Rendering** and Static Generation

---

## 🛠️ Tech Stack

<div align="center">

| Category | Technology |
|----------|------------|
| **Framework** | Next.js 16 (App Router) |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 |
| **UI Components** | Radix UI + Shadcn/UI |
| **Authentication** | NextAuth.js v4 |
| **Database** | MongoDB + Mongoose |
| **i18n** | next-intl |
| **Forms** | React Hook Form + Zod |
| **Charts** | Recharts |
| **Email** | Nodemailer |

</div>

---

## 📁 Project Structure

```
pick-tech/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/          # NextAuth endpoints
│   │   ├── contact/       # Contact form API
│   │   ├── projects/      # Projects CRUD
│   │   └── reviews/       # Reviews API
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   └── [pages]/           # Public pages (about, services, etc.)
├── components/
│   ├── layout/            # Navbar, Footer
│   ├── sections/          # Page sections (Hero, Services, etc.)
│   ├── ui/                # Shadcn/UI components
│   └── dashboard/         # Dashboard components
├── lib/                   # Utilities & configurations
│   ├── auth.ts            # NextAuth configuration
│   ├── mongodb.ts         # MongoDB connection
│   └── utils.ts           # Helper functions
├── proxy.ts               # Next.js proxy/middleware
├── config.ts              # App configuration
└── messages/              # i18n translation files
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ (recommended: 22+)
- **MongoDB** (local or Atlas cloud)
- **npm** / **pnpm** / **yarn**

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/ahmedAbdelal96/pick-tech.git
cd pick-tech
```

2. **Install dependencies**
```bash
npm install
# or
pnpm install
```

3. **Environment Variables**
Create a `.env` file in the root directory:

```env
# MongoDB
MONGODB_URI=mongodb://localhost:27017/pick-tech

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-change-in-production

# Google OAuth (optional)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open** [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with Turbopack |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 🔑 Key Features Explained

### Authentication Flow
```
User → /auth/signin → NextAuth → JWT → Session
                                    ↓
                            Protected Routes
                                    ↓
                              Dashboard
```

### API Architecture
```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Client    │ ──► │  Next.js    │ ──► │   MongoDB   │
│   (React)   │     │    API      │     │  (Mongoose) │
└─────────────┘     └─────────────┘     └─────────────┘
                         │
                         ▼
                  ┌─────────────┐
                  │  Nodemailer │
                  │   (Email)   │
                  └─────────────┘
```

---

## 🎯 Pages

| Page | Route | Description |
|------|-------|-------------|
| **Home** | `/` | Landing page with hero, services, projects |
| **About** | `/about` | Company information |
| **Services** | `/services` | Software development services |
| **Projects** | `/projects` | Portfolio showcase |
| **Reviews** | `/reviews` | Customer testimonials |
| **Contact** | `/contact` | Contact form |
| **Dashboard** | `/dashboard` | User dashboard (protected) |
| **Sign In** | `/auth/signin` | Login page |
| **Sign Up** | `/auth/signup` | Registration page |

---

## 🔧 Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MONGODB_URI` | Yes | MongoDB connection string |
| `NEXTAUTH_URL` | Yes | Your site URL (for production) |
| `NEXTAUTH_SECRET` | Yes | Secret key for JWT encryption |
| `GOOGLE_CLIENT_ID` | No | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | No | Google OAuth client secret |

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Ahmed Abdelal**
- GitHub: [@ahmedAbdelal96](https://github.com/ahmedAbdelal96)
- Project Link: [https://github.com/ahmedAbdelal96/pick-tech](https://github.com/ahmedAbdelal96/pick-tech)

---

<div align="center">

**Built with ❤️ using Next.js 16 & TypeScript**

**Star this repo if you find it helpful! ⭐**

</div>