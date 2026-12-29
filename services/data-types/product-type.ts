export type Category = {
  id: number;
  nama: string;
};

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