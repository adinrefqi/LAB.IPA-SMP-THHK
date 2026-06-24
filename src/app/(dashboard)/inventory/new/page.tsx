"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Package,
  Loader2,
  QrCode,
  Camera,
  X,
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
import { generateQRCode } from "@/lib/utils";

interface Category {
  id: string;
  name: string;
  type: string;
}

interface InventoryFormData {
  name: string;
  category_id: string;
  quantity: number;
  unit: string;
  location: string;
  condition: string;
  min_stock: number;
  supplier: string;
  notes: string;
  // Chemical specific
  cas_number: string;
  formula: string;
  hazard_class: string[];
  expiration_date: string;
  storage_requirements: string;
}

export default function NewInventoryPage() {
  const [formData, setFormData] = useState<InventoryFormData>({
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
    hazard_class: [],
    expiration_date: "",
    storage_requirements: "",
  });
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState<string | null>(null);

  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("inventory_categories")
      .select("*")
      .order("name");
    if (data) setCategories(data);
    setLoading(false);
  };

  const selectedCategory = categories.find((c) => c.id === formData.category_id);
  const isChemical = selectedCategory?.type === "chemical";

  const handleChange = (field: keyof InventoryFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      // Generate QR code
      const qrCodeValue = `LAB-${Date.now().toString(36).toUpperCase()}`;
      const qrImageUrl = await generateQRCode(qrCodeValue);

      // Insert inventory item
      const { data: { user } } = await supabase.auth.getUser();

      const { data: itemData, error: itemError } = await supabase
        .from("inventory_items")
        .insert({
          name: formData.name,
          category_id: formData.category_id || null,
          quantity: formData.quantity,
          unit: formData.unit,
          location: formData.location || null,
          qr_code: qrCodeValue,
          condition: formData.condition,
          min_stock: formData.min_stock,
          supplier: formData.supplier || null,
          notes: formData.notes || null,
          image_url: qrImageUrl,
          created_by: user?.id,
        })
        .select()
        .single();

      if (itemError) throw itemError;

      // If chemical, insert into chemicals table
      if (isChemical && itemData) {
        const { error: chemicalError } = await supabase
          .from("chemicals")
          .insert({
            inventory_item_id: itemData.id,
            cas_number: formData.cas_number || null,
            formula: formData.formula || null,
            hazard_class: formData.hazard_class,
            expiration_date: formData.expiration_date || null,
            storage_requirements: formData.storage_requirements || null,
          });

        if (chemicalError) console.error("Chemical insert error:", chemicalError);
      }

      router.push("/inventory");
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan saat menyimpan");
      setSaving(false);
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/inventory">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Tambah Item Baru
          </h1>
          <p className="text-gray-600">Tambah peralatan atau bahan ke inventory</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="basic">Informasi Dasar</TabsTrigger>
            <TabsTrigger value="details">Detail & Lokasi</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-6 mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Informasi Item</CardTitle>
                <CardDescription>
                  Lengkapi informasi dasar tentang item ini
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Item *</Label>
                    <Input
                      id="name"
                      placeholder="Contoh: Mikroskop Cahaya"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="category">Kategori</Label>
                    {loading ? (
                      <Input disabled placeholder="Memuat..." />
                    ) : (
                      <Select
                        value={formData.category_id}
                        onValueChange={(value) => handleChange("category_id", value)}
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
                    )}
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
                      onValueChange={(value) => handleChange("unit", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih unit" />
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
                      onValueChange={(value) => handleChange("condition", value)}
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
                      placeholder="Contoh: Toko Alat Lab Jakarta"
                      value={formData.supplier}
                      onChange={(e) => handleChange("supplier", e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Chemical Specific */}
            {isChemical && (
              <Card>
                <CardHeader>
                  <CardTitle>Informasi Bahan Kimia</CardTitle>
                  <CardDescription>
                    Lengkapi informasi MSDS untuk bahan kimia
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="cas_number">CAS Number</Label>
                      <Input
                        id="cas_number"
                        placeholder="Contoh: 64-17-5"
                        value={formData.cas_number}
                        onChange={(e) => handleChange("cas_number", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="formula">Rumus Kimia</Label>
                      <Input
                        id="formula"
                        placeholder="Contoh: C2H5OH"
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
                          onClick={() => {
                            const current = formData.hazard_class;
                            if (current.includes(hazard.value)) {
                              handleChange(
                                "hazard_class",
                                current.filter((h) => h !== hazard.value)
                              );
                            } else {
                              handleChange("hazard_class", [...current, hazard.value]);
                            }
                          }}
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
                        placeholder="Contoh: Simpan di tempat sejuk"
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
                <CardDescription>
                  Informasi lokasi penyimpanan dan catatan tambahan
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Lokasi Penyimpanan</Label>
                  <Input
                    id="location"
                    placeholder="Contoh: Lemari A1, Rak B2"
                    value={formData.location}
                    onChange={(e) => handleChange("location", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Catatan Tambahan</Label>
                  <Textarea
                    id="notes"
                    placeholder="Tambahkan catatan jika diperlukan..."
                    value={formData.notes}
                    onChange={(e) => handleChange("notes", e.target.value)}
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            {/* QR Code Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="w-5 h-5" />
                  QR Code
                </CardTitle>
                <CardDescription>
                  QR Code akan digenerate otomatis setelah item disimpan
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center">
                <div className="w-32 h-32 bg-gray-100 rounded-lg flex items-center justify-center">
                  <QrCode className="w-16 h-16 text-gray-400" />
                </div>
                <p className="text-sm text-gray-500 mt-4 text-center">
                  QR Code akan berisi ID unik untuk tracking item
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Submit Buttons */}
        <div className="flex justify-end gap-4">
          <Link href="/inventory">
            <Button variant="outline" type="button">
              Batal
            </Button>
          </Link>
          <Button type="submit" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Package className="w-4 h-4 mr-2" />
                Simpan Item
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
