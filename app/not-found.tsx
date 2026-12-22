import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main className="paper-surface flex min-h-screen flex-col">
      <Navbar />

      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-start justify-center px-5 pb-24 pt-36 md:px-8">
        <p className="font-body text-xs font-medium uppercase tracking-[0.22em] text-wood-500">
          Lỗi 404 · Không tìm thấy trang
        </p>
        <h1 className="mt-4 font-display text-4xl font-normal leading-tight text-forest-900 md:text-5xl">
          Trang bạn tìm hiện không còn ở đây
        </h1>
        <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-forest-700">
          Có thể đường dẫn đã thay đổi hoặc nhập chưa đúng. Bạn có thể quay về trang chủ để xem
          bảng giá hạt đác tươi hôm nay, hoặc ghé mục Cẩm nang để đọc công thức và cách bảo quản.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="/"
            className="rounded-organic-sm bg-forest-800 px-6 py-3 font-body text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50 transition-colors hover:bg-forest-900"
          >
            Về trang chủ
          </a>
          <a
            href="/cam-nang"
            className="rounded-organic-sm border border-forest-900/20 px-6 py-3 font-body text-xs font-semibold uppercase tracking-[0.14em] text-forest-900 transition-colors hover:bg-ivory-200"
          >
            Mở cẩm nang
          </a>
          <a
            href="tel:0378259987"
            className="editorial-link font-body text-sm font-medium text-forest-800"
          >
            Gọi 0378 259 987
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
