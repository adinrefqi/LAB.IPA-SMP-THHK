"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  FlaskConical,
  Clock,
  Users,
  AlertTriangle,
  BookOpen,
  Target,
  Play,
  Loader2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Experiment {
  id: string;
  title: string;
  subject: string;
  level: number;
  semester: number;
  description: string | null;
  objectives: string[] | null;
  materials: string[] | null;
  tools_needed: string[] | null;
  chemicals_needed: string[] | null;
  procedures: any;
  safety_notes: string | null;
  estimated_duration: number | null;
  difficulty: string | null;
  is_published: boolean;
  image_url: string | null;
}

export default function ExperimentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [experiment, setExperiment] = useState<Experiment | null>(null);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string>("");

  const supabase = createClient();

  useEffect(() => {
    fetchExperiment();
    fetchUserProfile();
  }, [params.id]);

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

  const fetchExperiment = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from("experiments")
        .select("*")
        .eq("id", params.id)
        .single();

      if (error) {
        console.error("Error:", error);
        router.push("/praktikum");
        return;
      }

      setExperiment(data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const getSubjectBadge = (subject: string) => {
    const colors: Record<string, string> = {
      "ipa-fisika": "bg-blue-100 text-blue-800",
      "ipa-biologi": "bg-green-100 text-green-800",
      "ipa-kimia": "bg-purple-100 text-purple-800",
    };
    const labels: Record<string, string> = {
      "ipa-fisika": "IPA Fisika",
      "ipa-biologi": "IPA Biologi",
      "ipa-kimia": "IPA Kimia",
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${colors[subject] || "bg-gray-100"}`}>
        {labels[subject] || subject}
      </span>
    );
  };

  const getDifficultyBadge = (difficulty: string | null) => {
    const variants: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
      easy: "default",
      medium: "secondary",
      hard: "destructive",
    };
    const labels: Record<string, string> = {
      easy: "Mudah",
      medium: "Sedang",
      hard: "Sulit",
    };
    return (
      <Badge variant={variants[difficulty || ""] || "default"}>
        {labels[difficulty || ""] || difficulty}
      </Badge>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!experiment) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Praktikum tidak ditemukan</p>
        <Link href="/praktikum">
          <Button className="mt-4">Kembali ke Praktikum</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/praktikum">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap">
            {getSubjectBadge(experiment.subject)}
            <Badge variant="outline">Kelas {experiment.level}</Badge>
            <Badge variant="outline">Semester {experiment.semester}</Badge>
            {getDifficultyBadge(experiment.difficulty)}
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
            {experiment.title}
          </h1>
        </div>
        {userRole === "siswa" && (
          <Link href={`/praktikum/${experiment.id}/notebook`}>
            <Button className="gap-2">
              <Play className="w-4 h-4" />
              Mulai Praktikum
            </Button>
          </Link>
        )}
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {experiment.estimated_duration && (
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-gray-500">Durasi</p>
                <p className="font-semibold">{experiment.estimated_duration} menit</p>
              </div>
            </CardContent>
          </Card>
        )}
        {experiment.materials && (
          <Card>
            <CardContent className="flex items-center gap-3 p-4">
              <BookOpen className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm text-gray-500">Bahan</p>
                <p className="font-semibold">{experiment.materials.length} item</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Description */}
      {experiment.description && (
        <Card>
          <CardHeader>
            <CardTitle>Deskripsi</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">{experiment.description}</p>
          </CardContent>
        </Card>
      )}

      {/* Objectives */}
      {experiment.objectives && experiment.objectives.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Tujuan Praktikum
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {experiment.objectives.map((obj: string, index: number) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-primary text-sm font-medium flex-shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-gray-600">{obj}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Materials */}
      {experiment.materials && experiment.materials.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Alat & Bahan
            </CardTitle>
            <CardDescription>
              Siapkan semua alat dan bahan sebelum memulai praktikum
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {experiment.materials.map((material: string, index: number) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-medium">{index + 1}</span>
                  </div>
                  <span className="text-gray-700">{material}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Safety Notes */}
      {experiment.safety_notes && (
        <Card className="border-amber-200 bg-amber-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-800">
              <AlertTriangle className="w-5 h-5" />
              Peringatan Keselamatan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-amber-700">{experiment.safety_notes}</p>
          </CardContent>
        </Card>
      )}

      {/* Start Button (for students) */}
      {userRole === "siswa" && (
        <div className="flex justify-center py-6">
          <Link href={`/praktikum/${experiment.id}/notebook`}>
            <Button size="lg" className="gap-2 px-8">
              <Play className="w-5 h-5" />
              Mulai Catat di Lab Notebook
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
