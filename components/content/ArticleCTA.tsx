export default function ArticleCTA() {
  return (
    <section className="border-t border-ivory-50/10 bg-forest-900 py-14 md:py-16">
      <div className="mx-auto flex max-w-3xl flex-col items-start gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-body text-[11px] uppercase tracking-[0.18em] text-gold-300">
            Đặt hàng trực tiếp
          </p>
          <h2 className="mt-2 font-display text-2xl font-normal text-ivory-50 md:text-3xl">
            Cần hạt đác tươi cho món này?
          </h2>
          <p className="mt-2 max-w-md font-body text-sm text-ivory-100/80">
            Size trung 50.000đ/kg · Size lớn 55.000đ/kg. Sơ chế mộc trong ngày, giao tận nơi TP.HCM.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <a
            href="/#dat-hang"
            className="rounded-organic-sm bg-gold-400 px-6 py-3 font-body text-xs font-semibold uppercase tracking-[0.14em] text-forest-900 transition-colors hover:bg-gold-300"
          >
            Đặt hàng ngay
          </a>
          <a
            href="tel:0378259987"
            className="rounded-organic-sm border border-ivory-100/35 px-6 py-3 font-body text-xs font-medium uppercase tracking-[0.12em] text-ivory-50 transition-colors hover:bg-ivory-50/10"
          >
            0378 259 987
          </a>
        </div>
      </div>
    </section>
  );
}
