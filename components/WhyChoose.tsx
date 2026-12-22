import ScrollReveal from "./ScrollReveal";

const BENEFITS = [
  {
    title: "Không tẩy trắng, không bảo quản",
    text: "Giữ màu trắng đục tự nhiên của hạt mới tách, không mùi hóa chất khi nấu.",
  },
  {
    title: "Giòn sần sật, không bở nát",
    text: "Thu hoạch đúng độ già nên rim lửa nhỏ hay nấu chè lâu vẫn giữ kết cấu giòn dai.",
  },
  {
    title: "Sơ chế kỹ, dễ nấu ngay",
    text: "Bạn chỉ cần trụng sơ hoặc rửa lại một nước sạch là có thể bắt tay vào rim ngay.",
  },
  {
    title: "Hợp nhiều món giải nhiệt",
    text: "Từ rim dứa, rim chanh dây, đường phèn lá dứa đến chè mít và sữa chua trái cây.",
  },
  {
    title: "Đóng gói ráo sạch",
    text: "Hạn chế dập nát trong quá trình giao nội thành, dễ chia phần cất ngăn mát hoặc ngăn đông.",
  },
  {
    title: "Phù hợp cả lẻ lẫn sỉ",
    text: "Nhận đơn từ gia đình ăn thử đến quán chè, trà sữa đặt định kỳ mỗi tuần tại TP.HCM.",
  },
];

export default function WhyChoose() {
  return (
    <section id="loi-ich" className="paper-surface border-t border-forest-900/10 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-12 md:gap-14 md:px-8">
        <ScrollReveal className="md:col-span-4">
          <p className="font-body text-xs font-medium uppercase tracking-[0.2em] text-wood-500">
            Tiêu chuẩn chọn hạt
          </p>
          <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-forest-900 md:text-4xl">
            Vì sao khách quay lại với Đác Tươi?
          </h2>
          <p className="mt-4 font-body text-sm leading-relaxed text-forest-700">
            Một nguyên liệu đơn giản như hạt đác chỉ cần làm thật sạch và giao thật mới là đã khác
            biệt rõ khi ăn.
          </p>
        </ScrollReveal>

        <div className="grid gap-x-10 gap-y-0 border-t border-forest-900/12 sm:grid-cols-2 md:col-span-8">
          {BENEFITS.map((b, i) => (
            <ScrollReveal
              key={b.title}
              delay={0.05 * i}
              className="border-b border-forest-900/12 py-6"
            >
              <h3 className="font-display text-lg font-normal text-forest-900">{b.title}</h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-forest-700">{b.text}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
