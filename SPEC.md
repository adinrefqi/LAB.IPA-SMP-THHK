# SPEC.md - LabStream
## SMP Tunas Hidup Harapan Kita - Sistem Manajemen Laboratorium IPA

---

## 1. Project Overview

### 1.1 Project Information
| Field | Value |
|-------|-------|
| **Nama Aplikasi** | LabStream |
| **Nama Sekolah** | SMP Tunas Hidup Harapan Kita |
| **Jenjang** | SMP (Kelas 7-9) |
| **Platform** | Web + PWA (Responsive, Mobile-ready) |
| **Developer** | Solo Developer |
| **Deploy Target** | GitHub → Vercel |

### 1.2 Tech Stack
| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 14 (App Router) + TypeScript |
| **Styling** | TailwindCSS + shadcn/ui |
| **Backend** | Supabase (PostgreSQL, Auth, Storage, Realtime) |
| **Icons** | Lucide React |
| **QR Code** | qrcode.react |
| **Deployment** | Vercel (Frontend) + Supabase Cloud (Backend) |

### 1.3 Target Users & Roles
| Role | Deskripsi | Akses |
|------|-----------|-------|
| **Siswa** | Murid SMP kelas 7-9 | Modul Praktikum, Lab Notebook, Submit Laporan |
| **Guru IPA** | Guru pengampu | Modul Praktikum, Dashboard Report, Feedback |
| **Laboran** | Pengelola Lab | Inventory, QR Tracking, Equipment Management |
| **Admin** | Kepala Lab/Sekolah | Full access, Settings |

---

## 2. Design System

### 2.1 Color Palette
```css
/* Primary Colors */
--primary: #2563EB;        /* Blue - Science, Trust */
--primary-foreground: #FFFFFF;
--primary-hover: #1D4ED8;

/* Secondary Colors */
--secondary: #059669;       /* Emerald - Growth, Success */
--secondary-foreground: #FFFFFF;

/* Accent Colors */
--accent: #F59E0B;          /* Amber - Attention, Warnings */
--accent-foreground: #FFFFFF;

/* Background & Surface */
--background: #F8FAFC;      /* Slate-50 */
--surface: #FFFFFF;
--card: #FFFFFF;

/* Text Colors */
--text-primary: #1E293B;    /* Slate-800 */
--text-secondary: #64748B;  /* Slate-500 */
--text-muted: #94A3B8;      /* Slate-400 */

/* Semantic Colors */
--danger: #DC2626;          /* Red - Safety, Errors */
--warning: #F59E0B;          /* Amber */
--success: #059669;         /* Emerald */
--info: #2563EB;            /* Blue */

/* Dark Mode (future) */
--dark-background: #0F172A;  /* Slate-900 */
--dark-surface: #1E293B;    /* Slate-800 */
--dark-text: #F1F5F9;       /* Slate-100 */
```

### 2.2 Typography
```css
/* Font Family */
--font-sans: 'Inter', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', monospace;

/* Font Sizes */
--text-xs: 0.75rem;     /* 12px */
--text-sm: 0.875rem;    /* 14px */
--text-base: 1rem;      /* 16px */
--text-lg: 1.125rem;    /* 18px */
--text-xl: 1.25rem;     /* 20px */
--text-2xl: 1.5rem;     /* 24px */
--text-3xl: 1.875rem;   /* 30px */
--text-4xl: 2.25rem;    /* 36px */

/* Font Weights */
--font-normal: 400;
--font-medium: 500;
--font-semibold: 600;
--font-bold: 700;
```

### 2.3 Spacing System
```css
--spacing-xs: 0.25rem;   /* 4px */
--spacing-sm: 0.5rem;    /* 8px */
--spacing-md: 1rem;       /* 16px */
--spacing-lg: 1.5rem;     /* 24px */
--spacing-xl: 2rem;       /* 32px */
--spacing-2xl: 3rem;       /* 48px */
```

