import ProductArtwork from "./ProductArtwork";

export default function ProductCard({
  name,
  price,
  stock,
  description,
  category,
}: {
  name: string;
  price: number;
  stock: number;
  description?: string;
  category?: string;
}) {
  return (
    <article className="group flex h-full flex-col border-t border-[#30291f]/20 pt-4">
      <ProductArtwork category={category} />
      <div className="flex items-center justify-between gap-3 py-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#827465]">
          {category || "Pilihan harian"}
        </p>
        {/* Label ini hanya ditampilkan ketika jumlah stok sama dengan nol. */}
        {stock === 0 && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#a84f32]">
            Habis
          </span>
        )}
      </div>
      <h2 className="font-display text-2xl leading-tight tracking-tight text-[#30291f] transition group-hover:text-[#a84f32]">
        {name}
      </h2>
      <p className="mt-2 min-h-12 text-sm leading-6 text-[#756b5e]">
        {description || "Produk pilihan untuk melengkapi kebutuhan harian Anda."}
      </p>
      <div className="mt-auto flex items-end justify-between border-t border-[#30291f]/10 pt-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#827465]">
            Harga
          </p>
          <p className="mt-1 text-base font-semibold tracking-tight text-[#30291f]">
            Rp {price.toLocaleString("id-ID")}
          </p>
        </div>
        <p className="text-xs text-[#827465]">Stok {stock}</p>
      </div>
    </article>
  );
}
