"use client";

import { useEffect, useState, type ChangeEvent, type SubmitEvent } from "react";
import {
  Alert,
  Button,
  CircularProgress,
  FormControlLabel,
  Switch,
  TextField,
} from "@mui/material";
import ProductForm from "./ProductForm";
import ProductTable from "./ProductTable";
import QtyCounter from "./QtyCounter";
import type { Paginated, Product } from "../data/products";
import {
  getProductName,
  getProductPrice,
  getProductStock,
} from "../data/products";

export default function ProductManager({
  initial,
  apiError,
}: {
  initial: Product[];
  apiError?: string | null;
}) {
  // State items dipusatkan di induk karena formulir dan tabel memakai data yang sama.
  const [items, setItems] = useState<Product[]>(initial);
  const [keyword, setKeyword] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(apiError ?? null);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  // Judul tab diperbarui setiap jumlah produk berubah.
  useEffect(() => {
    document.title = `Produk (${items.length})`;
  }, [items.length]);

  const addProduct = (product: Omit<Product, "id">) => {
    setItems((currentItems) => [
      ...currentItems,
      { id: Date.now(), ...product },
    ]);
  };

  const deleteProduct = (id: number) => {
    setItems((currentItems) =>
      currentItems.filter((product) => product.id !== id),
    );
  };

  // Pencarian lokal: nama produk diubah ke huruf kecil agar tidak peka huruf besar-kecil,
  // dan spasi di ujung kata kunci dihapus agar hasilnya tidak kosong.
  const trimmedKeyword = keyword.trim().toLowerCase();
  const searchedItems = items.filter((product) =>
    getProductName(product).toLowerCase().includes(trimmedKeyword),
  );
  const visibleItems = onlyAvailable
    ? searchedItems.filter((product) => getProductStock(product) > 0)
    : searchedItems;

  // Total nilai persediaan dihitung dari produk yang sedang dimuat menggunakan reduce.
  const stockValue = items.reduce(
    (total, product) =>
      total + getProductPrice(product) * getProductStock(product),
    0,
  );

  // Dipakai oleh tombol Sebelumnya dan Berikutnya.
  const fetchProducts = async (page = 1, search = keyword) => {
    // NEXT_PUBLIC_API_URL digunakan karena fetch dijalankan di peramban.
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!baseUrl) {
      setError("NEXT_PUBLIC_API_URL belum dikonfigurasi.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      // encodeURIComponent menjaga karakter khusus tetap aman di URL.
      const query = search
        ? `&search=${encodeURIComponent(search)}`
        : "";
      const response = await fetch(
        `${baseUrl}/products?page=${page}${query}`,
        { headers: { Accept: "application/json" } },
      );
      if (!response.ok) throw new Error("Gagal memuat data");

      const json: Paginated<Product> = await response.json();
      setItems(json.data);
      setCurrentPage(json.meta.current_page);
      setLastPage(json.meta.last_page);
    } catch {
      setError("Gagal memuat data. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  // Pencarian dipicu saat formulir dikirim.
  const cari = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const base = process.env.NEXT_PUBLIC_API_URL;
    if (!base) {
      setError("NEXT_PUBLIC_API_URL belum dikonfigurasi.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const q = encodeURIComponent(keyword);
      const res = await fetch(`${base}/products?search=${q}`, {
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error("Gagal");
      const json: Paginated<Product> = await res.json();
      setItems(json.data);
      setCurrentPage(json.meta.current_page);
      setLastPage(json.meta.last_page);
    } catch {
      setError("Gagal memuat data. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-xl border border-[#30291f]/10 bg-white/60 p-5 sm:p-6">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.18em] text-[#a84f32]">
            MANAJEMEN PRODUK
          </p>
          <h2 className="mt-1 font-display text-2xl text-[#30291f]">
            Kelola stok
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-[#756b5e]">Contoh jumlah:</span>
          <QtyCounter />
        </div>
      </div>

      <ProductForm onAdd={addProduct} />

      <div className="mt-6 flex flex-col gap-3 border-t border-[#30291f]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <form onSubmit={cari} className="flex items-center gap-2">
          <TextField
            label="Cari produk"
            size="small"
            value={keyword}
            onChange={(event: ChangeEvent<HTMLInputElement>) =>
              setKeyword(event.target.value)
            }
            sx={{ minWidth: { sm: 280 } }}
          />
          <Button type="submit" variant="contained">
            Cari
          </Button>
          {loading && <CircularProgress size={20} />}
        </form>
        <FormControlLabel
          label="Hanya yang tersedia"
          control={
            <Switch
              checked={onlyAvailable}
              onChange={(event) => setOnlyAvailable(event.target.checked)}
            />
          }
        />
      </div>

      {error && (
        <Alert severity="error" className="mt-4">
          {error}
        </Alert>
      )}

      {trimmedKeyword !== "" && (
        <p className="mt-4 text-xs text-[#756b5e]">
          Menampilkan {visibleItems.length} dari {items.length} produk untuk
          pencarian &ldquo;{keyword.trim()}&rdquo;.
        </p>
      )}

      <div className="mt-4 overflow-x-auto">
        {visibleItems.length === 0 ? (
          <p className="py-6 text-sm text-[#756b5e]">Tidak ada produk.</p>
        ) : (
          <ProductTable items={visibleItems} onDelete={deleteProduct} />
        )}
      </div>

      <div className="mt-4 flex items-center justify-end gap-2">
        <Button
          variant="outlined"
          disabled={loading || currentPage <= 1}
          onClick={() => void fetchProducts(currentPage - 1)}
        >
          Sebelumnya
        </Button>
        <span className="text-xs text-[#756b5e]">
          {currentPage} / {lastPage}
        </span>
        <Button
          variant="outlined"
          disabled={loading || currentPage >= lastPage}
          onClick={() => void fetchProducts(currentPage + 1)}
        >
          Berikutnya
        </Button>
      </div>

      <p className="mt-4 text-right text-sm font-semibold text-[#30291f]">
        Total nilai persediaan: Rp {stockValue.toLocaleString("id-ID")}
      </p>
    </section>
  );
}