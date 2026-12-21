import ProductCard from "./ProductCard";
import {
  getProductCategory,
  getProductName,
  getProductPrice,
  getProductStock,
  type Product,
} from "../data/products";

type ProductCategorySectionProps = {
  category: string;
  number: number;
  products: Product[];
};

export default function ProductCategorySection({
  category,
  number,
  products,
}: ProductCategorySectionProps) {
  return (
    <section
      id={`kategori-${category.toLowerCase()}`}
      className="grid scroll-mt-6 gap-5 border-t border-[#30291f]/15 py-7 sm:gap-8 sm:py-9 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12"
    >
      <header className="flex items-start justify-between gap-4 lg:flex-col lg:justify-start">
        <div className="flex items-baseline gap-3 sm:gap-4">
          <span className="font-display text-xl text-[#a84f32]">
            {String(number).padStart(2, "0")}
          </span>
          <div>
            <p className="text-[9px] font-semibold tracking-[0.18em] text-[#827465]">
              KATEGORI
            </p>
            <h2 className="mt-1 font-display text-3xl leading-tight text-[#30291f] sm:text-4xl">
              {category}
            </h2>
          </div>
        </div>
        <p className="pt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#827465] lg:pl-10">
          {products.length} produk
        </p>
      </header>
      <div className="min-w-0">
        <p className="mb-2 text-[9px] font-semibold tracking-[0.18em] text-[#a84f32]">
          PILIHAN DI KATEGORI INI
        </p>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={getProductName(product)}
            category={getProductCategory(product)}
            number={product.id}
            price={getProductPrice(product)}
            stock={getProductStock(product)}
            description={product.description}
          />
        ))}
      </div>
    </section>
  );
}
