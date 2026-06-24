import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date));
}

export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':');
  return `${hours}:${minutes}`;
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim();
}

export function getRoleBadgeColor(role: string): string {
  const colors: Record<string, string> = {
    siswa: 'bg-blue-100 text-blue-800',
    guru: 'bg-green-100 text-green-800',
    laboran: 'bg-amber-100 text-amber-800',
    admin: 'bg-purple-100 text-purple-800',
  };
  return colors[role] || 'bg-gray-100 text-gray-800';
}

export function getStatusBadgeColor(status: string): string {
  const colors: Record<string, string> = {
    good: 'bg-green-100 text-green-800',
    damaged: 'bg-red-100 text-red-800',
    maintenance: 'bg-amber-100 text-amber-800',
    disposed: 'bg-gray-100 text-gray-800',
    draft: 'bg-gray-100 text-gray-800',
    submitted: 'bg-blue-100 text-blue-800',
    reviewed: 'bg-green-100 text-green-800',
    graded: 'bg-purple-100 text-purple-800',
    scheduled: 'bg-blue-100 text-blue-800',
    in_progress: 'bg-amber-100 text-amber-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

export function getStockStatus(quantity: number, minStock: number): 'safe' | 'low' | 'critical' {
  if (quantity === 0) return 'critical';
  if (quantity <= minStock) return 'low';
  return 'safe';
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

export async function generateQRCode(value: string): Promise<string> {
  // This is a placeholder - in production, you'd use qrcode.react or similar
  // For now, return a simple placeholder URL
  return `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/inventory/lookup/${value}`;
}