### 2.4 Border Radius
```css
--radius-sm: 0.375rem;   /* 6px */
--radius-md: 0.5rem;     /* 8px */
--radius-lg: 0.75rem;    /* 12px */
--radius-xl: 1rem;        /* 16px */
--radius-full: 9999px;
```

### 2.5 Shadows
```css
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1);
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1);
```

### 2.6 Motion & Animation
```css
--transition-fast: 150ms ease;
--transition-base: 200ms ease;
--transition-slow: 300ms ease;
--transition-slower: 500ms ease;
```

---

## 3. Layout & Structure

### 3.1 Global Layout
```
┌─────────────────────────────────────────────────────────────┐
│  HEADER                                                      │
│  Logo | Navigation | User Menu                               │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  SIDEBAR (Desktop)     │         MAIN CONTENT                │
│  - Dashboard           │                                     │
│  - Inventory           │         [Page Content]               │
│  - Praktikum           │                                     │
│  - Laporan             │                                     │
│  - Settings            │                                     │
│                        │                                     │
├─────────────────────────────────────────────────────────────┤
│  FOOTER (minimal)                                             │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 Page Structure
- **Dashboard Pages**: Stats cards + Recent activity + Quick actions
- **List Pages**: Filters + Search + Table/Grid + Pagination
- **Detail Pages**: Header + Info cards + Actions + Related items
- **Form Pages**: Sections + Input fields + Validation + Submit

### 3.3 Responsive Breakpoints
```css
/* Mobile First */
--breakpoint-sm: 640px;    /* tablet portrait */
--breakpoint-md: 768px;    /* tablet landscape */
--breakpoint-lg: 1024px;   /* desktop */
--breakpoint-xl: 1280px;   /* large desktop */
```

---

## 4. Database Schema (Supabase PostgreSQL)

### 4.1 Tables Overview
```
users (extends Supabase auth.users)
├── profiles
├── inventory_items
├── equipment
├── chemicals
├── experiments
├── lab_sessions
├── student_reports
└── notifications
```

### 4.2 Tables Definition

#### profiles
```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  email TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('siswa', 'guru', 'laboran', 'admin')),
  class_id UUID REFERENCES classes(id),
  avatar_url TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### classes
```sql
CREATE TABLE classes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL, -- 'VII-A', 'VIII-B', 'IX-C'
  level INTEGER NOT NULL CHECK (level BETWEEN 7 AND 9),
  academic_year TEXT NOT NULL, -- '2025/2026'
  homeroom_teacher_id UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### inventory_categories
```sql
CREATE TABLE inventory_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('equipment', 'chemical', 'consumable')),
  description TEXT,
  icon TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### inventory_items
```sql
CREATE TABLE inventory_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  category_id UUID REFERENCES inventory_categories(id),
  quantity INTEGER NOT NULL DEFAULT 0,
  unit TEXT NOT NULL, -- 'pcs', 'ml', 'gram', etc
  location TEXT, -- 'Lemari A1', 'Rak B2'
  qr_code TEXT UNIQUE,
  barcode TEXT,
  condition TEXT CHECK (condition IN ('good', 'damaged', 'maintenance', 'disposed')),
  min_stock INTEGER DEFAULT 0,
  supplier TEXT,
  image_url TEXT,
  notes TEXT,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### chemicals (extends inventory with MSDS)
```sql
CREATE TABLE chemicals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inventory_item_id UUID UNIQUE REFERENCES inventory_items(id) ON DELETE CASCADE,
  cas_number TEXT, -- Chemical Abstracts Service number
  formula TEXT, -- Chemical formula
  hazard_class TEXT[], -- ['flammable', 'corrosive', 'toxic']
  msds_url TEXT, -- PDF link
  storage_requirements TEXT,
  handling_instructions TEXT,
  disposal_instructions TEXT,
  expiration_date DATE,
  is_controlled BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### experiments
