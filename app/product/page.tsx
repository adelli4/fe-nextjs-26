import Navbar from "../components/Navbar";
import ProductCategorySection from "../components/ProductCategorySection";
import { products } from "../data/products";
import Link from "next/link";

const categories = [...new Set(products.map((product) => product.category))];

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
            <div className="flex flex-wrap gap-5">
              <Link
                href="/"
                className="w-fit border-b border-[#30291f]/30 pb-1 text-xs font-semibold text-[#756b5e] transition hover:border-[#a84f32] hover:text-[#a84f32]"
              >
                ← Kembali ke beranda
              </Link>
              <Link
                href="/check-out"
                className="w-fit border-b border-[#a84f32] pb-1 text-xs font-semibold text-[#a84f32] transition hover:text-[#74341f]"
              >
                Lanjut ke checkout →
              </Link>
            </div>
          </div>
          <p className="mt-7 text-[10px] font-semibold tracking-[0.16em] text-[#827465]">
            {products.length} PRODUK · DIPILIH DENGAN SEKSAMA
          </p>
        </section>
        <section className="mt-8 pb-10 sm:pb-14">
          {categories.map((category, index) => (
            <ProductCategorySection
              key={category}
              category={category}
              number={index + 1}
              products={products.filter(
                (product) => product.category === category,
              )}
            />
          ))}
        </section>
      </main>
    </>
  );
}
