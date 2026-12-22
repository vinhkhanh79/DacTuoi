import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

const PILLARS = [
  {
    num: "01",
    title: "Thu hoạch tự nhiên",
    text: "Trái đác hái từ buồng rừng già vừa tầm, hạt chắc, không bị quá non hay sượng cứng.",
  },
  {
    num: "02",
    title: "Sơ chế mộc trong ngày",
    text: "Rửa sạch nhớt kỹ bằng nước sạch, không dùng phèn chua hay chất tẩy trắng làm mất mùi thơm tự nhiên.",
  },
  {
    num: "03",
    title: "Đóng gói giữ tươi",
    text: "Chắt nước vừa đủ, đóng túi kín gọn gàng để khi giao tới nơi hạt vẫn giòn và ráo sạch.",
  },
];

export default function StoryFromNature() {
  return (
    <section id="thien-nhien" className="paper-surface py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:items-start md:gap-14 md:px-8">
        <ScrollReveal className="md:col-span-5">
          <figure>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-organic bg-ivory-200">
              <Image
                src="/images/nature/cay-dac-buong-doc.jpg"
                alt="Buồng trái đác mọc tự nhiên trên thân cây"
                fill
                sizes="(min-width: 768px) 420px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between font-body text-xs text-forest-600">
              <span>Buồng đác thu hoạch tự nhiên</span>
              <span className="tabular-nums text-forest-400">Ảnh tư liệu</span>
            </figcaption>
          </figure>
        </ScrollReveal>

        <div className="md:col-span-7 md:pt-4">
          <ScrollReveal>
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-wood-500">
              Nguồn gốc &amp; cách làm
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-forest-900 md:text-4xl">
              Từ buồng đác tự nhiên đến chén chè trong bếp nhà bạn
            </h2>
            <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-forest-700">
              Hạt đác ngon nhất là khi giữ được màu trắng đục dịu mắt, cắn vào giòn sần sật nhưng
              không dai ngoách. Chúng tôi làm số lượng vừa đủ theo ngày đặt để hạt đến tay khách
              luôn mới, không tồn kho lạnh lâu ngày.{" "}
              <a href="/hat-dac-tuoi-la-gi" className="editorial-link font-medium text-forest-900">
                Tìm hiểu hạt đác tươi là gì
              </a>
              .
            </p>
          </ScrollReveal>

          <dl className="mt-10 divide-y divide-forest-900/12 border-t border-b border-forest-900/12">
            {PILLARS.map((item, i) => (
              <ScrollReveal key={item.num} delay={0.07 * i}>
                <div className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4">
                  <dt className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="font-display text-sm italic text-wood-500">{item.num}</span>
                    <span className="font-display text-lg text-forest-900">{item.title}</span>
                  </dt>
                  <dd className="font-body text-sm leading-relaxed text-forest-700 sm:col-span-7">
                    {item.text}
                  </dd>
                </div>
              </ScrollReveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
