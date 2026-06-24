"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileText,
  Clock,
  CheckCircle2,
  Star,
  Loader2,
  Eye,
  Send,
  Filter,
  Search,
  MessageSquare,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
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
import { Label } from "@/components/ui/label";
import { formatDate } from "@/lib/utils";

interface StudentReport {
  id: string;
  student_id: string | null;
  experiment_id: string | null;
  status: string;
  grade: number | null;
  grade_components: any | null;
  teacher_feedback: string | null;
  submitted_at: string | null;
  created_at: string;
  experiments?: {
    title: string;
    subject: string;
    level: number;
  };
  profiles?: {
    full_name: string;
    email: string;
  };
}

export default function GuruLaporanPage() {
  const [reports, setReports] = useState<StudentReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [selectedReport, setSelectedReport] = useState<StudentReport | null>(null);
  const [gradingDialog, setGradingDialog] = useState(false);
  const [grading, setGrading] = useState({
    data_collection: 80,
    analysis: 80,
    conclusion: 80,
    presentation: 80,
    feedback: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    fetchReports();
  }, [filterStatus]);

  const fetchReports = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from("student_reports")
        .select(`
          *,
          experiments (title, subject, level),
          profiles (full_name, email)
        `)
        .order("submitted_at", { ascending: false });

      if (filterStatus !== "all") {
        query = query.eq("status", filterStatus);
      }

      const { data } = await query;
      if (data) setReports(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    // Filter locally
  };

  const filteredReports = reports.filter((report) => {
    if (!searchQuery) return true;
    const search = searchQuery.toLowerCase();
    return (
      report.experiments?.title?.toLowerCase().includes(search) ||
      report.profiles?.full_name?.toLowerCase().includes(search)
    );
  });

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      draft: "bg-gray-100 text-gray-700",
      submitted: "bg-blue-100 text-blue-700",
      reviewed: "bg-amber-100 text-amber-700",
      revision_requested: "bg-red-100 text-red-700",
      graded: "bg-green-100 text-green-700",
    };
    const labels: Record<string, string> = {
      draft: "Draft",
      submitted: "Pending Review",
      reviewed: "Ditinjau",
      revision_requested: "Revisi",
      graded: "Selesai",
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status]}`}>
        {labels[status] || status}
      </span>
    );
  };

  const calculateGrade = () => {
    const { data_collection, analysis, conclusion, presentation } = grading;
    return Math.round((data_collection + analysis + conclusion + presentation) / 4);
  };

  const handleGrade = async () => {
    if (!selectedReport) return;
    setSubmitting(true);

    try {
      const finalGrade = calculateGrade();

      const { error } = await supabase
        .from("student_reports")
        .update({
          status: "graded",
          grade: finalGrade,
          grade_components: {
            data_collection: grading.data_collection,
            analysis: grading.analysis,
            conclusion: grading.conclusion,
            presentation: grading.presentation,
          },
          teacher_feedback: grading.feedback,
          reviewed_at: new Date().toISOString(),
        })
        .eq("id", selectedReport.id);

      if (error) throw error;

      // Refresh list
      fetchReports();
      setGradingDialog(false);
      setSelectedReport(null);
      alert("Laporan berhasil dinilai!");
    } catch (error) {
      console.error("Error:", error);
      alert("Gagal menyimpan nilai");
    } finally {
      setSubmitting(false);
    }
  };

  const stats = {
    total: reports.length,
    pending: reports.filter((r) => r.status === "submitted").length,
    reviewed: reports.filter((r) => r.status === "graded").length,
    average: reports
      .filter((r) => r.grade !== null)
      .reduce((acc, r) => acc + (r.grade || 0), 0) /
      (reports.filter((r) => r.grade !== null).length || 1),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          Laporan Siswa
        </h1>
        <p className="text-gray-600 mt-1">
          Tinjau dan nilai laporan praktikum siswa
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-xl font-bold">{stats.total}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-xl font-bold text-blue-600">{stats.pending}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Dinilai</p>
              <p className="text-xl font-bold text-green-600">{stats.reviewed}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Rata-rata</p>
              <p className="text-xl font-bold text-amber-600">
                {isNaN(stats.average) ? "-" : Math.round(stats.average)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Cari nama siswa atau judul praktikum..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Status</SelectItem>
            <SelectItem value="submitted">Pending</SelectItem>
            <SelectItem value="graded">Sudah Dinilai</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Reports List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : filteredReports.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Tidak ada laporan</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredReports.map((report) => (
            <Card key={report.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 truncate">
                        {report.experiments?.title || "Praktikum"}
                      </h3>
                      {getStatusBadge(report.status)}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>👤 {report.profiles?.full_name || "Siswa"}</span>
                      <span>Kelas {report.experiments?.level || "-"}</span>
                      {report.submitted_at && (
                        <span>📅 {formatDate(report.submitted_at)}</span>
                      )}
                    </div>
                    {report.teacher_feedback && (
                      <p className="text-sm text-gray-600 mt-2 line-clamp-2">
                        💬 {report.teacher_feedback}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    {report.grade !== null && (
                      <div className="text-right">
                        <p className={`text-2xl font-bold ${
                          report.grade >= 75 ? "text-green-600" : "text-red-600"
                        }`}>
                          {report.grade}
                        </p>
                        <p className="text-xs text-gray-500">/ 100</p>
                      </div>
                    )}
                    {report.status === "submitted" && (
                      <Button
                        onClick={() => {
                          setSelectedReport(report);
                          setGradingDialog(true);
                        }}
                        className="gap-2"
                      >
                        <Star className="w-4 h-4" />
                        Nilai
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Grading Dialog */}
      <Dialog open={gradingDialog} onOpenChange={setGradingDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle> Nilai Laporan</DialogTitle>
            <DialogDescription>
              {selectedReport?.experiments?.title} - {selectedReport?.profiles?.full_name}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            {/* Grade Components */}
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Pengumpulan Data</Label>
                  <span className="font-medium">{grading.data_collection}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={grading.data_collection}
                  onChange={(e) => setGrading({ ...grading, data_collection: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Analisis</Label>
                  <span className="font-medium">{grading.analysis}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={grading.analysis}
                  onChange={(e) => setGrading({ ...grading, analysis: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Kesimpulan</Label>
                  <span className="font-medium">{grading.conclusion}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={grading.conclusion}
                  onChange={(e) => setGrading({ ...grading, conclusion: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label>Presentasi</Label>
                  <span className="font-medium">{grading.presentation}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={grading.presentation}
                  onChange={(e) => setGrading({ ...grading, presentation: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>
            </div>

            {/* Final Grade */}
            <div className="bg-gray-50 rounded-lg p-4 flex items-center justify-between">
              <span className="font-medium">Nilai Akhir</span>
              <span className={`text-3xl font-bold ${
                calculateGrade() >= 75 ? "text-green-600" : "text-red-600"
              }`}>
                {calculateGrade()}
              </span>
            </div>

            {/* Feedback */}
            <div className="space-y-2">
              <Label>Feedback untuk Siswa</Label>
              <Textarea
                placeholder="Tulis feedback untuk siswa..."
                value={grading.feedback}
                onChange={(e) => setGrading({ ...grading, feedback: e.target.value })}
                rows={4}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setGradingDialog(false)}>
              Batal
            </Button>
            <Button onClick={handleGrade} disabled={submitting}>
              {submitting ? "Menyimpan..." : "Simpan Nilai"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