```sql
CREATE TABLE experiments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subject TEXT NOT NULL, -- 'IPA Fisika', 'IPA Biologi', 'IPA Kimia'
  level INTEGER NOT NULL CHECK (level BETWEEN 7 AND 9),
  semester INTEGER NOT NULL CHECK (semester IN (1, 2)),
  description TEXT,
  objectives TEXT[],
  materials TEXT[],
  tools_needed UUID[] REFERENCES inventory_items(id),
  chemicals_needed UUID[] REFERENCES inventory_items(id),
  procedures JSONB, -- Structured procedures
  safety_notes TEXT,
  image_url TEXT,
  video_url TEXT,
  estimated_duration INTEGER, -- minutes
  difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')),
  is_published BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### lab_sessions
```sql
CREATE TABLE lab_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  experiment_id UUID REFERENCES experiments(id),
  class_id UUID REFERENCES classes(id),
  scheduled_date DATE NOT NULL,
  scheduled_time_start TIME NOT NULL,
  scheduled_time_end TIME NOT NULL,
  location TEXT, -- Lab 1, Lab 2
  status TEXT CHECK (status IN ('scheduled', 'in_progress', 'completed', 'cancelled')),
  notes TEXT,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### student_reports
```sql
CREATE TABLE student_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lab_session_id UUID REFERENCES lab_sessions(id),
  student_id UUID REFERENCES profiles(id),
  experiment_id UUID REFERENCES experiments(id),
  
  -- Data recorded
  data_recorded JSONB, -- { temperature: 25, pressure: 1, observations: [...] }
  photos TEXT[], -- Array of storage URLs
  calculations TEXT,
  conclusions TEXT,
  
  -- Workflow status
  status TEXT CHECK (status IN ('draft', 'submitted', 'reviewed', 'revision_requested', 'graded')),
  
  -- Grading
  grade DECIMAL(5,2),
  grade_components JSONB, -- { data_collection: 80, analysis: 85, conclusion: 90 }
  teacher_feedback TEXT,
  
  -- Timestamps
  submitted_at TIMESTAMPTZ,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### notifications
```sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT CHECK (type IN ('info', 'warning', 'success', 'error', 'reminder')),
  link TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### stock_transactions
```sql
CREATE TABLE stock_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inventory_item_id UUID REFERENCES inventory_items(id),
  transaction_type TEXT CHECK (transaction_type IN ('in', 'out', 'adjustment', 'disposal')),
  quantity INTEGER NOT NULL,
  reason TEXT,
  lab_session_id UUID REFERENCES lab_sessions(id), -- If used in experiment
  recorded_by UUID REFERENCES profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## 5. Feature Specifications

### 5.1 Authentication & Authorization

#### Login Page
- Email + Password login
- "Lupa Password" link
- Role auto-detected from profiles table
- Redirect to role-specific dashboard

#### Protected Routes
```typescript
// Middleware pattern
const roleRoutes = {
  '/inventory': ['laboran', 'admin'],
  '/praktikum': ['siswa', 'guru', 'laboran', 'admin'],
  '/laporan': ['siswa', 'guru', 'admin'],
  '/dashboard': ['guru', 'admin'],
  '/settings': ['admin'],
};
```

### 5.2 Inventory Module (Phase 1 - PRIORITAS)

#### Inventory Dashboard
- Summary cards: Total Items, Low Stock Alerts, Need Maintenance
- Quick filters by category, location, condition
- Search bar with filters
- "Tambah Item" button (Laboran/Admin only)

#### Inventory List View
```
┌─────────────────────────────────────────────────────────────┐
│ [Search...] [Filter: Kategori ▼] [Filter: Lokasi ▼] [+ Tambah] │
├─────────────────────────────────────────────────────────────┤
│ ┌──────┬─────────────────┬────────┬────────┬───────┬──────┐ │
│ │ QR   │ Nama Item      │ Stok   │ Lokasi │ Kondisi│ Aksi │ │
│ ├──────┼─────────────────┼────────┼────────┼───────┼──────┤ │
│ │ 📷   │ Mikroskop      │ 20 pcs │ Lab 1  │ ✅ Good│ •••  │ │
│ │ 📷   │ Tabung Reaksi  │ 45 pcs │ Lab 2  │ ⚠️ Low│ •••  │ │
│ └──────┴─────────────────┴────────┴────────┴───────┴──────┘ │
│                                                              │
│ [< Prev] Page 1 of 5 [Next >]                               │
└─────────────────────────────────────────────────────────────┘
```

#### Add/Edit Item Form
```typescript
interface InventoryForm {
  name: string; // Required
  category_id: string; // Required
  quantity: number; // Required, min: 0
  unit: string; // Required
  location: string; // Optional
  condition: 'good' | 'damaged' | 'maintenance' | 'disposed';
  min_stock: number; // For alerts
  supplier: string; // Optional
  notes: string; // Optional
  image: File; // Optional, upload to Supabase Storage
  
