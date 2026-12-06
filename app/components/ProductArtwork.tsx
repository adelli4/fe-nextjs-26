type ProductArtworkProps = {
  category?: string;
  className?: string;
  size?: "card" | "hero";
};

export default function ProductArtwork({
  category,
  className = "",
  size = "card",
}: ProductArtworkProps) {
  const isCoffee = category === "Kopi";
  const isTea = category === "Teh";
  const surface = isCoffee
    ? "bg-[#e5d2bb]"
    : isTea
      ? "bg-[#dce2d2]"
      : "bg-[#eedeb5]";
  const packageColor = isCoffee
    ? "bg-[#593a2c] text-[#f4e5cf]"
    : isTea
      ? "bg-[#52644b] text-[#f1f0df]"
      : "bg-[#b66b3f] text-[#fff0d6]";
  const packageSize =
    size === "hero"
      ? "h-40 w-24 px-3 py-3 sm:h-52 sm:w-36 sm:px-4 sm:py-4"
      : "h-32 w-24 px-3 py-3";

  return (
    <div
      aria-hidden="true"
      className={`relative isolate flex ${
        size === "hero" ? "h-56 sm:h-72" : "h-44"
      } items-center justify-center overflow-hidden rounded-[1.4rem] ${surface} ${className}`}
    >
      <div className="absolute -right-6 -top-8 size-28 rounded-full border-[16px] border-white/25" />
      <div className="absolute -bottom-12 -left-7 size-32 rounded-full bg-white/20 blur-xl" />
      <div
        className={`relative flex flex-col items-center rounded-md text-center shadow-[0_18px_28px_rgba(48,41,31,0.2)] ${packageSize} ${packageColor}`}
      >
        <span className="text-[7px] font-semibold tracking-[0.2em] opacity-70">
          TOKO SEDERHANA
        </span>
        <span className="my-auto font-display text-3xl leading-none">
          {isCoffee ? "01" : isTea ? "02" : "03"}
        </span>
        <span className="text-[9px] font-semibold uppercase tracking-[0.18em]">
          {category || "Pilihan"}
        </span>
        <span className="mt-2 text-[6px] tracking-[0.12em] opacity-70">
          DARI DAPUR KAMI
        </span>
      </div>
    </div>
  );
}
