import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import Link from "next/link";

export default function ProductPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">
        <section className="border-b border-[#30291f]/15 py-10 sm:py-14">
          <p className="mb-4 text-[10px] font-semibold tracking-[0.22em] text-[#a84f32] sm:text-xs">
            PILIHAN UNTUK ANDA
          </p>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-display text-4xl leading-tight tracking-tight text-[#30291f] sm:text-5xl">
                Isi rak, <span className="text-[#a84f32]">pilih rasa.</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#756b5e] sm:text-base">
                Temukan bahan pilihan untuk ritual kecil dan hidangan rumahan.
              </p>
            </div>
            <Link
              href="/"
              className="w-fit border-b border-[#30291f]/30 pb-1 text-xs font-semibold text-[#756b5e] transition hover:border-[#a84f32] hover:text-[#a84f32]"
            >
              ← Kembali ke beranda
            </Link>
          </div>
          <p className="mt-7 text-[10px] font-semibold tracking-[0.16em] text-[#827465]">
            {products.length} PRODUK · DIPILIH DENGAN SEKSAMA
          </p>
        </section>
        <section className="grid gap-x-5 gap-y-10 py-10 sm:grid-cols-2 sm:py-12 lg:grid-cols-3">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              category={p.category}
              price={p.price}
              stock={p.stock}
              description={p.description}
            />
          ))}
        </section>
      </main>
    </>
  );
}