  // For chemicals only
  cas_number?: string;
  formula?: string;
  hazard_class?: string[];
  expiration_date?: Date;
  storage_requirements?: string;
}
```

#### QR Code Feature
- Auto-generate QR code per item
- QR contains: `{app_url}/inventory/{id}`
- Print QR labels (generate PDF)
- Scan QR to view item details (camera access)

#### Stock Alerts
- Badge on sidebar if low stock
- Notification to laboran
- Dashboard alert cards

### 5.3 Experiment Module (Phase 2)

#### Experiment List
- Filter by: Subject, Level (VII/VIII/IX), Semester, Difficulty
- Card view or List view toggle
- Published vs Draft status (Guru only)

#### Experiment Detail Page
```
┌─────────────────────────────────────────────────────────────┐
│  🔬 Suhu dan Kalor - Percobaan 1                            │
│  Kelas VIII | Semester 1 | ⏱ 90 menit                       │
├─────────────────────────────────────────────────────────────┤
│  [📷 Gambar Eksperimen]                                     │
│                                                              │
│  DESKRIPSI                                                   │
│  Lorem ipsum dolor sit amet...                              │
│                                                              │
│  TUJUAN                                                      │
│  □ Memahami konsep suhu dan kalor                          │
│  □ Melakukan pengukuran suhu dengan benar                    │
│                                                              │
│  ALAT & BAHAN                                                │
│  ├─ Termometer (2x)                                         │
│  ├─ Gelas kimia 250ml (4x)                                  │
│  └─ Air panas, es batu                                      │
│                                                              │
│  PROSEDUR                                                    │
│  1. Siapkan alat dan bahan                                  │
│  2. ...                                                      │
│                                                              │
│  [🚀 Mulai Praktikum]  [📥 Download Modul]                   │
└─────────────────────────────────────────────────────────────┘
```

### 5.4 Lab Notebook Module (Phase 2)

#### Digital Notebook Interface
```typescript
interface LabNotebook {
  experiment_id: string;
  student_id: string;
  session_id?: string;
  
  // Auto-filled from experiment
  title: string;
  date: Date;
  
  // User inputs
  data_recorded: {
    waktu: string;
    suhu: number;
    volume: number;
    // Dynamic based on experiment
  }[];
  
  photos: {
    url: string;
    caption: string;
    timestamp: Date;
  }[];
  
  calculations: string; // Rich text
  observations: string;
  conclusions: string;
  
  // Safety acknowledgment
  safety_acknowledged: boolean;
  safety_acknowledged_at: Date;
}
```

#### Notebook Features
- Auto-save every 30 seconds
- Add rows dynamically for data table
- Camera capture for photos
- Submit with confirmation modal
- Status: Draft → Submitted → Reviewed → Graded

### 5.5 Report Module (Phase 3)

#### Teacher Report View
- List of submitted reports
- Filter by: Class, Experiment, Status
- Quick preview inline
- Bulk actions: Download, Export

#### Report Grading Interface
```typescript
interface GradeReport {
  data_collection: number; // 0-100
  analysis: number; // 0-100
  conclusion: number; // 0-100
  presentation: number; // 0-100
  
