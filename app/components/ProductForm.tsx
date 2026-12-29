"use client";

import { useState, type ChangeEvent, type FocusEvent, type SubmitEvent } from "react";
import { Button, TextField } from "@mui/material";
import type { Product } from "@/services/data-types/product-type";

interface ProductFormProps {
  onAdd: (product: Omit<Product, "id">) => void;
}

type FormField = "nama" | "harga" | "stok";

const EMPTY_FORM = { nama: "", harga: "", stok: "" };
const EMPTY_TOUCHED = { nama: false, harga: false, stok: false };

// Fungsi validasi murni (string masuk, pesan keluar) supaya gampang diuji.
function getNameError(value: string): string | null {
  return value.trim() === "" ? "Nama produk wajib diisi." : null;
}

function getPriceError(value: string): string | null {
  // Number("") menghasilkan 0, jadi input kosong ikut kena aturan harga < 1.
  return value.trim() === "" || Number(value) < 1
    ? "Harga wajib diisi, minimal 1."
    : null;
}

function getStockError(value: string): string | null {
  if (value.trim() === "") return "Stok wajib diisi.";
  return Number(value) < 0 ? "Stok tidak boleh negatif." : null;
}

export default function ProductForm({ onAdd }: ProductFormProps) {
  const [form, setForm] = useState(EMPTY_FORM);
  // touched = field yang sudah ditinggalkan user, submitted = tombol Tambah pernah ditekan.
  const [touched, setTouched] = useState(EMPTY_TOUCHED);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((currentForm) => ({
      ...currentForm,
      [e.target.name]: e.target.value,
    }));
  };

  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as FormField;
    setTouched((current) => ({ ...current, [field]: true }));
  };

  const errors: Record<FormField, string | null> = {
    nama: getNameError(form.nama),
    harga: getPriceError(form.harga),
    stok: getStockError(form.stok),
  };

  // Pesan error baru ditampilkan setelah field disentuh atau form disubmit.
  const visibleError = (field: FormField): string | null =>
    submitted || touched[field] ? errors[field] : null;

  const hasError = Object.values(errors).some((message) => message !== null);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    if (hasError) return;

    onAdd({
      nama: form.nama.trim(),
      category: "Lainnya",
      harga: Number(form.harga),
      stok: Number(form.stok),
    });
    setForm(EMPTY_FORM);
    setTouched(EMPTY_TOUCHED);
    setSubmitted(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_12rem_10rem_auto]"
    >
      <TextField
        label="Nama"
        name="nama"
        value={form.nama}
        onChange={handleChange}
        onBlur={handleBlur}
        error={visibleError("nama") !== null}
        helperText={visibleError("nama") ?? " "}
      />
      <TextField
        label="Harga"
        name="harga"
        type="number"
        value={form.harga}
        onChange={handleChange}
        onBlur={handleBlur}
        error={visibleError("harga") !== null}
        helperText={visibleError("harga") ?? " "}
        slotProps={{ htmlInput: { min: 1 } }}
      />
      <TextField
        label="Stok"
        name="stok"
        type="number"
        value={form.stok}
        onChange={handleChange}
        onBlur={handleBlur}
        error={visibleError("stok") !== null}
        helperText={visibleError("stok") ?? " "}
        slotProps={{ htmlInput: { min: 0 } }}
      />
      <Button
        type="submit"
        variant="contained"
        sx={{ alignSelf: "start", height: 56 }}
      >
        Tambah
      </Button>
    </form>
  );
}
