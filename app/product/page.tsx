import { redirect } from "next/navigation";

export default function ProductPage() {
  // Menggunakan satu halaman API pada route /produk sesuai materi.
  redirect("/produk");
}
