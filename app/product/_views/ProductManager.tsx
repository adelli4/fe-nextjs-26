"use client";

import { useState, type ChangeEvent } from "react";
import ProductForm from "@/app/components/ProductForm";
import ProductTable from "@/app/components/ProductTable";
import { TextField } from "@mui/material";
import type { Product } from "@/services/data-types/product-type";
import { getProductName, getProductPrice, getProductStock } from "@/app/data/products";

export default function ProductManager({ initial }: { initial: Product[] }) {
  const [items, setItems] = useState<Product[]>(initial);
  const [keyword, setKeyword] = useState("");

  const tambah = (p: Omit<Product, "id">) =>
    setItems([...items, { id: Date.now(), ...p }]);

  const hapus = (id: number) => setItems(items.filter((p) => p.id !== id));

  const searchedItems = items.filter((product) =>
    getProductName(product).toLowerCase().includes(keyword.toLowerCase()),
  );

  const stockValue = items.reduce(
    (total, product) => total + getProductPrice(product) * getProductStock(product),
    0,
  );

  return (
    <div className="flex flex-col gap-6">
      <ProductForm onAdd={tambah} />

      <TextField
        label="Cari produk"
        value={keyword}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setKeyword(e.target.value)}
      />

      <ProductTable items={searchedItems} onDelete={hapus} />

      <p className="text-right text-sm font-semibold">
        Total nilai persediaan: Rp {stockValue.toLocaleString("id-ID")}
      </p>
    </div>
  );
}
