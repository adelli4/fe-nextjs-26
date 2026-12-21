"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button, TextField } from "@mui/material";
import type { Product } from "../data/products";

type Props = {
  onAdd: (product: Omit<Product, "id">) => void;
};

export default function ProductForm({ onAdd }: Props) {
  const [form, setForm] = useState({
    nama: "",
    harga: "",
    stok: "",
  });

  // State objek mengontrol semua input form secara terkendali.
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    // preventDefault mencegah submit form me-refresh halaman.
    event.preventDefault();

    const harga = Number(form.harga);
    const stok = Number(form.stok);

    // Controlled form menghasilkan string, sehingga harga dan stok dikonversi.
    // Validasi dilakukan sebelum data baru ditambahkan ke state induk.
    if (!form.nama.trim() || harga < 1 || stok < 0) return;

    onAdd({
      nama: form.nama.trim(),
      category: "Lainnya",
      harga,
      stok,
    });
    setForm({ nama: "", harga: "", stok: "" });
  };

  const nameError = form.nama.length > 0 && !form.nama.trim();
  const priceError = form.harga !== "" && Number(form.harga) < 1;
  const stockError = form.stok !== "" && Number(form.stok) < 0;

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem_10rem_auto]"
    >
      <TextField
        label="Nama"
        name="nama"
        value={form.nama}
        onChange={handleChange}
        error={nameError}
        helperText={nameError ? "Nama produk tidak boleh kosong." : " "}
      />
      <TextField
        label="Harga"
        name="harga"
        type="number"
        value={form.harga}
        onChange={handleChange}
        error={priceError}
        helperText={priceError ? "Harga minimal 1." : " "}
        slotProps={{ htmlInput: { min: 1 } }}
      />
      <TextField
        label="Stok"
        name="stok"
        type="number"
        value={form.stok}
        onChange={handleChange}
        error={stockError}
        helperText={stockError ? "Stok tidak boleh negatif." : " "}
        slotProps={{ htmlInput: { min: 0 } }}
      />
      <Button type="submit" variant="contained" sx={{ alignSelf: "start", height: 56 }}>
        Tambah
      </Button>
    </form>
  );
}
