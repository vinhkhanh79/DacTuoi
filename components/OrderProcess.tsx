import ScrollReveal from "./ScrollReveal";

const STEPS = [
  { n: "01", title: "Chọn kích cỡ", text: "Size trung (50.000đ/kg) hoặc size lớn (55.000đ/kg) tùy món." },
  { n: "02", title: "Để lại thông tin", text: "Nhập số điện thoại, số lượng và địa chỉ nhận tại TP.HCM." },
  { n: "03", title: "Xác nhận & báo phí giao", text: "Chúng tôi gọi lại xác nhận đơn và phí ship trước khi gửi." },
  { n: "04", title: "Nhận hạt tươi tận nơi", text: "Hạt sơ chế mới trong ngày, đóng gói ráo sạch khi giao." },
];

export default function OrderProcess() {
  return (
    <section className="paper-surface border-t border-forest-900/10 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <ScrollReveal className="max-w-xl">
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-wood-500">
            Cách đặt hàng
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal text-forest-900 md:text-4xl">
            Bốn bước đơn giản
          </h2>
        </ScrollReveal>

        <ol className="mt-10 grid gap-8 border-t border-forest-900/12 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <ScrollReveal key={s.n} delay={0.06 * i}>
              <li>
                <span className="font-display text-2xl italic text-wood-500">{s.n}</span>
                <h3 className="mt-3 font-display text-lg font-normal text-forest-900">{s.title}</h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-forest-700">{s.text}</p>
              </li>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
