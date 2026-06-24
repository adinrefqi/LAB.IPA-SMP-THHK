"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Package,
  Plus,
  Search,
  Filter,
  QrCode,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  AlertTriangle,
  X,
  Loader2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  location: string | null;
  condition: string;
  min_stock: number;
  category_id: string | null;
  qr_code: string | null;
  image_url: string | null;
  notes: string | null;
  created_at: string;
  inventory_categories?: {
    name: string;
    type: string;
  };
}

interface Category {
  id: string;
  name: string;
  type: string;
}

export default function InventoryPage() {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedCondition, setSelectedCondition] = useState<string>("all");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [userRole, setUserRole] = useState<string>("");

  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    fetchData();
    fetchUserProfile();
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
      // Fetch items
      let query = supabase
        .from("inventory_items")
        .select(`
          *,
          inventory_categories (name, type)
        `)
        .order("name");

      if (selectedCategory !== "all") {
        query = query.eq("category_id", selectedCategory);
      }

      if (selectedCondition !== "all") {
        query = query.eq("condition", selectedCondition);
      }

      if (searchQuery) {
        query = query.ilike("name", `%${searchQuery}%`);
      }

      const { data: itemsData, error: itemsError } = await query;

      if (itemsData) setItems(itemsData);
      if (itemsError) console.error("Error fetching items:", itemsError);

      // Fetch categories
      const { data: categoriesData } = await supabase
        .from("inventory_categories")
        .select("*")
        .order("name");

      if (categoriesData) setCategories(categoriesData);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedCategory, selectedCondition]);

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    const timeoutId = setTimeout(() => {
      fetchData();
    }, 300);
    return () => clearTimeout(timeoutId);
  };

  const handleDelete = async () => {
    if (!selectedItem) return;

    const { error } = await supabase
      .from("inventory_items")
      .delete()
      .eq("id", selectedItem.id);

    if (!error) {
      setItems(items.filter((i) => i.id !== selectedItem.id));
      setShowDeleteModal(false);
      setSelectedItem(null);
    }
  };

  const getStockStatus = (quantity: number, minStock: number) => {
    if (quantity === 0) return { label: "Habis", variant: "danger" as const };
    if (quantity <= minStock) return { label: "Low Stock", variant: "warning" as const };
    return { label: "Tersedia", variant: "success" as const };
  };

  const getConditionBadge = (condition: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      good: "default",
      damaged: "destructive",
      maintenance: "secondary",
      disposed: "outline",
    };
    const labels: Record<string, string> = {
      good: "Baik",
      damaged: "Rusak",
      maintenance: "Maintenance",
      disposed: "Dimusnahkan",
    };
    return (
      <Badge variant={variants[condition] || "default"}>
        {labels[condition] || condition}
      </Badge>
    );
  };

  const totalItems = items.length;
  const lowStockItems = items.filter((i) => i.quantity <= i.min_stock && i.quantity > 0).length;
  const outOfStock = items.filter((i) => i.quantity === 0).length;

  const canManage = userRole === "laboran" || userRole === "admin";

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Inventory Laboratorium
          </h1>
          <p className="text-gray-600 mt-1">
            Kelola semua peralatan dan bahan laboratorium
          </p>
        </div>
        {canManage && (
          <Link href="/inventory/new">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Tambah Item
            </Button>
          </Link>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Items</p>
              <p className="text-2xl font-bold text-gray-900">{totalItems}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Low Stock</p>
              <p className="text-2xl font-bold text-amber-600">{lowStockItems}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center gap-4 p-6">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <X className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Habis</p>
              <p className="text-2xl font-bold text-red-600">{outOfStock}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Cari nama item..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue placeholder="Kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Kategori</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={selectedCondition} onValueChange={setSelectedCondition}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Kondisi" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Kondisi</SelectItem>
            <SelectItem value="good">Baik</SelectItem>
            <SelectItem value="damaged">Rusak</SelectItem>
            <SelectItem value="maintenance">Maintenance</SelectItem>
            <SelectItem value="disposed">Dimusnahkan</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Items Table */}
      <Card>
        <CardHeader className="border-b pb-4">
          <CardTitle className="flex items-center gap-2">
            <Package className="w-5 h-5" />
            Daftar Inventory
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Tidak ada item ditemukan</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">
                      Nama Item
                    </th>
                    <th className="text-left px-4 py-3 text-sm font-medium text-gray-600 hidden md:table-cell">
                      Kategori
                    </th>
                    <th className="text-left px-4 py-3 text-sm font-medium text-gray-600">
                      Stok
                    </th>
                    <th className="text-left px-4 py-3 text-sm font-medium text-gray-600 hidden sm:table-cell">
                      Lokasi
                    </th>
                    <th className="text-left px-4 py-3 text-sm font-medium text-gray-600 hidden lg:table-cell">
                      Kondisi
                    </th>
                    <th className="text-right px-4 py-3 text-sm font-medium text-gray-600">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {items.map((item) => {
                    const stockStatus = getStockStatus(item.quantity, item.min_stock);
                    return (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            {item.qr_code && (
                              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                                <QrCode className="w-5 h-5 text-gray-500" />
                              </div>
                            )}
                            <div>
                              <p className="font-medium text-gray-900">
                                {item.name}
                              </p>
                              {item.qr_code && (
                                <p className="text-xs text-gray-500">
                                  {item.qr_code}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600 hidden md:table-cell">
                          {item.inventory_categories?.name || "-"}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">
                              {item.quantity} {item.unit}
                            </span>
                            <Badge variant={stockStatus.variant}>
                              {stockStatus.label}
                            </Badge>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-600 hidden sm:table-cell">
                          {item.location || "-"}
                        </td>
                        <td className="px-4 py-4 hidden lg:table-cell">
                          {getConditionBadge(item.condition)}
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <Link href={`/inventory/${item.id}`}>
                              <Button variant="ghost" size="icon">
                                <Eye className="w-4 h-4" />
                              </Button>
                            </Link>
                            {canManage && (
                              <>
                                <Link href={`/inventory/${item.id}/edit`}>
                                  <Button variant="ghost" size="icon">
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                </Link>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => {
                                    setSelectedItem(item);
                                    setShowDeleteModal(true);
                                  }}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => {
              setShowDeleteModal(false);
              setSelectedItem(null);
            }}
          ></div>
          <Card className="relative z-10 w-full max-w-md">
            <CardHeader>
              <CardTitle>Hapus Item</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Apakah Anda yakin ingin menghapus item{" "}
                <span className="font-semibold">{selectedItem.name}</span>?
                Tindakan ini tidak dapat dibatalkan.
              </p>
            </CardContent>
            <div className="flex justify-end gap-3 p-4 border-t">
              <Button
                variant="outline"
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedItem(null);
                }}
              >
                Batal
              </Button>
              <Button variant="destructive" onClick={handleDelete}>
                Hapus
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
