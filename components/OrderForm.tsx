"use client";

import { FormEvent, useMemo, useState } from "react";
import { PRODUCTS } from "./Products";
import ScrollReveal from "./ScrollReveal";

type Status = "idle" | "loading" | "success" | "error";

export default function OrderForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [selectedProduct, setSelectedProduct] = useState(PRODUCTS[0].name);
  const [quantityValue, setQuantityValue] = useState("1");

  const estimatedTotal = useMemo(() => {
    const product = PRODUCTS.find((p) => p.name === selectedProduct);
    const qty = Number(quantityValue);
    if (!product || Number.isNaN(qty) || qty <= 0) return null;
    return product.priceValue * qty;
  }, [selectedProduct, quantityValue]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real visitors never fill this hidden field.
    if (String(data.get("company") || "").trim().length > 0) {
      setStatus("success");
      return;
    }

    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const product = String(data.get("product") || "");
    const quantity = String(data.get("quantity") || "");

    const nextErrors: Record<string, string> = {};
    if (!name) nextErrors.name = "Vui lòng nhập họ và tên.";
    const phoneDigits = phone.replace(/[\s.()-]/g, "");
    if (!/^0\d{9}$/.test(phoneDigits)) {
      nextErrors.phone = "Số điện thoại không hợp lệ (VD: 0378259987).";
    }
    if (!product) nextErrors.product = "Vui lòng chọn sản phẩm.";
    const qtyNumber = Number(quantity);
    if (!quantity || Number.isNaN(qtyNumber) || qtyNumber <= 0 || qtyNumber > 500) {
      nextErrors.quantity = "Số lượng phải từ 0.5 đến 500 kg.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          address: String(data.get("address") || "").trim(),
          product,
          quantity,
          note: String(data.get("note") || "").trim(),
          company: "",
        }),
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Gửi thất bại");
      }

      setStatus("success");
      form.reset();
      setSelectedProduct(PRODUCTS[0].name);
      setQuantityValue("1");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Đã có lỗi xảy ra.");
    }
  }

  return (
    <section id="dat-hang" className="bg-forest-900 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:items-start md:gap-14 md:px-8">
        <ScrollReveal className="md:col-span-5">
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-gold-300">
            Đặt hàng trực tiếp
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-ivory-50 md:text-4xl">
            Đặt hạt đác tươi hôm nay
          </h2>
          <p className="mt-4 font-body text-sm leading-relaxed text-ivory-100/80">
            Điền thông tin bên cạnh, chúng tôi sẽ liên hệ lại sớm để xác nhận khung giờ giao và phí
            vận chuyển trước khi gửi hàng.
          </p>

          <dl className="mt-10 divide-y divide-ivory-50/12 border-t border-b border-ivory-50/12 font-body text-sm">
            <div className="flex justify-between gap-4 py-3.5">
              <dt className="text-ivory-100/60">Size trung</dt>
              <dd className="tabular-nums text-ivory-50">50.000đ / kg</dd>
            </div>
            <div className="flex justify-between gap-4 py-3.5">
              <dt className="text-ivory-100/60">Size lớn</dt>
              <dd className="tabular-nums text-ivory-50">55.000đ / kg</dd>
            </div>
            <div className="flex justify-between gap-4 py-3.5">
              <dt className="text-ivory-100/60">Gọi nhanh / Zalo</dt>
              <dd>
                <a href="tel:0378259987" className="text-gold-300 hover:underline">
                  0378 259 987
                </a>
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3.5">
              <dt className="text-ivory-100/60">Khu vực</dt>
              <dd className="text-right text-ivory-50">QTSC, Trung Mỹ Tây, TP.HCM</dd>
            </div>
          </dl>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="md:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-organic bg-ivory-50 p-6 md:p-9"
          >
            {/* Honeypot field — hidden from real visitors, catches basic bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="company">Công ty</label>
              <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-forest-700">
                  Họ và tên *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-2 w-full rounded-organic-sm border border-forest-900/20 bg-white px-4 py-3 font-body text-sm text-forest-900 outline-none transition-colors focus:border-forest-700"
                  placeholder="Nguyễn Văn A"
                />
                {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="phone" className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-forest-700">
                  Số điện thoại *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  className="mt-2 w-full rounded-organic-sm border border-forest-900/20 bg-white px-4 py-3 font-body text-sm text-forest-900 outline-none transition-colors focus:border-forest-700"
                  placeholder="0378259987"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="address" className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-forest-700">
                Địa chỉ nhận hàng
              </label>
              <input
                id="address"
                name="address"
                type="text"
                className="mt-2 w-full rounded-organic-sm border border-forest-900/20 bg-white px-4 py-3 font-body text-sm text-forest-900 outline-none transition-colors focus:border-forest-700"
                placeholder="Số nhà, đường, phường/xã, TP.HCM"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label htmlFor="product" className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-forest-700">
                  Loại hạt *
                </label>
                <select
                  id="product"
                  name="product"
                  required
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="mt-2 w-full rounded-organic-sm border border-forest-900/20 bg-white px-4 py-3 font-body text-sm text-forest-900 outline-none transition-colors focus:border-forest-700"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} — {p.price}
                    </option>
                  ))}
                </select>
                {errors.product && <p className="mt-1 text-xs text-red-700">{errors.product}</p>}
              </div>

              <div>
                <label htmlFor="quantity" className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-forest-700">
                  Số lượng (kg) *
                </label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  min="0.5"
                  max="500"
                  step="0.5"
                  required
                  value={quantityValue}
                  onChange={(e) => setQuantityValue(e.target.value)}
                  className="mt-2 w-full rounded-organic-sm border border-forest-900/20 bg-white px-4 py-3 font-body text-sm tabular-nums text-forest-900 outline-none transition-colors focus:border-forest-700"
                />
                {errors.quantity && <p className="mt-1 text-xs text-red-700">{errors.quantity}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="note" className="font-body text-xs font-semibold uppercase tracking-[0.1em] text-forest-700">
                Ghi chú giao hàng
              </label>
              <textarea
                id="note"
                name="note"
                rows={2}
                className="mt-2 w-full rounded-organic-sm border border-forest-900/20 bg-white px-4 py-3 font-body text-sm text-forest-900 outline-none transition-colors focus:border-forest-700"
                placeholder="Ví dụ: giao giờ hành chính, gọi trước 15 phút, hỏi giá sỉ..."
              />
            </div>

            <div className="flex flex-col gap-4 border-t border-forest-900/12 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-body text-[11px] uppercase tracking-[0.14em] text-forest-500">
                  Tạm tính tiền hàng
                </p>
                <p className="font-display text-2xl text-forest-900 tabular-nums">
                  {estimatedTotal ? `${estimatedTotal.toLocaleString("vi-VN")}đ` : "—"}
                </p>
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="rounded-organic-sm bg-forest-800 px-8 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50 transition-colors hover:bg-forest-900 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? "Đang gửi..." : "Gửi đơn hàng"}
              </button>
            </div>

            <p className="font-body text-xs text-forest-500">
              Chưa gồm phí giao hàng — chúng tôi sẽ báo phí rõ ràng trước khi chốt đơn.
            </p>

            {status === "success" && (
              <p
                role="status"
                className="border-l-2 border-forest-600 bg-forest-50 px-4 py-3 font-body text-sm text-forest-900"
              >
                Đã nhận đơn của bạn. Chúng tôi sẽ gọi xác nhận trong thời gian sớm nhất.
              </p>
            )}
            {status === "error" && (
              <p
                role="alert"
                className="border-l-2 border-red-700 bg-red-50 px-4 py-3 font-body text-sm text-red-800"
              >
                Không thể gửi đơn hàng. Vui lòng thử lại hoặc gọi 0378 259 987.{" "}
                {errorMsg && <span className="opacity-75">({errorMsg})</span>}
              </p>
            )}
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
