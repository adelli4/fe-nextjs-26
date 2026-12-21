"use client";

import { useState } from "react";

import { Button } from "@mui/material";

export default function QtyCounter() {
  // State bersifat immutable: tambah/kurangi membuat nilai baru lewat setter.
  const [qty, setQty] = useState<number>(1);

  return (
    <div className="flex items-center gap-2">
      <Button variant="outlined" onClick={() => setQty(qty - 1)}>
        -
      </Button>

      <span>{qty}</span>

      <Button variant="outlined" onClick={() => setQty(qty + 1)}>
        +
      </Button>
    </div>
  );
}
