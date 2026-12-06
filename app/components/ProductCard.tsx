export default function ProductCard({
  name,
  price,
  stock,
  description,
  category,
  number,
}: {
  name: string;
  price: number;
  stock: number;
  description?: string;
  category?: string;
  number?: number;
}) {
  return (
    <article className="group grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-3 border-t border-[#30291f]/12 py-4 sm:grid-cols-[2.5rem_minmax(0,1fr)_auto] sm:gap-5 sm:py-5">
      <span className="font-display text-sm text-[#a84f32]">
        {number !== undefined ? String(number).padStart(2, "0") : ""}
      </span>
      <div className="min-w-0">
        <div className="mb-1 flex flex-wrap items-center gap-x-3 gap-y-1">
          {/* Kategori ditampilkan sebagai label kecil pada kartu produk. */}
          {category && (
            <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#827465]">
              {category}
            </span>
          )}
          {/* Label ini hanya ditampilkan ketika jumlah stok sama dengan nol. */}
          {stock === 0 && (
            <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#a84f32]">
              Habis
            </span>
          )}
        </div>
        <h3 className="font-display text-xl leading-tight text-[#30291f] transition group-hover:text-[#a84f32] sm:text-2xl">
          {name}
        </h3>
        {description && (
          <p className="mt-1 text-xs leading-5 text-[#756b5e]">{description}</p>
        )}
      </div>
      <div className="text-right">
        <p className="whitespace-nowrap text-sm font-semibold text-[#30291f]">
          Rp {price.toLocaleString("id-ID")}
        </p>
        <p className="mt-1 text-[10px] text-[#827465]">Stok {stock}</p>
      </div>
    </article>
  );
}
