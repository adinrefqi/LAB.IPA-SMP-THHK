import { createClient } from "@/lib/supabase/client";
import { redirect } from "next/navigation";
import DashboardLayout from "@/components/layout/dashboard-layout";

export default async function DashboardPage() {
  const supabase = createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Get user profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  const userRole = profile?.role || "siswa";
  const userName = profile?.full_name || user.email?.split("@")[0] || "User";

  return (
    <DashboardLayout userRole={userRole} userName={userName}>
      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Selamat datang, {userName}! 👋
          </p>
        </div>

        {/* Role-specific content */}
        {userRole === "laboran" || userRole === "admin" ? (
          <LaboranDashboard />
        ) : userRole === "guru" ? (
          <GuruDashboard />
        ) : (
          <SiswaDashboard />
        )}
      </div>
    </DashboardLayout>
  );
}

function LaboranDashboard() {
  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Items"
          value="156"
          description="di inventory"
          color="blue"
        />
        <StatCard
          title="Low Stock"
          value="8"
          description="butuh restock"
          color="amber"
        />
        <StatCard
          title="Maintenance"
          value="3"
          description="sedang perbaikan"
          color="purple"
        />
        <StatCard
          title="Jadwal Minggu Ini"
          value="12"
          description="sesi praktikum"
          color="green"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <QuickActionCard
          title="Tambah Item Baru"
          description="Tambah equipment, chemical, atau consumable ke inventory"
          href="/inventory/new"
          icon="Package"
        />
        <QuickActionCard
          title="Scan QR Code"
          description="Scan QR code untuk melihat detail item"
          href="/inventory/scan"
          icon="Scan"
        />
        <QuickActionCard
          title="Lihat Inventory"
          description="Kelola semua inventory laboratorium"
          href="/inventory"
          icon="List"
        />
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Aktivitas Terbaru
        </h2>
        <div className="space-y-4">
          <ActivityItem
            action="Item ditambahkan"
            item="Mikroskop Digital"
            time="2 jam yang lalu"
          />
          <ActivityItem
            action="Stock diperbarui"
            item="Akuades (Air Suling)"
            time="5 jam yang lalu"
          />
          <ActivityItem
            action="Maintenance dijadwalkan"
            item="Neraca Digital 500g"
            time="Kemarin"
          />
        </div>
      </div>
    </div>
  );
}

function GuruDashboard() {
  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Modul Praktikum"
          value="15"
          description="tersedia"
          color="blue"
        />
        <StatCard
          title="Pending Review"
          value="24"
          description="laporan siswa"
          color="amber"
        />
        <StatCard
          title="Kelas Aktif"
          value="6"
          description="kelas"
          color="green"
        />
        <StatCard
          title="Jadwal Minggu Ini"
          value="8"
          description="sesi praktikum"
          color="purple"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <QuickActionCard
          title="Buat Modul Baru"
          description="Buat modul praktikum baru untuk siswa"
          href="/praktikum/new"
          icon="Plus"
        />
        <QuickActionCard
          title="Review Laporan"
          description="Tinjau dan beri feedback laporan siswa"
          href="/laporan?status=submitted"
          icon="FileCheck"
        />
        <QuickActionCard
          title="Jadwal Praktikum"
          description="Atur jadwal praktikum laboratorium"
          href="/jadwal"
          icon="Calendar"
        />
      </div>

      {/* Recent Submissions */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Submission Terbaru
        </h2>
        <div className="space-y-4">
          <SubmissionItem
            student="Ahmad Fauzi"
            experiment="Pengenalan Mikroskop"
            time="1 jam yang lalu"
            status="submitted"
          />
          <SubmissionItem
            student="Siti Rahayu"
            experiment="Pengukuran Suhu dan Kalor"
            time="3 jam yang lalu"
            status="submitted"
          />
          <SubmissionItem
            student="Budi Santoso"
            experiment="Reaksi Kimia"
            time="Kemarin"
            status="graded"
          />
        </div>
      </div>
    </div>
  );
}

