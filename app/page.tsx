import Navbar from "./components/Navbar";
import Link from "next/link";
import ProductArtwork from "./components/ProductArtwork";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export default function Home() {
  return (
    <>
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
              Kopi untuk memulai pagi, teh untuk mengambil jeda, dan pemanis
              untuk berbagi rasa di rumah.
            </p>
            <Link
              href="/product"
              className="mt-8 inline-flex items-center gap-4 border-b border-[#a84f32] pb-2 text-sm font-semibold text-[#a84f32] transition hover:gap-6"
            >
              Jelajahi pilihan kami
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="relative grid min-h-64 grid-cols-3 items-center gap-2 sm:gap-4">
            <ProductArtwork category="Kopi" size="hero" className="mt-12" />
            <ProductArtwork category="Teh" size="hero" className="-mt-10" />
            <ProductArtwork category="Pemanis" size="hero" className="mt-6" />
            <p className="absolute bottom-1 right-0 text-[9px] font-semibold tracking-[0.2em] text-[#827465]">
              DISIAPKAN DENGAN SEDERHANA · 01—03
            </p>
          </div>
        </section>
        <section className="py-12 sm:py-16">
          <div className="mb-7 flex items-end justify-between gap-4 sm:mb-9">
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
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                name={product.name}
                category={product.category}
                price={product.price}
                stock={product.stock}
                description={product.description}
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
