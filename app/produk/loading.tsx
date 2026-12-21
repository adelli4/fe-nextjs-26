import { CircularProgress } from "@mui/material";

export default function Loading() {
  // Loading UI Next.js tampil otomatis selama Server Component mengambil data.
  return (
    <div className="flex justify-center p-12">
      <CircularProgress />
    </div>
  );
}