function SiswaDashboard() {
  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Praktikum Saya"
          value="8"
          description="sudah diikuti"
          color="blue"
        />
        <StatCard
          title="Laporan Pending"
          value="2"
          description="belum disubmit"
          color="amber"
        />
        <StatCard
          title="Rata-rata Nilai"
          value="85"
          description="dari 100"
          color="green"
        />
      </div>

      {/* Upcoming Practicum */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Praktikum Mendatang
        </h2>
        <div className="space-y-4">
          <UpcomingPracticum
            title="Hukum Archimedes"
            date="28 Juni 2026"
            time="08:00 - 10:00"
            classRoom="Laboratorium IPA 1"
          />
          <UpcomingPracticum
            title="Sistem Respirasi"
            date="2 Juli 2026"
            time="10:00 - 12:00"
            classRoom="Laboratorium IPA 2"
          />
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <QuickActionCard
          title="Mulai Praktikum"
          description="Lihat modul dan mulai praktikum baru"
          href="/praktikum"
          icon="Flask"
        />
        <QuickActionCard
          title="Lihat Laporan"
          description="Kelola dan submit laporan praktikum"
          href="/laporan"
          icon="FileText"
        />
      </div>
    </div>
  );
}

// Reusable Components
function StatCard({
  title,
  value,
  description,
  color,
}: {
  title: string;
  value: string;
  description: string;
  color: "blue" | "green" | "amber" | "purple" | "red";
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    amber: "bg-amber-50 text-amber-600",
    purple: "bg-purple-50 text-purple-600",
    red: "bg-red-50 text-red-600",
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          <p className="text-xs text-gray-500 mt-1">{description}</p>
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colors[color]}`}>
          <Package className="w-6 h-6" />
        </div>
      </div>
    </div>
  );
}

function QuickActionCard({
  title,
  description,
  href,
  icon,
}: {
  title: string;
  description: string;
  href: string;
  icon: string;
}) {
  return (
    <a
      href={href}
      className="block bg-white rounded-xl border border-gray-200 p-6 hover:border-primary hover:shadow-md transition-all"
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Package className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{description}</p>
        </div>
      </div>
    </a>
  );
}

function ActivityItem({
  action,
  item,
  time,
}: {
  action: string;
  item: string;
  time: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
      <div className="flex-1">
        <p className="text-sm text-gray-900">
          <span className="font-medium">{action}</span> - {item}
        </p>
      </div>
      <span className="text-xs text-gray-500">{time}</span>
    </div>
  );
}

function SubmissionItem({
  student,
  experiment,
  time,
  status,
}: {
  student: string;
  experiment: string;
  time: string;
  status: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
        <span className="text-xs font-medium text-blue-600">
          {student.split(" ").map(n => n[0]).join("")}
        </span>
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{student}</p>
        <p className="text-xs text-gray-500">{experiment}</p>
      </div>
      <span className="text-xs text-gray-500">{time}</span>
      <span className={`text-xs px-2 py-1 rounded-full ${
        status === "submitted"
          ? "bg-amber-100 text-amber-700"
          : "bg-green-100 text-green-700"
      }`}>
        {status === "submitted" ? "Pending" : "Graded"}
      </span>
    </div>
  );
}

function UpcomingPracticum({
  title,
  date,
  time,
  classRoom,
}: {
  title: string;
  date: string;
  time: string;
  classRoom: string;
}) {
  return (
    <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
        <FlaskConical className="w-6 h-6 text-blue-600" />
      </div>
      <div className="flex-1">
        <p className="font-medium text-gray-900">{title}</p>
        <p className="text-sm text-gray-600">{date} • {time}</p>
        <p className="text-xs text-gray-500">{classRoom}</p>
      </div>
      <a
        href="/praktikum"
        className="text-sm font-medium text-primary hover:underline"
      >
        Mulai →
      </a>
    </div>
  );
}

import { Package, FlaskConical } from "lucide-react";
