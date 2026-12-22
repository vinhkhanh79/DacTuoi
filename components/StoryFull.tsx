import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

export default function StoryFull() {
  return (
    <section className="relative flex min-h-[58vh] items-center overflow-hidden bg-forest-900 py-24">
      <Image
        src="/images/nature/cay-dac-buong-ngang.jpg"
        alt="Buồng trái đác tự nhiên trong vườn"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-forest-900/65" />

      <ScrollReveal className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="font-body text-xs uppercase tracking-[0.22em] text-gold-300">
          Ghi chép mùa đác
        </p>
        <blockquote className="mt-5 font-display text-3xl font-normal italic leading-snug text-ivory-50 md:text-4xl lg:text-[2.75rem]">
          “Đơn giản từ nguyên liệu, trọn vẹn trong từng chén chè mát giữa ngày nắng.”
        </blockquote>
        <p className="mt-6 font-body text-xs uppercase tracking-[0.18em] text-ivory-100/70">
          Đác Tươi — TP. Hồ Chí Minh
        </p>
      </ScrollReveal>
    </section>
  );
}
