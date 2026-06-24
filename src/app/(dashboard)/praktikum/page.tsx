"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FlaskConical,
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Clock,
  Users,
  BookOpen,
  ChevronDown,
  Loader2,
  GraduationCap,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Experiment {
  id: string;
  title: string;
  subject: string;
  level: number;
  semester: number;
  description: string | null;
  objectives: string[] | null;
  materials: string[] | null;
  estimated_duration: number | null;
  difficulty: string | null;
  is_published: boolean;
  created_at: string;
}

interface Class {
  id: string;
  name: string;
  level: number;
}

export default function PraktikumPage() {
  const [experiments, setExperiments] = useState<Experiment[]>([]);
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<string>("all");
  const [selectedSubject, setSelectedSubject] = useState<string>("all");
  const [userRole, setUserRole] = useState<string>("");
  const [userClassId, setUserClassId] = useState<string | null>(null);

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
        .select("role, class_id")
        .eq("id", user.id)
        .single();
      if (data) {
        setUserRole(data.role);
        setUserClassId(data.class_id);
      }
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch experiments
      let query = supabase
        .from("experiments")
        .select("*")
        .eq("is_published", true)
        .order("level")
        .order("semester");

      if (selectedLevel !== "all") {
        query = query.eq("level", parseInt(selectedLevel));
      }
      if (selectedSubject !== "all") {
        query = query.eq("subject", selectedSubject);
      }
      if (searchQuery) {
        query = query.ilike("title", `%${searchQuery}%`);
      }

      const { data: experimentsData } = await query;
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

  useEffect(() => {
    fetchData();
  }, [selectedLevel, selectedSubject]);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    const timeoutId = setTimeout(() => {
      fetchData();
    }, 300);
    return () => clearTimeout(timeoutId);
  };

  const getDifficultyBadge = (difficulty: string | null) => {
    const variants: Record<string, "default" | "secondary" | "outline"> = {
      easy: "default",
      medium: "secondary",
      hard: "outline",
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

  const getSubjectBadge = (subject: string) => {
    const colors: Record<string, string> = {
      "ipa-fisika": "bg-blue-100 text-blue-800",
      "ipa-biologi": "bg-green-100 text-green-800",
      "ipa-kimia": "bg-purple-100 text-purple-800",
    };
    const labels: Record<string, string> = {
      "ipa-fisika": "Fisika",
      "ipa-biologi": "Biologi",
      "ipa-kimia": "Kimia",
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[subject] || "bg-gray-100 text-gray-800"}`}>
        {labels[subject] || subject}
      </span>
    );
  };

  const canManage = userRole === "guru" || userRole === "admin";

  const totalExperiments = experiments.length;
  const physicsCount = experiments.filter(e => e.subject === "ipa-fisika").length;
  const biologyCount = experiments.filter(e => e.subject === "ipa-biologi").length;
  const chemistryCount = experiments.filter(e => e.subject === "ipa-kimia").length;

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Modul Praktikum
          </h1>
          <p className="text-gray-600 mt-1">
            Akses materi dan panduan eksperimen IPA
          </p>
        </div>
        {canManage && (
          <Link href="/praktikum/new">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Tambah Modul
            </Button>
          </Link>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <FlaskConical className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-xl font-bold">{totalExperiments}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <span className="text-blue-600 font-bold">F</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">Fisika</p>
              <p className="text-xl font-bold">{physicsCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <span className="text-green-600 font-bold">B</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">Biologi</p>
              <p className="text-xl font-bold">{biologyCount}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-4">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <span className="text-purple-600 font-bold">K</span>
            </div>
            <div>
              <p className="text-sm text-gray-600">Kimia</p>
              <p className="text-xl font-bold">{chemistryCount}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Cari praktikum..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedLevel} onValueChange={setSelectedLevel}>
          <SelectTrigger className="w-full sm:w-[150px]">
            <SelectValue placeholder="Kelas" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Kelas</SelectItem>
            <SelectItem value="7">Kelas VII</SelectItem>
            <SelectItem value="8">Kelas VIII</SelectItem>
            <SelectItem value="9">Kelas IX</SelectItem>
          </SelectContent>
        </Select>
        <Select value={selectedSubject} onValueChange={setSelectedSubject}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Mapel" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Mapel</SelectItem>
            <SelectItem value="ipa-fisika">IPA Fisika</SelectItem>
            <SelectItem value="ipa-biologi">IPA Biologi</SelectItem>
            <SelectItem value="ipa-kimia">IPA Kimia</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Experiments Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      ) : experiments.length === 0 ? (
        <div className="text-center py-12">
          <FlaskConical className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Tidak ada praktikum ditemukan</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {experiments.map((experiment) => (
            <Card key={experiment.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {getSubjectBadge(experiment.subject)}
                    <Badge variant="outline">Kelas {experiment.level}</Badge>
                  </div>
                  {getDifficultyBadge(experiment.difficulty)}
                </div>
                <CardTitle className="text-lg mt-3 line-clamp-2">
                  {experiment.title}
                </CardTitle>
                <CardDescription className="line-clamp-2">
                  {experiment.description || "Tidak ada deskripsi"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                  {experiment.estimated_duration && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{experiment.estimated_duration} menit</span>
                    </div>
                  )}
                  {experiment.materials && (
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{experiment.materials.length} alat/bahan</span>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <Link href={`/praktikum/${experiment.id}`} className="flex-1">
                    <Button variant="outline" className="w-full gap-2">
                      <Eye className="w-4 h-4" />
                      Lihat
                    </Button>
                  </Link>
                  {userRole === "siswa" && (
                    <Link href={`/praktikum/${experiment.id}/notebook`} className="flex-1">
                      <Button className="w-full gap-2">
                        <GraduationCap className="w-4 h-4" />
                        Mulai
                      </Button>
                    </Link>
                  )}
                  {canManage && (
                    <Link href={`/praktikum/${experiment.id}/edit`}>
                      <Button variant="ghost" size="icon">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </Link>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
