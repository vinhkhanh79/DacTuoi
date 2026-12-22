import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export const PRODUCTS = [
  {
    id: "size-trung",
    name: "Hạt đác tươi — size trung",
    label: "Phổ thông · Dễ ăn",
    price: "50.000đ / kg",
    priceValue: 50000,
    description:
      "Hạt vừa vặn, giòn đều, thấm sốt nhanh. Rất hợp để rim dứa, rim đường phèn, rim chanh dây hoặc trộn sữa chua ăn mỗi ngày.",
    image: "/images/product/macro-hat-dac.jpg",
    alt: "Hạt đác tươi size trung nguyên chất cận cảnh",
  },
  {
    id: "size-lon",
    name: "Hạt đác tươi — size lớn",
    label: "Chọn lọc · Hạt mẩy",
    price: "55.000đ / kg",
    priceValue: 55000,
    description:
      "Hạt to tròn, đầy đặn, cắn rất đã miệng. Hợp nấu chè thập cẩm, chè mít đác, làm topping trà sữa hoặc rim biếu người thân.",
    image: "/images/product/hat-dac-tren-tay.jpg",
    alt: "Hạt đác tươi size lớn chọn lọc kỹ",
  },
];

export default function Products() {
  return (
    <section id="san-pham" className="border-t border-forest-900/10 bg-ivory-100 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-4 border-b border-forest-900/12 pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-wood-500">
              Bảng giá hôm nay
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal text-forest-900 md:text-4xl">
              Hai kích cỡ hạt đác tươi
            </h2>
          </div>
          <p className="max-w-sm font-body text-sm leading-relaxed text-forest-700">
            Cả hai loại đều hái mới và sơ chế mộc trong ngày. Xem thêm{" "}
            <a
              href="/hat-dac-tuoi-gia-bao-nhieu"
              className="editorial-link font-medium text-forest-900"
            >
              chi tiết giá hạt đác tươi
            </a>{" "}
            hoặc{" "}
            <a
              href="/hat-dac-tuoi-si-cho-quan"
              className="editorial-link font-medium text-forest-900"
            >
              nhập sỉ cho quán
            </a>
            .
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12">
          {PRODUCTS.map((p, i) => (
            <ScrollReveal key={p.id} delay={0.08 * i}>
              <article className="group flex h-full flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-organic bg-ivory-200">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 520px, 100vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-forest-900/12 pb-3">
                  <div>
                    <p className="font-body text-[11px] uppercase tracking-[0.16em] text-wood-500">
                      {p.label}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-normal text-forest-900">
                      {p.name}
                    </h3>
                  </div>
                  <p className="shrink-0 font-display text-xl font-medium text-forest-900 tabular-nums">
                    {p.price}
                  </p>
                </div>

                <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-forest-700">
                  {p.description}
                </p>

                <div className="mt-6 flex items-center gap-5">
                  <a
                    href="#dat-hang"
                    className="rounded-organic-sm bg-forest-800 px-6 py-2.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50 transition-colors hover:bg-forest-900"
                  >
                    Chọn đặt loại này
                  </a>
                  <a
                    href="/cach-chon-hat-dac-tuoi-ngon"
                    className="editorial-link font-body text-xs text-forest-700"
                  >
                    Cách chọn hạt ngon
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
