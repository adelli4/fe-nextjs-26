"use client";

import { Alert, Button } from "@mui/material";

export default function ErrorProduk({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  // error.tsx wajib memakai "use client" karena tombol reset memicu aksi.
  return (
    <Alert
      severity="error"
      action={
        <Button color="inherit" size="small" onClick={reset}>
          Coba lagi
        </Button>
      }
    >
      Gagal memuat data produk.
    </Alert>
  );
}
