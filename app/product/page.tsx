import React from "react";
import ProductCard from "../components/ProductCard";

const products = [
  {
    id: 1,
    name: "Kopi Arabika",
    price: 45000,
    stock: 20,
    description: "Kopi arabika berkualitas tinggi",
  },
  { id: 2, name: "Teh Hijau", price: 25000, stock: 0 },
  {
    id: 3,
    name: "Gula Aren",
    price: 18000,
    stock: 50,
    description: "Gula aren alami tanpa bahan pengawet",
  },
];

export default function page() {
  return (
    <main className="p-8">
      <div className="grid gap-4">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            name={p.name}
            price={p.price}
            stock={p.stock}
            description={p?.description || ""}
          />
        ))}
      </div>
    </main>
  );
}
