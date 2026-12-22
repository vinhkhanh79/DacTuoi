export default function MobileQuickBar() {
  return (
    <nav
      aria-label="Liên hệ nhanh"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-900/15 bg-ivory-50/95 backdrop-blur md:hidden"
    >
      <div className="grid grid-cols-3 divide-x divide-forest-900/10">
        <a
          href="tel:0378259987"
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 font-body text-[11px] font-medium text-forest-900 transition-colors active:bg-ivory-200"
        >
          <span className="text-[13px] font-semibold leading-none">Gọi ngay</span>
          <span className="text-[10px] text-forest-600">0378 259 987</span>
        </a>
        <a
          href="https://zalo.me/0378259987"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 font-body text-[11px] font-medium text-forest-900 transition-colors active:bg-ivory-200"
        >
          <span className="text-[13px] font-semibold leading-none">Nhắn Zalo</span>
          <span className="text-[10px] text-forest-600">Báo giá nhanh</span>
        </a>
        <a
          href="/#dat-hang"
          className="flex flex-col items-center justify-center gap-0.5 bg-forest-800 py-2.5 font-body text-[11px] font-medium text-ivory-50 transition-colors active:bg-forest-900"
        >
          <span className="text-[13px] font-semibold leading-none">Đặt hàng</span>
          <span className="text-[10px] text-gold-300">Từ 50.000đ/kg</span>
        </a>
      </div>
    </nav>
  );
}
