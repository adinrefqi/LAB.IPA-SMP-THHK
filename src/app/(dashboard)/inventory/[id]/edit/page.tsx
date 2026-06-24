"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Package,
  Loader2,
  QrCode,
  Trash2,
  Save,
  AlertTriangle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

interface Category {
  id: string;
  name: string;
  type: string;
}

interface InventoryItem {
  id: string;
  name: string;
  category_id: string | null;
  quantity: number;
  unit: string;
  location: string | null;
  qr_code: string | null;
  condition: string;
  min_stock: number;
  supplier: string | null;
  notes: string | null;
  image_url: string | null;
  created_at: string;
  inventory_categories?: {
    name: string;
    type: string;
  };
}

interface Chemical {
  id: string;
  inventory_item_id: string;
  cas_number: string | null;
  formula: string | null;
  hazard_class: string[] | null;
  expiration_date: string | null;
  storage_requirements: string | null;
}

export default function EditInventoryPage() {
  const params = useParams();
  const router = useRouter();
  const [item, setItem] = useState<InventoryItem | null>(null);
  const [chemical, setChemical] = useState<Chemical | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    category_id: "",
    quantity: 0,
    unit: "",
    location: "",
    condition: "good",
    min_stock: 0,
    supplier: "",
    notes: "",
    cas_number: "",
    formula: "",
    hazard_class: [] as string[],
    expiration_date: "",
    storage_requirements: "",
  });

  const supabase = createClient();

  useEffect(() => {
    fetchData();
  }, [params.id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // Fetch item
      const { data: itemData } = await supabase
        .from("inventory_items")
        .select(`
          *,
          inventory_categories (name, type)
        `)
        .eq("id", params.id)
        .single();

      if (!itemData) {
        router.push("/inventory");
        return;
      }

      setItem(itemData);

      // Set form data
      setFormData({
        name: itemData.name || "",
        category_id: itemData.category_id || "",
        quantity: itemData.quantity || 0,
        unit: itemData.unit || "",
        location: itemData.location || "",
        condition: itemData.condition || "good",
        min_stock: itemData.min_stock || 0,
        supplier: itemData.supplier || "",
        notes: itemData.notes || "",
        cas_number: "",
        formula: "",
        hazard_class: [],
        expiration_date: "",
        storage_requirements: "",
      });

      // Fetch chemical data if exists
      if (itemData.inventory_categories?.type === "chemical") {
        const { data: chemData } = await supabase
          .from("chemicals")
          .select("*")
          .eq("inventory_item_id", params.id)
          .single();

        if (chemData) {
          setChemical(chemData);
          setFormData((prev) => ({
            ...prev,
            cas_number: chemData.cas_number || "",
            formula: chemData.formula || "",
            hazard_class: chemData.hazard_class || [],
            expiration_date: chemData.expiration_date || "",
            storage_requirements: chemData.storage_requirements || "",
          }));
        }
      }

      // Fetch categories
      const { data: categoriesData } = await supabase
        .from("inventory_categories")
        .select("*")
        .order("name");
      if (categoriesData) setCategories(categoriesData);

    } catch (err) {
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setError("");

    try {
      // Update inventory item
      const { error: itemError } = await supabase
        .from("inventory_items")
        .update({
          name: formData.name,
          category_id: formData.category_id || null,
          quantity: formData.quantity,
          unit: formData.unit,
          location: formData.location || null,
          condition: formData.condition,
          min_stock: formData.min_stock,
          supplier: formData.supplier || null,
          notes: formData.notes || null,
        })
        .eq("id", params.id);

      if (itemError) throw itemError;

      // Update or create chemical data
      if (item?.inventory_categories?.type === "chemical") {
        if (chemical) {
          await supabase
            .from("chemicals")
            .update({
              cas_number: formData.cas_number || null,
              formula: formData.formula || null,
              hazard_class: formData.hazard_class,
              expiration_date: formData.expiration_date || null,
              storage_requirements: formData.storage_requirements || null,
            })
            .eq("inventory_item_id", params.id);
        } else {
          await supabase.from("chemicals").insert({
            inventory_item_id: params.id,
            cas_number: formData.cas_number,
            formula: formData.formula,
            hazard_class: formData.hazard_class,
            expiration_date: formData.expiration_date,
            storage_requirements: formData.storage_requirements,
          });
        }
      }

      alert("Berhasil disimpan!");
      router.push("/inventory");
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      const { error } = await supabase
        .from("inventory_items")
        .delete()
        .eq("id", params.id);

      if (error) throw error;

      alert("Item berhasil dihapus!");
      router.push("/inventory");
    } catch (err) {
      alert("Gagal menghapus item");
    } finally {
      setDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  const hazardOptions = [
    { value: "flammable", label: "Mudah Terbakar" },
    { value: "corrosive", label: "Korosif" },
    { value: "toxic", label: "Beracun" },
    { value: "oxidizer", label: "Oksidator" },
    { value: "irritant", label: "Iritan" },
    { value: "environmental_hazard", label: "Bahaya Lingkungan" },
  ];

  const toggleHazard = (hazard: string) => {
    const current = formData.hazard_class;
    if (current.includes(hazard)) {
      handleChange(
        "hazard_class",
        current.filter((h) => h !== hazard)
      );
    } else {
      handleChange("hazard_class", [...current, hazard]);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Item tidak ditemukan</p>
        <Link href="/inventory">
          <Button className="mt-4">Kembali ke Inventory</Button>
        </Link>
      </div>
    );
  }

  const isChemical = item.inventory_categories?.type === "chemical";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/inventory">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">Edit Item</h1>
          <p className="text-gray-600">{item.name}</p>
        </div>
        <Button
          variant="destructive"
          onClick={() => setShowDeleteDialog(true)}
          className="gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Hapus
        </Button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <Tabs defaultValue="basic" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="basic">Informasi Dasar</TabsTrigger>
          <TabsTrigger value="details">Detail & Lokasi</TabsTrigger>
        </TabsList>

        <TabsContent value="basic" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Informasi Item</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Item *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Kategori</Label>
                  <Select
                    value={formData.category_id}
                    onValueChange={(v) => handleChange("category_id", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>
                          {cat.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Jumlah *</Label>
                  <Input
                    id="quantity"
                    type="number"
                    min="0"
                    value={formData.quantity}
                    onChange={(e) => handleChange("quantity", parseInt(e.target.value) || 0)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unit">Unit *</Label>
                  <Select
                    value={formData.unit}
                    onValueChange={(v) => handleChange("unit", v)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pcs">Pcs</SelectItem>
                      <SelectItem value="ml">ml</SelectItem>
                      <SelectItem value="L">Liter</SelectItem>
                      <SelectItem value="gram">Gram</SelectItem>
                      <SelectItem value="kg">Kg</SelectItem>
                      <SelectItem value="meter">Meter</SelectItem>
                      <SelectItem value="roll">Roll</SelectItem>
                      <SelectItem value="box">Box</SelectItem>
                      <SelectItem value="lembar">Lembar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="condition">Kondisi</Label>
                  <Select
                    value={formData.condition}
                    onValueChange={(v) => handleChange("condition", v)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="good">Baik</SelectItem>
                      <SelectItem value="damaged">Rusak</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                      <SelectItem value="disposed">Dimusnahkan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="min_stock">Minimum Stok (untuk alert)</Label>
                  <Input
                    id="min_stock"
                    type="number"
                    min="0"
                    value={formData.min_stock}
                    onChange={(e) => handleChange("min_stock", parseInt(e.target.value) || 0)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="supplier">Supplier</Label>
                  <Input
                    id="supplier"
                    value={formData.supplier}
                    onChange={(e) => handleChange("supplier", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Chemical Info */}
          {isChemical && (
            <Card>
              <CardHeader>
                <CardTitle>Informasi Bahan Kimia</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cas_number">CAS Number</Label>
                    <Input
                      id="cas_number"
                      value={formData.cas_number}
                      onChange={(e) => handleChange("cas_number", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="formula">Rumus Kimia</Label>
                    <Input
                      id="formula"
                      value={formData.formula}
                      onChange={(e) => handleChange("formula", e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Kelas Bahaya</Label>
                  <div className="flex flex-wrap gap-2">
                    {hazardOptions.map((hazard) => (
                      <Badge
                        key={hazard.value}
                        variant={formData.hazard_class.includes(hazard.value) ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => toggleHazard(hazard.value)}
                      >
                        {hazard.label}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiration_date">Tanggal Kadaluarsa</Label>
                    <Input
                      id="expiration_date"
                      type="date"
                      value={formData.expiration_date}
                      onChange={(e) => handleChange("expiration_date", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="storage_requirements">Persyaratan Penyimpanan</Label>
                    <Input
                      id="storage_requirements"
                      value={formData.storage_requirements}
                      onChange={(e) => handleChange("storage_requirements", e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="details" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Lokasi & Catatan</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="location">Lokasi Penyimpanan</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleChange("location", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Catatan Tambahan</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => handleChange("notes", e.target.value)}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* QR Code */}
          {item.qr_code && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="w-5 h-5" />
                  QR Code
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                  <QrCode className="w-16 h-16 text-gray-400" />
                </div>
                <p className="text-sm text-gray-500 mt-4 font-mono">{item.qr_code}</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Submit */}
      <div className="flex justify-end gap-4">
        <Link href="/inventory">
          <Button variant="outline">Batal</Button>
        </Link>
        <Button onClick={handleSave} disabled={saving} className="gap-2">
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          Simpan Perubahan
        </Button>
      </div>

      {/* Delete Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600">
              <AlertTriangle className="w-5 h-5" />
              Hapus Item
            </DialogTitle>
            <DialogDescription>
              Apakah kamu yakin ingin menghapus "{item.name}"? Tindakan ini tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Batal
            </Button>
            <Button variant="destructive" onClick={handleDelete} disabled={deleting}>
              {deleting ? "Menghapus..." : "Hapus"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
