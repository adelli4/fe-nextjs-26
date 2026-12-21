import { notFound } from "next/navigation";
import Navbar from "../../components/NavBar";
import {
  getProductCategory,
  getProductName,
  getProductPrice,
  getProductStock,
  type Product,
} from "../../data/products";

async function getProduct(id: string): Promise<Product | null> {
  // Fetch detail dijalankan di Server Component, bukan terkena CORS browser.
  const baseUrl = process.env.API_URL;
  if (!baseUrl) throw new Error("API_URL belum dikonfigurasi.");

  const response = await fetch(`${baseUrl}/products/${id}`, {
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(5000),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Gagal memuat detail produk");

  const result = await response.json();
  return result.data ?? result;
}

export default async function DetailProduk({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const produk = await getProduct(id);

  if (!produk) notFound();

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl p-8">
        <h1 className="font-display text-4xl text-[#30291f]">
          {getProductName(produk)}
        </h1>
        <p className="mt-4 text-lg">
          Rp {getProductPrice(produk).toLocaleString("id-ID")}
        </p>
        <p className="mt-2">Stok: {getProductStock(produk)}</p>
        <p className="mt-2">
          Kategori: {getProductCategory(produk)}
        </p>
      </main>
    </>
  );
}
