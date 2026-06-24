// App Constants
export const APP_NAME = 'LabStream';
export const SCHOOL_NAME = 'SMP Tunas Hidup Harapan Kita';

// Navigation items per role
export const NAV_ITEMS = {
  siswa: [
    { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { href: '/praktikum', label: 'Praktikum', icon: 'FlaskConical' },
    { href: '/laporan', label: 'Laporan Saya', icon: 'FileText' },
  ],
  guru: [
    { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { href: '/praktikum', label: 'Modul Praktikum', icon: 'FlaskConical' },
    { href: '/jadwal', label: 'Jadwal Lab', icon: 'Calendar' },
    { href: '/laporan', label: 'Laporan Siswa', icon: 'FileText' },
  ],
  laboran: [
    { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { href: '/inventory', label: 'Inventory', icon: 'Package' },
    { href: '/jadwal', label: 'Jadwal Lab', icon: 'Calendar' },
    { href: '/laporan', label: 'Laporan', icon: 'FileText' },
  ],
  admin: [
    { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { href: '/inventory', label: 'Inventory', icon: 'Package' },
    { href: '/praktikum', label: 'Modul Praktikum', icon: 'FlaskConical' },
    { href: '/jadwal', label: 'Jadwal Lab', icon: 'Calendar' },
    { href: '/laporan', label: 'Laporan', icon: 'FileText' },
    { href: '/settings', label: 'Settings', icon: 'Settings' },
  ],
} as const;

// User roles
export const ROLES = {
  SISWA: 'siswa',
  GURU: 'guru',
  LABORAN: 'laboran',
  ADMIN: 'admin',
} as const;

// Class levels
export const CLASS_LEVELS = [7, 8, 9] as const;

// Semester
export const SEMESTERS = [
  { value: 1, label: 'Semester 1' },
  { value: 2, label: 'Semester 2' },
] as const;

// Subjects
export const SUBJECTS = [
  { value: 'ipa-fisika', label: 'IPA Fisika' },
  { value: 'ipa-biologi', label: 'IPA Biologi' },
  { value: 'ipa-kimia', label: 'IPA Kimia' },
] as const;

// Difficulty levels
export const DIFFICULTIES = [
  { value: 'easy', label: 'Mudah' },
  { value: 'medium', label: 'Sedang' },
  { value: 'hard', label: 'Sulit' },
] as const;

// Item conditions
export const CONDITIONS = [
  { value: 'good', label: 'Baik', color: 'green' },
  { value: 'damaged', label: 'Rusak', color: 'red' },
  { value: 'maintenance', label: 'Maintenance', color: 'amber' },
  { value: 'disposed', label: 'Dimusnahkan', color: 'gray' },
] as const;

// Inventory categories
export const CATEGORY_TYPES = [
  { value: 'equipment', label: 'Peralatan' },
  { value: 'chemical', label: 'Bahan Kimia' },
  { value: 'consumable', label: 'Habis Pakai' },
] as const;

// Units
export const UNITS = [
  'pcs',
  'ml',
  'L',
  'gram',
  'kg',
  'meter',
  'cm',
  'roll',
  'box',
  'lembar',
  'tabung',
  'botol',
] as const;

// Session status
export const SESSION_STATUS = [
  { value: 'scheduled', label: 'Terjadwal', color: 'blue' },
  { value: 'in_progress', label: 'Sedang Berlangsung', color: 'amber' },
  { value: 'completed', label: 'Selesai', color: 'green' },
  { value: 'cancelled', label: 'Dibatalkan', color: 'red' },
] as const;

// Report status
export const REPORT_STATUS = [
  { value: 'draft', label: 'Draft', color: 'gray' },
  { value: 'submitted', label: 'Terkirim', color: 'blue' },
  { value: 'reviewed', label: 'Ditinjau', color: 'amber' },
  { value: 'revision_requested', label: 'Revisi', color: 'orange' },
  { value: 'graded', label: 'Dinilai', color: 'green' },
] as const;

// Hazard classes for chemicals
export const HAZARD_CLASSES = [
  { value: 'flammable', label: 'Mudah Terbakar', icon: 'Flame' },
  { value: 'corrosive', label: 'Korosif', icon: 'AlertTriangle' },
  { value: 'toxic', label: 'Beracun', icon: 'Skull' },
  { value: 'oxidizer', label: 'Oksidator', icon: 'CircleDot' },
  { value: 'irritant', label: 'Iritan', icon: 'AlertCircle' },
  { value: 'environmental_hazard', label: 'Bahaya Lingkungan', icon: 'TreePine' },
] as const;
