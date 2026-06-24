"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Star,
  Loader2,
  Eye,
  Edit,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

interface StudentReport {
  id: string;
  experiment_id: string | null;
  status: string;
  grade: number | null;
  teacher_feedback: string | null;
  submitted_at: string | null;
  reviewed_at: string | null;
  created_at: string;
  experiments?: {
    title: string;
    subject: string;
    level: number;
  };
}

export default function LaporanSiswaPage() {
  const [reports, setReports] = useState<StudentReport[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  const supabase = createClient();

  useEffect(() => {
    fetchReports();
  }, [filter]);

  const fetchReports = async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      let query = supabase
        .from("student_reports")
        .select(`
          *,
          experiments (title, subject, level)
        `)
        .eq("student_id", user.id)
        .order("created_at", { ascending: false });

      if (filter !== "all") {
        query = query.eq("status", filter);
      }

      const { data } = await query;
      if (data) setReports(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
      draft: "secondary",
      submitted: "default",
      reviewed: "outline",
      revision_requested: "destructive",
      graded: "default",
    };
    const labels: Record<string, string> = {
      draft: "Draft",
      submitted: "Terkirim",
      reviewed: "Ditinjau",
      revision_requested: "Revisi",
      graded: "Dinilai",
    };
    const colors: Record<string, string> = {
      draft: "bg-gray-100 text-gray-700",
      submitted: "bg-blue-100 text-blue-700",
      reviewed: "bg-amber-100 text-amber-700",
      revision_requested: "bg-red-100 text-red-700",
      graded: "bg-green-100 text-green-700",
    };

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status]}`}>
        {labels[status] || status}
      </span>
    );
  };

  const getGradeColor = (grade: number | null) => {
    if (!grade) return "text-gray-600";
    if (grade >= 90) return "text-green-600";
    if (grade >= 75) return "text-blue-600";
    if (grade >= 60) return "text-amber-600";
    return "text-red-600";
  };

  const stats = {
    total: reports.length,
    draft: reports.filter(r => r.status === "draft").length,
    submitted: reports.filter(r => r.status === "submitted").length,
    graded: reports.filter(r => r.status === "graded").length,
  };

  const averageGrade = reports
    .filter(r => r.grade !== null)
    .reduce((acc, r) => acc + (r.grade || 0), 0) /
    (reports.filter(r => r.grade !== null).length || 1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          Laporan Saya
        </h1>
        <p className="text-gray-600 mt-1">
          Kelola dan pantau laporan praktikum kamu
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
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Edit className="w-5 h-5 text-gray-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Draft</p>
              <p className="text-xl font-bold">{stats.draft}</p>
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
              <p className="text-xl font-bold">{stats.submitted}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Rata-rata</p>
              <p className={`text-xl font-bold ${getGradeColor(Math.round(averageGrade))}`}>
                {isNaN(averageGrade) ? "-" : Math.round(averageGrade)}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {["all", "draft", "submitted", "reviewed", "revision_requested", "graded"].map((status) => (
          <Button
            key={status}
            variant={filter === status ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(status)}
          >
            {status === "all" ? "Semua" :
              status === "draft" ? "Draft" :
              status === "submitted" ? "Pending" :
              status === "reviewed" ? "Ditinjau" :
              status === "revision_requested" ? "Revisi" : "Dinilai"}
          </Button>
        ))}
      </div>

      {/* Reports List */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : reports.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Belum ada laporan</p>
          <Link href="/praktikum">
            <Button className="mt-4 gap-2">
              <GraduationCap className="w-4 h-4" />
              Mulai Praktikum
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {reports.map((report) => (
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
                      <span>Kelas {report.experiments?.level || "-"}</span>
                      {report.submitted_at && (
                        <span>Submit: {formatDate(report.submitted_at)}</span>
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
                        <p className={`text-2xl font-bold ${getGradeColor(report.grade)}`}>
                          {report.grade}
                        </p>
                        <p className="text-xs text-gray-500">/ 100</p>
                      </div>
                    )}
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
