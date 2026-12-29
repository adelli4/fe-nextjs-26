"use client";

import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import {
  getProductCategory,
  getProductName,
  getProductPrice,
  getProductStock,
  type Product,
} from "../data/products";

interface ProductTableProps {
  items: Product[];
  onDelete: (id: number) => void;
}

export default function ProductTable({ items, onDelete }: ProductTableProps) {
  // Komponen tabel hanya menampilkan data dan meneruskan aksi hapus ke induk.
  return (
    <Table size="small" aria-label="Tabel produk">
      <TableHead>
        <TableRow>
          <TableCell>Nama</TableCell>
          <TableCell>Kategori</TableCell>
          <TableCell align="right">Harga</TableCell>
          <TableCell align="right">Stok</TableCell>
          <TableCell align="right">Aksi</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {items.map((product) => (
          <TableRow key={product.id}>
            <TableCell>{getProductName(product)}</TableCell>
            <TableCell>{getProductCategory(product)}</TableCell>
            <TableCell align="right">
              {product.harga_format ??
                `Rp ${getProductPrice(product).toLocaleString("id-ID")}`}
            </TableCell>
            <TableCell align="right">{getProductStock(product)}</TableCell>
            <TableCell align="right">
              <Button
                color="error"
                size="small"
                onClick={() => onDelete(product.id)}
              >
                Hapus
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
