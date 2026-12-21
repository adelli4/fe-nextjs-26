export type Category = {
  id: number;
  nama: string;
};

// Tipe mendukung respons Laravel (nama/harga/stok) sekaligus data
// lokal lama proyek (name/price/stock), sehingga fitur lama tidak rusak.
export type Product = {
  id: number;
  nama?: string;
  name?: string;
  harga?: number;
  price?: number;
  stok?: number;
  stock?: number;
  harga_format?: string;
  category?: Category | string | null;
  description?: string;
};

export type Paginated<T> = {
  // data berisi daftar produk pada halaman yang sedang aktif.
  data: T[];
  links?: {
    next?: string | null;
    prev?: string | null;
  };
  meta: {
    // meta dipakai untuk menampilkan dan mengontrol pagination.
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
};

export function getProductName(product: Product): string {
  // ?. tidak dipakai di sini karena ?? memilih nama yang tersedia.
  return product.nama ?? product.name ?? "-";
}

export function getProductPrice(product: Product): number {
  return product.harga ?? product.price ?? 0;
}

export function getProductStock(product: Product): number {
  return product.stok ?? product.stock ?? 0;
}

export function getProductCategory(product: Product): string {
  if (typeof product.category === "string") return product.category;
  return product.category?.nama ?? "-";
}

export const products: Product[] = [
  {
    id: 1,
    name: "Kopi Arabika",
    category: "Kopi",
    price: 45000,
    stock: 20,
    description: "Kopi arabika berkualitas tinggi",
  },
  {
    id: 2,
    name: "Teh Hijau",
    category: "Teh",
    price: 25000,
    stock: 0,
  },
  {
    id: 3,
    name: "Gula Aren",
    category: "Pemanis",
    price: 18000,
    stock: 50,
    description: "Gula aren alami tanpa bahan pengawet",
  },
  {
    id: 4,
    name: "Kopi Robusta",
    category: "Kopi",
    price: 38000,
    stock: 15,
    description: "Kopi dengan cita rasa kuat dan aroma khas.",
  },
  {
    id: 5,
    name: "Teh Melati",
    category: "Teh",
    price: 28000,
    stock: 12,
    description: "Teh hijau dengan aroma bunga melati.",
  },
  {
    id: 6,
    name: "Madu Hutan",
    category: "Pemanis",
    price: 55000,
    stock: 8,
    description: "Madu hutan dengan rasa manis alami.",
  },
  {
    id: 7,
    name: "Cokelat Bubuk",
    category: "Cokelat",
    price: 32000,
    stock: 10,
    description: "Bubuk cokelat untuk minuman dan hidangan.",
  },
  {
    id: 8,
    name: "Kayu Manis Bubuk",
    category: "Rempah",
    price: 22000,
    stock: 14,
    description: "Rempah aromatik untuk minuman dan masakan.",
  },
  {
    id: 9,
    name: "Kopi Tubruk",
    category: "Kopi",
    price: 30000,
    stock: 18,
    description: "Kopi bubuk dengan cita rasa pekat dan tradisional.",
  },
  {
    id: 10,
    name: "Teh Rosela",
    category: "Teh",
    price: 27000,
    stock: 11,
    description: "Seduhan bunga rosela dengan rasa asam yang segar.",
  },
  {
    id: 11,
    name: "Gula Kelapa",
    category: "Pemanis",
    price: 24000,
    stock: 20,
    description: "Pemanis alami dengan aroma khas kelapa.",
  },
  {
    id: 12,
    name: "Jahe Bubuk",
    category: "Rempah",
    price: 19000,
    stock: 16,
    description: "Jahe bubuk praktis untuk minuman hangat.",
  },
  {
    id: 13,
    name: "Kacang Mete Panggang",
    category: "Camilan",
    price: 42000,
    stock: 9,
    description: "Kacang mete panggang untuk teman bersantai.",
  },
];