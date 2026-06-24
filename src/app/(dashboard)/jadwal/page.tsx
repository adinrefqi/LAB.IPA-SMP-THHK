"use client";

import { useState, useEffect } from "react";
import {
  Calendar,
  Plus,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Users,
  FlaskConical,
  Loader2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface LabSession {
  id: string;
  experiment_id: string | null;
  class_id: string | null;
  scheduled_date: string;
  scheduled_time_start: string;
  scheduled_time_end: string;
  location: string | null;
  status: string;
  notes: string | null;
  experiments?: {
    title: string;
    subject: string;
  };
  classes?: {
    name: string;
    level: number;
  };
}

interface Experiment {
  id: string;
  title: string;
  subject: string;
  level: number;
}

interface Class {
  id: string;
  name: string;
  level: number;
}

export default function JadwalLabPage() {
  const [sessions, setSessions] = useState<LabSession[]>([]);
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<"week" | "month">("week");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [userRole, setUserRole] = useState<string>("");
  const [saving, setSaving] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    experiment_id: "",
    class_id: "",
    date: "",
    time_start: "08:00",
    time_end: "10:00",
    location: "Laboratorium IPA 1",
  });

  const supabase = createClient();

  useEffect(() => {
    fetchUserProfile();
    fetchData();
  }, []);

  const fetchUserProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();
      if (data) setUserRole(data.role);
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch sessions
      const startOfWeek = getStartOfWeek(currentDate);
      const endOfWeek = new Date(startOfWeek);
      endOfWeek.setDate(endOfWeek.getDate() + 7);

      const { data: sessionsData } = await supabase
        .from("lab_sessions")
        .select(`
          *,
          experiments (title, subject),
          classes (name, level)
        `)
        .gte("scheduled_date", startOfWeek.toISOString().split("T")[0])
        .lt("scheduled_date", endOfWeek.toISOString().split("T")[0])
        .order("scheduled_date")
        .order("scheduled_time_start");

      if (sessionsData) setSessions(sessionsData);

      // Fetch experiments
      const { data: experimentsData } = await supabase
        .from("experiments")
        .select("id, title, subject, level")
        .eq("is_published", true)
        .order("title");
      if (experimentsData) setExperiments(experimentsData);

      // Fetch classes
      const { data: classesData } = await supabase
        .from("classes")
        .select("*")
        .order("level")
        .order("name");
      if (classesData) setClasses(classesData);

    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStartOfWeek = (date: Date) => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day;
    return new Date(d.setDate(diff));
  };

  const getDaysOfWeek = () => {
    const start = getStartOfWeek(currentDate);
    const days = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(start);
      day.setDate(day.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const navigateWeek = (direction: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + direction * 7);
    setCurrentDate(newDate);
    fetchData();
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("id-ID", {
      weekday: "short",
      day: "numeric",
    });
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const getSessionsForDay = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0];
    return sessions.filter((s) => s.scheduled_date === dateStr);
  };

  const handleSubmit = async () => {
    setSaving(true);
    try {
      const { error } = await supabase
        .from("lab_sessions")
        .insert({
          experiment_id: formData.experiment_id || null,
          class_id: formData.class_id || null,
          scheduled_date: formData.date,
          scheduled_time_start: formData.time_start,
          scheduled_time_end: formData.time_end,
          location: formData.location,
          status: "scheduled",
        });

      if (error) throw error;

      setDialogOpen(false);
      resetForm();
      fetchData();
      alert("Jadwal berhasil ditambahkan!");
    } catch (error) {
      console.error("Error:", error);
      alert("Gagal menambahkan jadwal");
    } finally {
      setSaving(false);
    }
  };

  const resetForm = () => {
    setFormData({
      experiment_id: "",
      class_id: "",
      date: "",
      time_start: "08:00",
      time_end: "10:00",
      location: "Laboratorium IPA 1",
    });
  };

  const getSubjectBadge = (subject: string) => {
    const colors: Record<string, string> = {
      "ipa-fisika": "bg-blue-100 text-blue-800",
      "ipa-biologi": "bg-green-100 text-green-800",
      "ipa-kimia": "bg-purple-100 text-purple-800",
    };
    return colors[subject] || "bg-gray-100 text-gray-800";
  };

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      scheduled: "bg-blue-100 text-blue-700",
      in_progress: "bg-amber-100 text-amber-700",
      completed: "bg-green-100 text-green-700",
      cancelled: "bg-red-100 text-red-700",
    };
    return colors[status] || "bg-gray-100 text-gray-700";
  };

  const canManage = userRole === "guru" || userRole === "laboran" || userRole === "admin";

  const days = getDaysOfWeek();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Jadwal Laboratorium
          </h1>
          <p className="text-gray-600 mt-1">
            Kelola jadwal penggunaan lab IPA
          </p>
        </div>
        {canManage && (
          <Button onClick={() => setDialogOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Tambah Jadwal
          </Button>
        )}
      </div>

      {/* Calendar Navigation */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <Button variant="outline" onClick={() => navigateWeek(-1)}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="text-center">
              <p className="font-semibold text-lg">
                {currentDate.toLocaleDateString("id-ID", {
                  month: "long",
                  year: "numeric",
                })}
              </p>
              <p className="text-sm text-gray-500">
                Minggu ke-{Math.ceil(currentDate.getDate() / 7)}
              </p>
            </div>
            <Button variant="outline" onClick={() => navigateWeek(1)}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Calendar Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {days.map((day) => {
            const daySessions = getSessionsForDay(day);
            return (
              <div
                key={day.toISOString()}
                className={`rounded-lg border ${
                  isToday(day) ? "border-primary bg-primary/5" : "border-gray-200"
                }`}
              >
                {/* Day Header */}
                <div
                  className={`p-3 text-center border-b ${
                    isToday(day) ? "bg-primary text-white" : "bg-gray-50"
                  }`}
                >
                  <p className={`text-sm font-medium ${isToday(day) ? "text-white" : ""}`}>
                    {formatDate(day)}
                  </p>
                </div>

                {/* Sessions */}
                <div className="p-2 space-y-2 min-h-[150px]">
                  {daySessions.length === 0 ? (
                    <p className="text-xs text-gray-400 text-center py-4">
                      Tidak ada jadwal
                    </p>
                  ) : (
                    daySessions.map((session) => (
                      <div
                        key={session.id}
                        className="p-2 rounded-lg bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                      >
                        <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
                          <Clock className="w-3 h-3" />
                          {session.scheduled_time_start} - {session.scheduled_time_end}
                        </div>
                        <p className="font-medium text-sm line-clamp-2">
                          {session.experiments?.title || "Praktikum"}
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <Badge
                            className={`text-xs ${getSubjectBadge(
                              session.experiments?.subject || ""
                            )}`}
                          >
                            {session.classes?.name}
                          </Badge>
                        </div>
                        {session.location && (
                          <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {session.location}
                          </p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Upcoming Sessions List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Semua Jadwal Minggu Ini</CardTitle>
        </CardHeader>
        <CardContent>
          {sessions.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              Tidak ada jadwal minggu ini
            </p>
          ) : (
            <div className="space-y-3">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center gap-4 p-3 rounded-lg border hover:bg-gray-50"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FlaskConical className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{session.experiments?.title || "Praktikum"}</p>
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {session.classes?.name}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {session.scheduled_time_start} - {session.scheduled_time_end}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {session.location}
                      </span>
                    </div>
                  </div>
                  <Badge className={getStatusBadge(session.status)}>
                    {session.status}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Schedule Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tambah Jadwal Praktikum</DialogTitle>
            <DialogDescription>
              Isi form di bawah untuk menambahkan jadwal baru
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Praktikum</Label>
              <Select
                value={formData.experiment_id}
                onValueChange={(v) => setFormData({ ...formData, experiment_id: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih praktikum" />
                </SelectTrigger>
                <SelectContent>
                  {experiments.map((exp) => (
                    <SelectItem key={exp.id} value={exp.id}>
                      {exp.title} (Kelas {exp.level})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Kelas</Label>
              <Select
                value={formData.class_id}
                onValueChange={(v) => setFormData({ ...formData, class_id: v })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih kelas" />
                </SelectTrigger>
                <SelectContent>
                  {classes.map((cls) => (
                    <SelectItem key={cls.id} value={cls.id}>
                      {cls.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Tanggal</Label>
              <Input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Jam Mulai</Label>
                <Input
                  type="time"
                  value={formData.time_start}
                  onChange={(e) => setFormData({ ...formData, time_start: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Jam Selesai</Label>
                <Input
                  type="time"
                  value={formData.time_end}
                  onChange={(e) => setFormData({ ...formData, time_end: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Lokasi</Label>
              <Select
                value={formData.location}
                onValueChange={(v) => setFormData({ ...formData, location: v })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Laboratorium IPA 1">Laboratorium IPA 1</SelectItem>
                  <SelectItem value="Laboratorium IPA 2">Laboratorium IPA 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Batal
            </Button>
            <Button onClick={handleSubmit} disabled={saving || !formData.date}>
              {saving ? "Menyimpan..." : "Simpan"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
