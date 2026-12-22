import Image from "next/image";

const HIGHLIGHTS = [
  { label: "Size trung", value: "50.000đ / kg" },
  { label: "Size lớn", value: "55.000đ / kg" },
  { label: "Cam kết", value: "Không tẩy trắng, không bảo quản" },
  { label: "Giao hàng", value: "Tận nơi TP. Hồ Chí Minh" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden bg-forest-900 md:min-h-[94vh]"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Hạt đác tươi nguyên chất trong ánh sáng tự nhiên"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/50 to-forest-900/35" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-5 pb-12 pt-36 md:px-8 md:pb-16">
        <div className="max-w-3xl">
          <p className="font-body text-xs font-medium uppercase tracking-[0.22em] text-gold-300">
            Nông sản tự nhiên · Sơ chế trong ngày
          </p>

          <h1 className="mt-5 font-display text-4xl font-normal leading-[1.12] tracking-[-0.015em] text-ivory-50 text-balance sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            Hạt đác tươi,
            <br />
            <span className="italic text-ivory-100">giòn dai từ rừng</span>
          </h1>

          <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-ivory-100/85 md:text-lg">
            Thu hoạch từ buồng đác tự nhiên, rửa sạch và sơ chế mộc ngay trong ngày. Giữ trọn
            độ sần sật, vị thanh nhẹ để bạn rim dứa, rim đường phèn, nấu chè hay ăn cùng sữa chua.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#dat-hang"
              className="rounded-organic-sm bg-gold-400 px-7 py-3.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-forest-900 transition-colors hover:bg-gold-300"
            >
              Đặt hạt đác hôm nay
            </a>
            <a
              href="#san-pham"
              className="border-b border-ivory-100/60 pb-1 font-body text-sm text-ivory-50 transition-colors hover:border-gold-300 hover:text-gold-300"
            >
              Xem bảng giá &amp; kích cỡ
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 border-t border-ivory-50/15 bg-forest-900/55 backdrop-blur-sm">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-y divide-ivory-50/10 px-5 sm:grid-cols-4 sm:divide-x sm:divide-y-0 md:px-8">
          {HIGHLIGHTS.map((item) => (
            <div key={item.label} className="py-4 sm:px-5 sm:first:pl-0 sm:last:pr-0">
              <dt className="font-body text-[11px] uppercase tracking-[0.14em] text-ivory-100/60">
                {item.label}
              </dt>
              <dd className="mt-1 font-display text-sm text-ivory-50 md:text-base">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
