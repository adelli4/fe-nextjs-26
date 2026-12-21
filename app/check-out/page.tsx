 "use client";

import Link from "next/link";
import { useState } from "react";
import Navbar from "../components/NavBar";
import BackButton from "../components/BackButton";
import {
  getProductCategory,
  getProductName,
  getProductPrice,
  getProductStock,
  products,
} from "../data/products";

const formatRupiah = (value: number) =>
  `Rp ${value.toLocaleString("id-ID")}`;

export default function CheckoutPage() {
  const checkoutProducts = [
    products.find((product) => product.id === 1),
    products.find((product) => product.id === 3),
  ].filter((product) => product !== undefined);

  const [quantities, setQuantities] = useState<Record<number, number>>({
    1: 1,
    3: 1,
  });
  const [payment, setPayment] = useState("Transfer bank");
  const [digitalPayment, setDigitalPayment] = useState("QRIS");
  const [isConfirmed, setIsConfirmed] = useState(false);

  const updateQuantity = (productId: number, amount: number) => {
    const product = checkoutProducts.find((item) => item.id === productId);
    if (!product) return;

    setQuantities((current) => {
      const nextQuantity = (current[productId] ?? 1) + amount;
      return {
        ...current,
        [productId]: Math.max(
          1,
          Math.min(getProductStock(product), nextQuantity),
        ),
      };
    });
  };

  const removeProduct = (productId: number) => {
    setQuantities((current) => {
      const next = { ...current };
      delete next[productId];
      return next;
    });
  };

  const activeProducts = checkoutProducts.filter(
    (product) => quantities[product.id] !== undefined,
  );
  const subtotal = activeProducts.reduce(
    (total, product) =>
      total +
      getProductPrice(product) * (quantities[product.id] ?? 1),
    0,
  );
  const shippingCost = subtotal > 0 ? 12000 : 0;

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 pb-12 sm:px-8 sm:pb-16">
        <header className="flex flex-col justify-between gap-5 border-b border-[#30291f]/15 py-10 sm:flex-row sm:items-end sm:py-14">
          <div>
            <p className="mb-4 text-[10px] font-semibold tracking-[0.22em] text-[#a84f32] sm:text-xs">
              LANGKAH TERAKHIR
            </p>
            <div className="mb-5 flex items-center gap-3 text-[9px] font-semibold tracking-[0.16em] text-[#827465]">
              <span className="text-[#a84f32]">01 PESANAN</span>
              <span className="h-px w-5 bg-[#30291f]/20" aria-hidden="true" />
              <span>02 PENGIRIMAN</span>
              <span className="h-px w-5 bg-[#30291f]/20" aria-hidden="true" />
              <span>03 BAYAR</span>
            </div>
            <h1 className="font-display text-4xl leading-tight text-[#30291f] sm:text-5xl">
              Selesaikan <span className="text-[#a84f32]">pesanan.</span>
            </h1>
          </div>
          <BackButton className="w-fit border-b border-[#30291f]/30 pb-1 text-xs font-semibold text-[#756b5e] transition hover:gap-3 hover:border-[#a84f32] hover:text-[#a84f32]" />
        </header>

        {isConfirmed ? (
          <section className="mx-auto max-w-xl py-16 text-center sm:py-24">
            <div className="mx-auto flex size-16 items-center justify-center rounded-full border border-[#a84f32]/30 text-2xl text-[#a84f32]">
              ✓
            </div>
            <p className="mt-6 text-[10px] font-semibold tracking-[0.2em] text-[#a84f32]">
              PESANAN TERCATAT
            </p>
            <h2 className="mt-3 font-display text-4xl text-[#30291f]">
              Terima kasih sudah berbelanja.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#756b5e]">
              Pesanan Anda telah dikonfirmasi. Detail pembayaran akan kami
              gunakan dengan metode{" "}
              {payment === "E-wallet" ? digitalPayment : payment}.
            </p>
            <Link
              href="/product"
              className="mt-8 inline-flex border-b border-[#a84f32] pb-2 text-sm font-semibold text-[#a84f32]"
            >
              Lanjut berbelanja
            </Link>
          </section>
        ) : (
          <form
            className="grid gap-10 py-8 sm:py-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14"
            onSubmit={(event) => {
              event.preventDefault();
              if (activeProducts.length > 0) setIsConfirmed(true);
            }}
          >
            <div className="min-w-0">
              <section>
                <div className="mb-4 flex items-baseline justify-between">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-lg text-[#a84f32]">01</span>
                    <h2 className="font-display text-2xl text-[#30291f]">
                      Produk pesanan
                    </h2>
                  </div>
                  <span className="text-[10px] font-semibold tracking-[0.14em] text-[#827465]">
                    {activeProducts.length} ITEM
                  </span>
                </div>

                {activeProducts.length > 0 ? (
                  activeProducts.map((product) => (
                    <article
                      key={product.id}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-[#30291f]/12 py-5"
                    >
                      <div className="grid grid-cols-[2rem_minmax(0,1fr)] items-start">
                        <span className="pt-1 font-display text-sm text-[#a84f32]">
                          {String(product.id).padStart(2, "0")}
                        </span>
                        <div>
                        <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#827465]">
                          {getProductCategory(product)}
                        </p>
                        <h3 className="mt-1 font-display text-xl text-[#30291f]">
                          {getProductName(product)}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-[#a84f32]">
                          {formatRupiah(getProductPrice(product))}
                        </p>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <div className="flex items-center overflow-hidden rounded-full border border-[#30291f]/20">
                          <button
                            type="button"
                            aria-label={`Kurangi ${getProductName(product)}`}
                            className="size-8 text-sm transition hover:bg-[#30291f] hover:text-white"
                            onClick={() => updateQuantity(product.id, -1)}
                          >
                            −
                          </button>
                          <span className="w-9 text-center text-xs font-semibold">
                            {quantities[product.id]}
                          </span>
                          <button
                            type="button"
                            aria-label={`Tambah ${getProductName(product)}`}
                            className="size-8 text-sm transition hover:bg-[#30291f] hover:text-white"
                            onClick={() => updateQuantity(product.id, 1)}
                          >
                            +
                          </button>
                        </div>
                        <button
                          type="button"
                          className="text-[10px] font-semibold text-[#827465] underline decoration-[#827465]/40 underline-offset-4 transition hover:text-[#a84f32]"
                          onClick={() => removeProduct(product.id)}
                        >
                          Hapus
                        </button>
                      </div>
                    </article>
                  ))
                ) : (
                  <div className="border-y border-[#30291f]/12 py-10 text-sm text-[#756b5e]">
                    Keranjang sudah kosong.{" "}
                    <Link href="/product" className="text-[#a84f32] underline">
                      Pilih produk
                    </Link>
                  </div>
                )}
              </section>

              <section className="mt-8 border-t border-[#30291f]/15 pt-7">
                <div className="mb-5 flex items-baseline gap-3">
                  <span className="font-display text-lg text-[#a84f32]">02</span>
                  <h2 className="font-display text-2xl text-[#30291f]">
                    Informasi pengiriman
                  </h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-xs font-semibold text-[#756b5e]">
                    Nama penerima
                    <input
                      required
                      name="name"
                      placeholder="Nama lengkap"
                      className="h-11 rounded-lg border border-[#30291f]/15 bg-white/50 px-4 text-sm font-normal outline-none transition focus:border-[#a84f32]"
                    />
                  </label>
                  <label className="grid gap-2 text-xs font-semibold text-[#756b5e]">
                    Nomor telepon
                    <input
                      required
                      name="phone"
                      type="tel"
                      placeholder="08xxxxxxxxxx"
                      className="h-11 rounded-lg border border-[#30291f]/15 bg-white/50 px-4 text-sm font-normal outline-none transition focus:border-[#a84f32]"
                    />
                  </label>
                  <label className="grid gap-2 text-xs font-semibold text-[#756b5e] sm:col-span-2">
                    Alamat lengkap
                    <textarea
                      required
                      name="address"
                      rows={3}
                      placeholder="Nama jalan, nomor rumah, kelurahan, kota"
                      className="resize-none rounded-lg border border-[#30291f]/15 bg-white/50 px-4 py-3 text-sm font-normal outline-none transition focus:border-[#a84f32]"
                    />
                  </label>
                </div>
              </section>

              <fieldset className="mt-8 border-t border-[#30291f]/15 pt-7">
                <legend className="mb-5 flex items-baseline gap-3">
                  <span className="font-display text-lg text-[#a84f32]">03</span>
                  <span className="font-display text-2xl text-[#30291f]">
                    Metode pembayaran
                  </span>
                </legend>
                <div className="grid gap-3 sm:grid-cols-3">
                  {["Transfer bank", "COD", "E-wallet"].map((method) => (
                    <label
                      key={method}
                      className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-xs font-semibold transition ${
                        payment === method
                          ? "border-[#a84f32] bg-[#a84f32]/5 text-[#a84f32]"
                          : "border-[#30291f]/15 text-[#756b5e]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method}
                        checked={payment === method}
                        onChange={(event) => setPayment(event.target.value)}
                        className="accent-[#a84f32]"
                      />
                      {method}
                    </label>
                  ))}
                </div>
                {payment === "E-wallet" && (
                  <div className="mt-4 rounded-xl border border-[#30291f]/12 bg-white/35 p-4 sm:p-5">
                    <p className="text-[9px] font-semibold tracking-[0.16em] text-[#827465]">
                      PILIH PEMBAYARAN DIGITAL
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">
                      {["QRIS", "GoPay", "OVO", "DANA", "ShopeePay"].map(
                        (method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setDigitalPayment(method)}
                            className={`h-11 rounded-lg border px-2 text-xs font-semibold transition ${
                              digitalPayment === method
                                ? "border-[#a84f32] bg-[#a84f32]/5 text-[#a84f32]"
                                : "border-[#30291f]/15 text-[#756b5e] hover:border-[#a84f32]/50"
                            }`}
                          >
                            {method}
                          </button>
                        ),
                      )}
                    </div>

                    {digitalPayment === "QRIS" ? (
                      <div className="mt-5 grid gap-5 border-t border-[#30291f]/12 pt-5 sm:grid-cols-[8rem_1fr] sm:items-center">
                        <div
                          aria-label="Kode QRIS demo"
                          className="grid size-32 grid-cols-8 grid-rows-8 gap-[2px] rounded-lg border-8 border-white bg-[#30291f] p-1 shadow-sm"
                        >
                          {Array.from({ length: 64 }).map((_, index) => (
                            <span
                              key={index}
                              className={
                                (index * 7 + index * index) % 5 === 0
                                  ? "bg-white"
                                  : "bg-[#30291f]"
                              }
                            />
                          ))}
                        </div>
                        <div>
                          <p className="font-semibold text-[#30291f]">
                            Bayar dengan QRIS
                          </p>
                          <p className="mt-2 text-xs leading-5 text-[#756b5e]">
                            Pindai kode QR menggunakan aplikasi e-wallet atau
                            mobile banking yang mendukung QRIS.
                          </p>
                          <p className="mt-3 text-sm font-semibold text-[#a84f32]">
                            {formatRupiah(subtotal + shippingCost)}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="mt-5 border-t border-[#30291f]/12 pt-5">
                        <p className="font-semibold text-[#30291f]">
                          Pembayaran melalui {digitalPayment}
                        </p>
                        <p className="mt-2 text-xs leading-5 text-[#756b5e]">
                          Setelah konfirmasi, buka aplikasi {digitalPayment} dan
                          lanjutkan pembayaran sesuai instruksi.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </fieldset>
            </div>

            <aside className="h-fit rounded-xl border border-[#30291f]/12 border-t-4 border-t-[#a84f32] bg-white/45 p-5 shadow-[0_12px_30px_rgba(48,41,31,0.06)] sm:p-6 lg:sticky lg:top-6">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#a84f32]">
                RINGKASAN
              </p>
              <h2 className="mt-2 font-display text-2xl text-[#30291f]">
                Total pesanan
              </h2>
              <dl className="mt-6 grid gap-3 border-y border-[#30291f]/12 py-5 text-sm">
                <div className="flex justify-between gap-4 text-[#756b5e]">
                  <dt>Subtotal</dt>
                  <dd className="font-semibold text-[#30291f]">
                    {formatRupiah(subtotal)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 text-[#756b5e]">
                  <dt>Pengiriman</dt>
                  <dd className="font-semibold text-[#30291f]">
                    {formatRupiah(shippingCost)}
                  </dd>
                </div>
              </dl>
              <div className="flex items-end justify-between gap-4 py-5">
                <span className="text-sm font-semibold text-[#756b5e]">
                  Total
                </span>
                <strong className="font-display text-2xl text-[#30291f]">
                  {formatRupiah(subtotal + shippingCost)}
                </strong>
              </div>
              <button
                type="submit"
                disabled={activeProducts.length === 0}
                className="flex h-12 w-full items-center justify-center rounded-full bg-[#30291f] text-sm font-semibold text-white transition hover:bg-[#a84f32] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Konfirmasi pesanan
              </button>
            </aside>
          </form>
        )}
      </main>
    </>
  );
}