  overall_grade: number; // Calculated average
  feedback: string; // Rich text
  needs_revision: boolean;
}
```

### 5.6 Dashboard Module (Phase 3)

#### Laboran Dashboard
- Inventory overview (total, low stock, maintenance needed)
- Recent transactions
- Upcoming experiments (next 7 days)
- Quick actions: Add Item, Scan QR, Generate Report

#### Teacher Dashboard
- Classes overview
- Pending reviews count
- Recent submissions
- Student progress (per experiment)

#### Admin Dashboard (Future)
- School-wide analytics
- Budget overview
- Utilization rates
- Export reports

---

## 6. Component Library

### 6.1 Buttons
| Variant | Use Case |
|---------|----------|
| Primary | Main actions: Save, Submit, Add |
| Secondary | Alternative actions: Cancel, Back |
| Outline | Tertiary: View Details |
| Destructive | Dangerous: Delete, Remove |
| Ghost | Subtle: Icon buttons |

### 6.2 Form Elements
- Input (text, number, email, password)
- Select / Dropdown
- Checkbox
- Radio
- Date Picker
- Time Picker
- File Upload (drag & drop)
- Rich Text Editor (for conclusions)

### 6.3 Data Display
- Table (sortable, paginated)
- Card
- Badge (status, role)
- Avatar
- Stat Card
- Progress Bar
- Timeline

### 6.4 Feedback
- Toast Notifications
- Modal / Dialog
- Alert
- Skeleton Loader
- Empty State

### 6.5 Navigation
- Sidebar
- Breadcrumb
- Tabs
- Pagination

---

## 7. API Routes Structure

```
/api
├── /auth
│   ├── /login (POST)
│   ├── /register (POST)
│   ├── /logout (POST)
│   └── /me (GET)
│
├── /inventory
│   ├── (GET) - List all items
│   ├── (POST) - Create item
│   ├── /:id (GET) - Get single item
│   ├── /:id (PUT) - Update item
│   ├── /:id (DELETE) - Delete item
│   ├── /:id/qr (GET) - Get QR code
│   └── /:id/transaction (POST) - Stock transaction
│
├── /categories
│   ├── (GET)
│   ├── (POST)
│   ├── /:id (PUT)
│   └── /:id (DELETE)
│
├── /experiments
│   ├── (GET)
│   ├── (POST)
│   ├── /:id (GET)
│   ├── /:id (PUT)
│   └── /:id/publish (PUT)
│
├── /reports
│   ├── (GET)
│   ├── (POST)
│   ├── /:id (GET)
│   ├── /:id (PUT)
│   └── /:id/grade (PUT)
│
├── /sessions
│   ├── (GET)
│   ├── (POST)
│   └── /:id (PUT)
│
└── /dashboard
    ├── /laboran (GET)
    ├── /teacher (GET)
    └── /admin (GET)
