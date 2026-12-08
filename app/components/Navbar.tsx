import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-[#33291d]/10 bg-[#f5f1e8]">
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8"
      >
        {/* Judul aplikasi juga mengarahkan pengguna kembali ke beranda. */}
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full border border-[#30291f] font-display text-lg text-[#30291f] transition group-hover:bg-[#30291f] group-hover:text-[#f5f1e8]">
            t.
          </span>
          <span>
            <span className="block font-display text-xl leading-none tracking-tight text-[#30291f] sm:text-2xl">
              Toko Sederhana
            </span>
            <span className="mt-1 hidden text-[9px] font-semibold tracking-[0.2em] text-[#817565] sm:block">
              BAHAN PILIHAN, RASA RUMAH
            </span>
          </span>
        </Link>
        {/* Tautan utama untuk membuka beranda dan katalog produk. */}
        <div className="flex items-center gap-5 text-xs font-semibold tracking-wide sm:gap-8 sm:text-sm">
          <Link
            href="/"
            className="text-[#756b5e] transition hover:text-[#30291f]"
          >
            Beranda
          </Link>
          <Link
            href="/product"
            className="text-[#756b5e] transition hover:text-[#30291f]"
          >
            Produk
          </Link>
          {/* halaman checkout */}
          <Link
            href="/check-out"
            className="border-b border-[#a84f32] pb-1 text-[#a84f32] transition hover:text-[#74341f]"
          >
            Checkout
          </Link>
        </div>
      </nav>
    </header>
  );
}
