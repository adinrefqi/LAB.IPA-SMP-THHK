"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Send,
  Plus,
  Trash2,
  Camera,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  AlertTriangle,
  Check,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
  safety_notes: string | null;
  estimated_duration: number | null;
}

interface LabNotebook {
  experiment_id: string;
  student_id: string;
  data_recorded: DataRow[];
  observations: string;
  conclusions: string;
  safety_acknowledged: boolean;
  status: "draft" | "submitted";
}

interface DataRow {
  id: string;
  waktu?: string;
  [key: string]: string | undefined;
}

export default function LabNotebookPage() {
  const params = useParams();
  const router = useRouter();
  const [experiment, setExperiment] = useState<Experiment | null>(null);
  const [notebook, setNotebook] = useState<LabNotebook | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [safetyAcknowledged, setSafetyAcknowledged] = useState(false);
  const [observations, setObservations] = useState("");
  const [conclusions, setConclusions] = useState("");
  const [dataRows, setDataRows] = useState<DataRow[]>([]);
  const [userId, setUserId] = useState<string>("");
  const [existingReport, setExistingReport] = useState<any>(null);

  const supabase = createClient();

  useEffect(() => {
    fetchData();
  }, [params.id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Get user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }
      setUserId(user.id);

      // Fetch experiment
      const { data: expData } = await supabase
        .from("experiments")
        .select("*")
        .eq("id", params.id)
        .single();

      if (expData) setExperiment(expData);

      // Check if report exists
      const { data: reportData } = await supabase
        .from("student_reports")
        .select("*")
        .eq("experiment_id", params.id)
        .eq("student_id", user.id)
        .single();

      if (reportData) {
        setExistingReport(reportData);
        setObservations(reportData.observations || "");
        setConclusions(reportData.conclusions || "");
        setSafetyAcknowledged(true);

        // Parse existing data rows
        if (reportData.data_recorded) {
          const parsed = typeof reportData.data_recorded === 'string'
            ? JSON.parse(reportData.data_recorded)
            : reportData.data_recorded;
          setDataRows(parsed || []);
        }
      } else {
        // Initialize with one empty row
        setDataRows([{ id: crypto.randomUUID() }]);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const addDataRow = () => {
    setDataRows([...dataRows, { id: crypto.randomUUID() }]);
  };

  const removeDataRow = (id: string) => {
    if (dataRows.length > 1) {
      setDataRows(dataRows.filter(row => row.id !== id));
    }
  };

  const updateDataCell = (rowId: string, field: string, value: string) => {
    setDataRows(rows =>
      rows.map(row =>
        row.id === rowId ? { ...row, [field]: value } : row
      )
    );
  };

  const handleSave = async () => {
    if (!userId) return;
    setSaving(true);

    try {
      const { error } = await supabase
        .from("student_reports")
        .upsert({
          experiment_id: params.id,
          student_id: userId,
          data_recorded: dataRows,
          observations,
          conclusions,
          status: existingReport?.status === "submitted" ? "submitted" : "draft",
          updated_at: new Date().toISOString(),
        }, {
          onConflict: 'experiment_id,student_id'
        });

      if (error) throw error;

      // Show success
      alert("Laporan berhasil disimpan!");
    } catch (error) {
      console.error("Error saving:", error);
      alert("Gagal menyimpan laporan");
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async () => {
    if (!safetyAcknowledged) {
      alert("Silakan centang checklist keselamatan terlebih dahulu!");
      return;
    }
    if (!observations || !conclusions) {
      alert("Silakan lengkapi semua field!");
      return;
    }
    if (dataRows.length === 0 || !dataRows[0]) {
      alert("Silakan tambahkan data pengamatan!");
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await supabase
        .from("student_reports")
        .upsert({
          experiment_id: params.id,
          student_id: userId,
          data_recorded: dataRows,
          observations,
          conclusions,
          status: "submitted",
          submitted_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }, {
          onConflict: 'experiment_id,student_id'
        });

      if (error) throw error;

      alert("Laporan berhasil disubmit!");
      router.push("/laporan");
    } catch (error) {
      console.error("Error submitting:", error);
      alert("Gagal submit laporan");
    } finally {
      setSubmitting(false);
    }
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
          <Button className="mt-4">Kembali</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href={`/praktikum/${params.id}`}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Lab Notebook
          </h1>
          <p className="text-gray-600">{experiment.title}</p>
        </div>
        {existingReport?.status === "submitted" && (
          <Badge variant="default" className="ml-auto">
            <Check className="w-4 h-4 mr-1" />
            Submitted
          </Badge>
        )}
      </div>

      {/* Safety Checklist */}
      <Card className={safetyAcknowledged ? "border-green-200 bg-green-50/50" : "border-amber-200"}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            {safetyAcknowledged ? (
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            ) : (
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            )}
            Checklist Keselamatan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={safetyAcknowledged}
              onChange={(e) => setSafetyAcknowledged(e.target.checked)}
              className="mt-1 w-5 h-5 rounded border-gray-300"
              disabled={existingReport?.status === "submitted"}
            />
            <div>
              <p className="font-medium text-gray-900">
                Saya telah membaca dan memahami prosedur keamanan
              </p>
              {experiment.safety_notes && (
                <p className="text-sm text-gray-600 mt-1">
                  {experiment.safety_notes}
                </p>
              )}
            </div>
          </label>
        </CardContent>
      </Card>

      {/* Data Recording */}
      <Card>
        <CardHeader>
          <CardTitle>Data Pengamatan</CardTitle>
          <CardDescription>
            Catat data hasil pengamatan kamu di sini
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Table Headers */}
            <div className="grid gap-3" style={{ gridTemplateColumns: "auto repeat(4, 1fr)" }}>
              <div className="font-medium text-gray-600">No</div>
              <div className="font-medium text-gray-600">
                <Input
                  placeholder="Kolom 1 (cth: Waktu)"
                  className="font-medium"
                  disabled={existingReport?.status === "submitted"}
                />
              </div>
              <div className="font-medium text-gray-600">
                <Input
                  placeholder="Kolom 2 (cth: Suhu)"
                  className="font-medium"
                  disabled={existingReport?.status === "submitted"}
                />
              </div>
              <div className="font-medium text-gray-600">
                <Input
                  placeholder="Kolom 3 (cth: Volume)"
                  className="font-medium"
                  disabled={existingReport?.status === "submitted"}
                />
              </div>
              <div className="font-medium text-gray-600">
                <Input
                  placeholder="Kolom 4"
                  className="font-medium"
                  disabled={existingReport?.status === "submitted"}
                />
              </div>
            </div>

            {/* Data Rows */}
            {dataRows.map((row, index) => (
              <div key={row.id} className="grid gap-3 items-center" style={{ gridTemplateColumns: "auto repeat(4, 1fr)" }}>
                <div className="text-center text-gray-500 font-medium">{index + 1}</div>
                <Input
                  placeholder="Data..."
                  value={row.col1 || ""}
                  onChange={(e) => updateDataCell(row.id, "col1", e.target.value)}
                  disabled={existingReport?.status === "submitted"}
                />
                <Input
                  placeholder="Data..."
                  value={row.col2 || ""}
                  onChange={(e) => updateDataCell(row.id, "col2", e.target.value)}
                  disabled={existingReport?.status === "submitted"}
                />
                <Input
                  placeholder="Data..."
                  value={row.col3 || ""}
                  onChange={(e) => updateDataCell(row.id, "col3", e.target.value)}
                  disabled={existingReport?.status === "submitted"}
                />
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Data..."
                    value={row.col4 || ""}
                    onChange={(e) => updateDataCell(row.id, "col4", e.target.value)}
                    disabled={existingReport?.status === "submitted"}
                  />
                  {existingReport?.status !== "submitted" && dataRows.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeDataRow(row.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}

            {/* Add Row Button */}
            {existingReport?.status !== "submitted" && (
              <Button
                variant="outline"
                onClick={addDataRow}
                className="gap-2"
              >
                <Plus className="w-4 h-4" />
                Tambah Baris
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Observations */}
      <Card>
        <CardHeader>
          <CardTitle>Observasi / Pengamatan</CardTitle>
          <CardDescription>
            Tulislah hasil pengamatan kamu selama praktikum
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Contoh: Saat air dipanaskan, gelembung-gelembung gas mulai muncul pada menit ke-3 dengan suhu 70°C..."
            value={observations}
            onChange={(e) => setObservations(e.target.value)}
            rows={5}
            disabled={existingReport?.status === "submitted"}
          />
        </CardContent>
      </Card>

      {/* Conclusions */}
      <Card>
        <CardHeader>
          <CardTitle>Kesimpulan</CardTitle>
          <CardDescription>
            Jelaskan kesimpulan dari praktikum yang kamu lakukan
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Contoh: Dari praktikum ini dapat disimpulkan bahwa..."
            value={conclusions}
            onChange={(e) => setConclusions(e.target.value)}
            rows={5}
            disabled={existingReport?.status === "submitted"}
          />
        </CardContent>
      </Card>

      {/* Actions */}
      {existingReport?.status !== "submitted" && (
        <div className="flex flex-col sm:flex-row gap-4 justify-end sticky bottom-4 bg-white p-4 rounded-xl shadow-lg border">
          <Button
            variant="outline"
            onClick={handleSave}
            disabled={saving}
            className="gap-2"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Simpan Draft
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={submitting || !safetyAcknowledged}
            className="gap-2"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            Submit Laporan
          </Button>
        </div>
      )}
    </div>
  );
}
