"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

const LINKS = [
  { label: "Sản phẩm", href: "/#san-pham" },
  { label: "Câu chuyện", href: "/#thien-nhien" },
  { label: "Cách dùng", href: "/#cach-dung" },
  { label: "Cẩm nang", href: "/cam-nang" },
  { label: "Hỏi đáp", href: "/#cau-hoi-thuong-gap" },
  { label: "Liên hệ", href: "/#lien-he" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const isHome = pathname === "/";
  const solid = scrolled || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "nav-scrolled" : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Điều hướng chính"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8"
      >
        <a
          href="/"
          className={`font-display text-2xl font-medium tracking-tight transition-colors ${
            solid ? "text-forest-900" : "text-ivory-50"
          }`}
        >
          Đác Tươi
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`font-body text-sm tracking-wide transition-colors ${
                  solid
                    ? "text-forest-800 hover:text-wood-500"
                    : "text-ivory-100/90 hover:text-ivory-50"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="/#dat-hang"
          className={`hidden flex-col items-center rounded-organic-sm px-5 py-2 text-center leading-tight transition-colors lg:inline-flex ${
            solid
              ? "bg-forest-800 text-ivory-50 hover:bg-forest-900"
              : "bg-ivory-50 text-forest-900 hover:bg-ivory-200"
          }`}
        >
          <span className="font-body text-[11px] font-semibold uppercase tracking-[0.14em]">
            Đặt hàng
          </span>
          <span
            className={`mt-0.5 font-body text-xs tabular-nums ${
              solid ? "text-gold-300" : "text-wood-600"
            }`}
          >
            0378 259 987
          </span>
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Đóng menu" : "Mở menu"}
          aria-expanded={open}
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-px w-6 transition-transform ${
              open ? "translate-y-[3.5px] rotate-45" : ""
            } ${solid || open ? "bg-forest-900" : "bg-ivory-50"}`}
          />
          <span
            className={`h-px w-6 transition-transform ${
              open ? "-translate-y-[3.5px] -rotate-45" : ""
            } ${solid || open ? "bg-forest-900" : "bg-ivory-50"}`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="border-b border-forest-900/15 bg-ivory-50 px-6 py-6 shadow-soft lg:hidden"
          >
            <ul className="flex flex-col divide-y divide-forest-900/10">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block py-3.5 font-body text-base text-forest-900"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href="/#dat-hang"
                onClick={() => setOpen(false)}
                className="rounded-organic-sm bg-forest-800 px-5 py-3 text-center font-body text-xs font-semibold uppercase tracking-[0.14em] text-ivory-50"
              >
                Đặt hạt đác tươi
              </a>
              <a
                href="tel:0378259987"
                onClick={() => setOpen(false)}
                className="rounded-organic-sm border border-forest-900/20 px-5 py-3 text-center font-body text-sm text-forest-800"
              >
                Gọi 0378 259 987
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