```

---

## 8. File Structure

```
labstream/
├── .env.local.example
├── .gitignore
├── README.md
├── SPEC.md
├── next.config.js
├── package.json
├── tailwind.config.ts
├── tsconfig.json
├── components.json (shadcn/ui)
│
├── public/
│   ├── icons/
│   └── images/
│
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx (landing/login redirect)
│   │   │
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   │
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx (sidebar layout)
│   │   │   │
│   │   │   ├── dashboard/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   ├── inventory/
│   │   │   │   ├── page.tsx (list)
│   │   │   │   ├── new/page.tsx
│   │   │   │   └── [id]/page.tsx
│   │   │   │
│   │   │   ├── praktikum/
│   │   │   │   ├── page.tsx (list)
│   │   │   │   ├── [id]/page.tsx (detail)
│   │   │   │   └── [id]/notebook/page.tsx (lab notebook)
│   │   │   │
│   │   │   ├── laporan/
│   │   │   │   ├── page.tsx (list)
│   │   │   │   └── [id]/page.tsx (detail + grading)
│   │   │   │
│   │   │   ├── jadwal/
│   │   │   │   └── page.tsx
│   │   │   │
│   │   │   └── settings/
│   │   │       └── page.tsx
│   │   │
│   │   └── api/
│   │       └── [supabase routes]
│   │
│   ├── components/
│   │   ├── ui/ (shadcn/ui components)
│   │   ├── layout/
│   │   │   ├── sidebar.tsx
│   │   │   ├── header.tsx
│   │   │   └── mobile-nav.tsx
│   │   ├── inventory/
│   │   │   ├── inventory-table.tsx
│   │   │   ├── inventory-form.tsx
│   │   │   └── qr-generator.tsx
│   │   ├── praktikum/
│   │   │   ├── experiment-card.tsx
│   │   │   └── experiment-detail.tsx
│   │   ├── notebook/
│   │   │   ├── lab-notebook.tsx
│   │   │   ├── data-table.tsx
│   │   │   └── photo-capture.tsx
│   │   └── shared/
│   │       ├── stat-card.tsx
│   │       ├── empty-state.tsx
│   │       └── loading-spinner.tsx
│   │
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── server.ts
│   │   │   └── middleware.ts
│   │   ├── utils.ts
│   │   └── constants.ts
│   │
│   ├── types/
│   │   ├── database.ts (Supabase types)
│   │   └── index.ts
│   │
│   └── hooks/
│       ├── use-auth.ts
│       ├── use-inventory.ts
│       └── use-experiments.ts
│
└── supabase/
    ├── migrations/
    │   └── 001_initial_schema.sql
    └── seed/
        └── seed.sql
```

---

## 9. Implementation Phases

### Phase 1: Inventory + QR Tracking (WEEK 1-2)
- [ ] Setup project + Supabase
- [ ] Auth + Profiles
- [ ] CRUD Inventory Categories
- [ ] CRUD Inventory Items
- [ ] QR Code Generator
- [ ] QR Code Scanner
- [ ] Stock Transactions
- [ ] Low Stock Alerts
- [ ] Search + Filter + Pagination

### Phase 2: Modul Praktikum + Lab Notebook (WEEK 3-5)
- [ ] CRUD Experiments
- [ ] Experiment List + Detail
- [ ] Lab Session Scheduling
- [ ] Lab Notebook Form
- [ ] Photo Upload
- [ ] Data Table (dynamic rows)
- [ ] Auto-save
- [ ] Submit Report
- [ ] Student Report List

### Phase 3: Dashboard + Report (WEEK 6-8)
- [ ] Role-based Dashboard
- [ ] Report List (Teacher)
- [ ] Report Grading Interface
- [ ] Feedback System
- [ ] Export to PDF
- [ ] Notifications System
- [ ] Dashboard Analytics

### Phase 4: Polish + Deploy (WEEK 9-10)
- [ ] Error Handling
- [ ] Loading States
- [ ] Empty States
- [ ] Mobile Responsive
- [ ] PWA Setup
- [ ] SEO
- [ ] Deploy to Vercel
- [ ] Custom Domain

---

## 10. Environment Variables

```env
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 11. Testing Checklist

### Functional
- [ ] Login/Logout flow
- [ ] Role-based access
- [ ] CRUD Inventory
- [ ] QR generation
- [ ] QR scanning
- [ ] Create Experiment
- [ ] Lab Notebook submission
- [ ] Report grading

### Non-Functional
- [ ] Mobile responsive
- [ ] Loading states
- [ ] Error messages
- [ ] Empty states
- [ ] Performance (Lighthouse > 90)

---

*Document Version: 1.0*
*Last Updated: 24 June 2026*
*Author: Solo Developer*
