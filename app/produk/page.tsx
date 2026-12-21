import Navbar from "../components/NavBar";
import ProductManager from "../components/ProductManager";
import {
  products,
  type Paginated,
  type Product,
} from "../data/products";

async function getProducts(): Promise<Paginated<Product>> {
  // API_URL hanya dibaca oleh Server Component, bukan dikirim ke browser.
  const baseUrl = process.env.API_URL;
  if (!baseUrl) throw new Error("API_URL belum dikonfigurasi.");

  const response = await fetch(`${baseUrl}/products`, {
    // no-store memastikan refresh selalu mengambil data terbaru dari Laravel.
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error("Gagal memuat produk");

  return response.json();
}

export default async function ProdukPage() {
  // Server Component menyimpan data awal agar halaman langsung terisi.
  let data = products;
  let apiError: string | null = null;

  try {
    const response = await getProducts();
    data = response.data;
  } catch {
    apiError =
      "Laravel belum aktif. Menampilkan data lokal sementara.";
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 sm:px-8">
        <h1 className="mb-6 font-display text-4xl text-[#30291f]">
          Daftar Produk
        </h1>
        <ProductManager initial={data} apiError={apiError} />
      </main>
    </>
  );
}
