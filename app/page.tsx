import Navbar from "./components/NavBar";
import Link from "next/link";
import Image from "next/image";
import ProductCategorySection from "./components/ProductCategorySection";
import {
  getProductCategory,
  type Paginated,
  type Product,
} from "./data/products";
import { categoryPhotos } from "./data/categoryPhotos";

// Mengambil data produk dari API Laravel. Fungsi ini dijalankan di peladen (server).
async function getProducts(): Promise<Paginated<Product>> {
  const res = await fetch(`${process.env.API_URL}/products`, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error("Gagal memuat produk");
  return res.json();
}

export default async function Home() {
  const { data: products } = await getProducts();

  const categories = [
    ...new Set(products.map((product) => getProductCategory(product))),
  ];
  const categoryShowcase = categories.map((category, index) => ({
    category,
    number: index + 1,
    photo: categoryPhotos[category],
  }));

  return (
    <>
      {/* Bilah navigasi dipasang di halaman utama dengan mengimpor komponen Navbar. */}
      <Navbar />
      <main className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <section className="grid gap-8 border-b border-[#30291f]/15 py-10 sm:py-14 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16 lg:py-20">
          <div className="max-w-xl">
            <p className="mb-6 flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] text-[#a84f32] sm:text-xs">
              <span className="h-px w-8 bg-[#a84f32]" aria-hidden="true" />
              TOKO BAHAN PILIHAN
            </p>
            <h1 className="font-display text-5xl leading-[1.02] tracking-tight text-[#30291f] sm:text-6xl lg:text-7xl">
              Yang baik, <span className="text-[#a84f32]">tak perlu</span> rumit.
            </h1>
            <p className="mt-6 max-w-md text-sm leading-7 text-[#756b5e] sm:text-base">
              Kopi, teh, pemanis, cokelat, rempah, dan camilan pilihan untuk
              melengkapi hari di rumah.
            </p>
            <Link
              href="/product"
              className="mt-8 inline-flex items-center gap-4 border-b border-[#a84f32] pb-2 text-sm font-semibold text-[#a84f32] transition hover:gap-6"
            >
              Jelajahi pilihan kami
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div>
            <div className="mb-3 flex items-end justify-between">
              <p className="text-[9px] font-semibold tracking-[0.2em] text-[#756b5e]">
                LIHAT DARI DEKAT
              </p>
              <p className="text-[9px] font-semibold tracking-[0.16em] text-[#a84f32]">
                {categoryShowcase.length} KATEGORI
              </p>
            </div>
            <div className="grid auto-rows-[4.75rem] grid-cols-3 gap-2 sm:auto-rows-[5.5rem] sm:gap-3">
              {categoryShowcase.map(({ category, number, photo }) => (
                <figure
                  key={category}
                  className={`group relative isolate overflow-hidden rounded-xl bg-[#dce2d2] ${
                    number === 1
                      ? "col-span-2 row-span-2"
                      : number === categoryShowcase.length
                        ? "col-span-2"
                        : ""
                  }`}
                >
                  {photo && (
                    <Image
                      src={`/images/categories/${photo.file}`}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/5"
                  />
                  <figcaption className="absolute inset-x-3 bottom-2.5 text-white sm:inset-x-4 sm:bottom-3">
                    <span className="mb-0.5 block text-[8px] font-medium tracking-[0.14em] text-white/80">
                      {String(number).padStart(2, "0")} /{" "}
                      {String(categoryShowcase.length).padStart(2, "0")}
                    </span>
                    <span className="block font-display text-lg leading-tight sm:text-2xl">
                      {category}
                    </span>
                    {photo && (
                      <a
                        href={photo.source}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-0.5 inline-block max-w-full truncate text-[8px] text-white/80 underline decoration-white/40 underline-offset-2"
                      >
                        Foto oleh {photo.credit} · Unsplash
                      </a>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <section className="py-10 sm:py-14">
          <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
            <div>
              <p className="mb-2 text-[10px] font-semibold tracking-[0.2em] text-[#a84f32] sm:text-xs">
                DARI RAK KAMI
              </p>
              <h2 className="font-display text-3xl text-[#30291f] sm:text-4xl">
                Teman untuk hari ini
              </h2>
            </div>
            <Link
              href="/product"
              className="shrink-0 border-b border-[#30291f]/30 pb-1 text-xs font-semibold text-[#756b5e] transition hover:border-[#a84f32] hover:text-[#a84f32] sm:text-sm"
            >
              Semua produk <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="mt-8">
            {categories.map((category, index) => (
              <ProductCategorySection
                key={category}
                category={category}
                number={index + 1}
                products={products.filter(
                  (product) => getProductCategory(product) === category,
                )}
              />
            ))}
          </div>
        </section>
        <footer className="border-t border-[#30291f]/15 py-6 text-xs text-[#827465]">
          <div className="flex flex-col justify-between gap-2 sm:flex-row">
            <span className="font-display text-base text-[#30291f]">
              Toko Sederhana
            </span>
            <span>Hal-hal kecil, rasa yang tinggal lebih lama.</span>
          </div>
        </footer>
      </main>
    </>
  );
}