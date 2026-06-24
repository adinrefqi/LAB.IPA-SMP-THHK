# LabStream
## SMP Tunas Hidup Harapan Kita - Sistem Manajemen Laboratorium IPA

---

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=flat-square&logo=tailwind-css)
![Supabase](https://img.shields.io/badge/Supabase-Latest-3ECF8E?style=flat-square&logo=supabase)
![Vercel](https://img.shields.io/badge/Vercel-Deploy-black?style=flat-square&logo=vercel)

---

## 🎯 Tentang Aplikasi

**LabStream** adalah sistem manajemen laboratorium IPA digital untuk SMP Tunas Hidup Harapan Kita. Aplikasi ini menghubungkan siswa, guru, dan laboran dalam satu platform terpusat untuk mengelola praktikum dan inventory laboratorium.

### Fitur Utama

- 📦 **Inventory Management** - Tracking alat dan bahan dengan QR code
- 🔬 **Modul Praktikum** - Akses materi dan prosedur eksperimen
- 📓 **Digital Lab Notebook** - Catat data eksperimen secara digital
- 📊 **Dashboard & Report** - Analytics dan pelaporan otomatis
- 🔔 **Notifications** - Reminder dan alerts real-time

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14 (App Router) + TypeScript |
| Styling | TailwindCSS + shadcn/ui |
| Backend | Supabase (PostgreSQL, Auth, Storage, Realtime) |
| Icons | Lucide React |
| QR Code | qrcode.react |
| Deployment | Vercel |

---

## 👥 User Roles

| Role | Akses |
|------|-------|
| **Siswa** | Modul Praktikum, Lab Notebook, Submit Laporan |
| **Guru IPA** | Modul Praktikum, Dashboard Report, Feedback |
| **Laboran** | Inventory, QR Tracking, Equipment Management |
| **Admin** | Full Access |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm / yarn / pnpm
- Akun Supabase

### Setup Supabase

1. Buat project baru di [Supabase](https://supabase.com)
2. Copy Project URL dan anon key
3. Jalankan migration di `supabase/migrations/001_initial_schema.sql`

### Setup Environment

```bash
# Clone repository
git clone https://github.com/username/labstream.git
cd labstream

# Install dependencies
npm install

# Copy environment file
cp .env.local.example .env.local

# Edit .env.local dengan Supabase credentials
```

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Run Development Server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

---

## 📁 Project Structure

```
labstream/
├── src/
│   ├── app/              # Next.js App Router
│   ├── components/       # React components
│   │   ├── ui/          # shadcn/ui components
│   │   └── ...          # Feature components
│   ├── lib/             # Utilities & Supabase client
│   ├── hooks/           # Custom React hooks
│   └── types/           # TypeScript types
├── supabase/
│   ├── migrations/      # Database migrations
│   └── seed/           # Seed data
└── public/             # Static assets
```

---

## 🔄 Development Phases

### Phase 1: Inventory + QR Tracking ✅ Priority
- [x] Setup project + Supabase
- [ ] Auth + Profiles
- [ ] CRUD Inventory
- [ ] QR Code Generator/Scanner
- [ ] Stock Alerts

### Phase 2: Modul Praktikum + Lab Notebook
- [ ] CRUD Experiments
- [ ] Lab Notebook
- [ ] Photo Upload
- [ ] Report Submission

### Phase 3: Dashboard + Report
- [ ] Role-based Dashboard
- [ ] Report Grading
- [ ] Notifications

---

## 🌐 Deploy

### Vercel (Recommended)

1. Push code ke GitHub
2. Import project di [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy!

### Manual Deploy

```bash
npm run build
npm start
```

---

## 📝 License

MIT License - © 2026 SMP Tunas Hidup Harapan Kita

---

## 🤝 Kontak

**Developer:** Solo Developer  
**Email:** dev@labstream.app  
**Website:** https://labstream.app

---

*Built with ❤️ for SMP Tunas Hidup Harapan Kita*
