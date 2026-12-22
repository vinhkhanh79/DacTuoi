import ScrollReveal from "./ScrollReveal";

const CONTACTS = [
  { label: "Điện thoại", value: "0378 259 987", href: "tel:0378259987" },
  { label: "Zalo", value: "zalo.me/0378259987", href: "https://zalo.me/0378259987" },
  { label: "Telegram", value: "t.me/dactuoi", href: "https://t.me/dactuoi" },
  {
    label: "Địa chỉ",
    value: "Công viên phần mềm Quang Trung, Phường Trung Mỹ Tây, TP.HCM",
  },
];

export default function ContactCTA() {
  return (
    <section
      id="lien-he"
      className="paper-surface border-t border-forest-900/10 py-20 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-12 md:items-start md:px-8">
        <ScrollReveal className="md:col-span-5">
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-wood-500">
            Liên hệ trực tiếp
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal text-forest-900 md:text-4xl">
            Cần tư vấn nhanh trước khi đặt?
          </h2>
          <p className="mt-4 font-body text-sm leading-relaxed text-forest-700">
            Nhắn Zalo hoặc gọi trực tiếp để hỏi số lượng còn trong ngày, phí giao hàng hoặc báo giá
            sỉ cho quán nước, quán chè.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="md:col-span-7">
          <dl className="divide-y divide-forest-900/12 border-t border-b border-forest-900/12">
            {CONTACTS.map((item) => (
              <div
                key={item.label}
                className="grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
              >
                <dt className="font-body text-xs font-semibold uppercase tracking-[0.14em] text-wood-500 sm:col-span-4">
                  {item.label}
                </dt>
                <dd className="font-body text-base text-forest-900 sm:col-span-8">
                  {item.href ? (
                    <a
                      href={item.href}
                      className="editorial-link font-medium text-forest-900"
                    >
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>
      </div>
    </section>
  );
}
