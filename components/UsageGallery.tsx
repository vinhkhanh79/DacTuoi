import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

type Dish = {
  name: string;
  note: string;
  tag: string;
  image: string;
  href: string;
};

const DISHES: Dish[] = [
  {
    name: "Hạt đác rim dứa",
    note: "Chua ngọt dịu, thơm lừng — món được tìm kiếm nhiều nhất.",
    tag: "Công thức",
    image: "/images/gallery/rim-dua.jpg",
    href: "/cach-lam-hat-dac-rim-dua",
  },
  {
    name: "Hạt đác rim chanh dây",
    note: "Sốt vàng sóng sánh, vị chua thanh mát dễ ăn.",
    tag: "Công thức",
    image: "/images/gallery/rim-chanh-day.jpg",
    href: "/cach-lam-hat-dac-rim-chanh-day",
  },
  {
    name: "Trái cây dầm hạt đác",
    note: "Xoài, mít, thanh long và đá bào mát lạnh.",
    tag: "Gợi ý món",
    image: "/images/gallery/trai-cay-hat-dac.jpg",
    href: "/hat-dac-tuoi-an-voi-gi",
  },
  {
    name: "Chè hạt đác thanh mát",
    note: "Kết hợp mít tươi, nhãn nhục và nước đường phèn.",
    tag: "Công thức",
    image: "/images/gallery/che-hat-dac.jpg",
    href: "/cach-nau-che-hat-dac",
  },
  {
    name: "Hạt đác rim đường phèn",
    note: "Ngọt thanh, thoảng hương lá dứa nếp.",
    tag: "Công thức",
    image: "/images/gallery/cach-lam-hat-dac-rim-duong.webp",
    href: "/cach-lam-hat-dac-rim-duong-phen",
  },
  {
    name: "Sữa chua hạt đác",
    note: "Bữa xế nhẹ bụng, giòn vui miệng mỗi chiều.",
    tag: "Gợi ý món",
    image: "/images/gallery/sua-chua-hat-dac-6.jpg",
    href: "/hat-dac-tuoi-an-voi-gi",
  },
];

export default function UsageGallery() {
  return (
    <section id="cach-dung" className="border-t border-forest-900/10 bg-ivory-100 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <ScrollReveal className="flex flex-col justify-between gap-4 border-b border-forest-900/12 pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-wood-500">
              Từ căn bếp Việt
            </p>
            <h2 className="mt-3 font-display text-3xl font-normal text-forest-900 md:text-4xl">
              Gợi ý món ngon với hạt đác tươi
            </h2>
          </div>
          <a
            href="/cam-nang"
            className="editorial-link shrink-0 font-body text-sm font-medium text-forest-900"
          >
            Xem toàn bộ công thức &amp; cẩm nang →
          </a>
        </ScrollReveal>

        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {DISHES.map((dish, i) => (
            <ScrollReveal key={dish.name} delay={0.05 * i}>
              <article className="group flex h-full flex-col">
                <a href={dish.href} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-organic bg-ivory-200">
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </a>
                <div className="mt-3.5 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl font-normal text-forest-900">
                    <a href={dish.href} className="transition-colors hover:text-wood-500">
                      {dish.name}
                    </a>
                  </h3>
                  <span className="shrink-0 font-body text-[10px] uppercase tracking-[0.16em] text-wood-500">
                    {dish.tag}
                  </span>
                </div>
                <p className="mt-1.5 font-body text-sm leading-relaxed text-forest-700">
                  {dish.note}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
