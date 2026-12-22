import ScrollReveal from "./ScrollReveal";

export const POLICIES = [
  {
    title: "Phạm vi giao hàng",
    text: "Giao tận nơi tại TP. Hồ Chí Minh và hỗ trợ gửi các tỉnh thành khác theo thỏa thuận.",
  },
  {
    title: "Thời gian nhận hàng",
    text: "Đơn nội thành dự kiến giao trong 1–2 ngày. Khu vực khác được báo cụ thể khi xác nhận.",
  },
  {
    title: "Phí giao hàng minh bạch",
    text: "Phí vận chuyển luôn được báo trước khi chốt đơn, tùy địa chỉ và khối lượng.",
  },
  {
    title: "Đảm bảo độ tươi",
    text: "Sơ chế trong ngày và đóng gói cẩn thận trước khi bàn giao cho đơn vị vận chuyển.",
  },
];

export default function DeliveryPolicy() {
  return (
    <section
      id="chinh-sach-giao-hang"
      className="border-t border-forest-900/10 bg-ivory-100 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-4 border-b border-forest-900/12 pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-wood-500">
              Giao nhận rõ ràng
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal text-forest-900 md:text-4xl">
              Chính sách giao hàng
            </h2>
          </div>
          <p className="max-w-sm font-body text-sm leading-relaxed text-forest-700">
            Xem chi tiết{" "}
            <a
              href="/hat-dac-tuoi-tphcm"
              className="editorial-link font-medium text-forest-900"
            >
              khu vực giao hạt đác tươi tại TP.HCM
            </a>
            .
          </p>
        </ScrollReveal>

        <dl className="grid divide-y divide-forest-900/12 sm:grid-cols-2 sm:gap-x-12 sm:divide-y-0">
          {POLICIES.map((policy, index) => (
            <ScrollReveal
              key={policy.title}
              delay={0.05 * index}
              className="border-b border-forest-900/12 py-6"
            >
              <dt className="font-display text-xl font-normal text-forest-900">{policy.title}</dt>
              <dd className="mt-2 font-body text-sm leading-relaxed text-forest-700">
                {policy.text}
              </dd>
            </ScrollReveal>
          ))}
        </dl>

        <ScrollReveal delay={0.1}>
          <div className="mt-8 flex flex-col gap-4 border-l-2 border-wood-500 bg-ivory-50 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-body text-sm text-forest-800">
              Cần hỏi nhanh phí ship đến khu vực của bạn hoặc báo giá sỉ cho quán?
            </p>
            <a
              href="tel:0378259987"
              className="inline-flex w-fit shrink-0 rounded-organic-sm bg-forest-800 px-5 py-2.5 font-body text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50 transition-colors hover:bg-forest-900"
            >
              Gọi 0378 259 987
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
