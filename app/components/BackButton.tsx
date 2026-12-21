"use client";

import { useRouter } from "next/navigation";

interface BackButtonProps {
  className?: string;
}

export default function BackButton({
  className = "inline-flex items-center gap-2 text-sm font-semibold text-[#a84f32] transition hover:gap-3",
}: BackButtonProps = {}) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className={'border rounder px-3 py-1 ' + className}
    >
      ← Kembali
    </button>
  );
}