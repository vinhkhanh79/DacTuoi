import ScrollReveal from "./ScrollReveal";
import { FAQ_ITEMS } from "@/lib/faq";

export default function FAQ() {
  return (
    <section
      id="cau-hoi-thuong-gap"
      className="paper-surface border-t border-forest-900/10 py-20 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:gap-14 md:px-8">
        <ScrollReveal className="md:col-span-4">
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-wood-500">
            Hỏi đáp nhanh
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal text-forest-900 md:text-4xl">
            Câu hỏi thường gặp
          </h2>
          <p className="mt-4 font-body text-sm leading-relaxed text-forest-700">
            Những điều khách hàng hay thắc mắc trước khi đặt hạt đác tươi lần đầu.
          </p>
        </ScrollReveal>

        <div className="divide-y divide-forest-900/12 border-t border-b border-forest-900/12 md:col-span-8">
          {FAQ_ITEMS.map((item, i) => (
            <ScrollReveal key={item.question} delay={0.04 * i}>
              <details className="group py-5">
                <summary className="cursor-pointer list-none font-display text-lg font-normal text-forest-900 marker:content-none">
                  <span className="flex items-start justify-between gap-6">
                    <span>{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 font-body text-xl leading-none text-wood-500 transition-transform duration-200 group-open:rotate-45"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 pr-8 font-body text-sm leading-relaxed text-forest-700">
                  {item.answer}
                </p>
              </details>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
