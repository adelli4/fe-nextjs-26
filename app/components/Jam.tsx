"use client";

import { useEffect, useState } from "react";

export default function Jam() {
  const [waktu, setWaktu] = useState("");

  useEffect(() => {
    // [] berarti efek dijalankan sekali setelah komponen pertama tampil.
    // Interval dijalankan sekali, lalu dibersihkan saat komponen berpindah.
    const id = setInterval(() => {
      setWaktu(new Date().toLocaleTimeString("id-ID"));
    }, 1000);

    return () => clearInterval(id);
  }, []);

  return <span aria-label={`Waktu sekarang ${waktu}`}>{waktu}</span>;
}
