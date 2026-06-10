import { useEffect, useState } from "react";
import { PHONE_DISPLAY, PHONE_TEL, TELEGRAM } from "../data";

// Хедер сайта: логотип, меню на десктопе, бургер-меню и CTA на мобильных.

const nav = [
  { href: "#portfolio", label: "Портфолио" },
  { href: "#render", label: "3D-рендер" },
  { href: "#advantages", label: "Преимущества" },
  { href: "#steps", label: "Этапы" },
  { href: "#contacts", label: "Контакты" },
];

export function Header() {
  // open отвечает за раскрытие мобильного меню, scrolled включает фон/тень после скролла.
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Следим за прокруткой, чтобы хедер становился более читаемым поверх контента.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Когда мобильное меню открыто, блокируем прокрутку страницы.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-[#E8E4DA] shadow-[0_8px_30px_-24px_rgba(89,16,56,0.35)]"
          : "bg-white/70 backdrop-blur"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Логотип и подпись мастерской. */}
        <a href="#top" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-[12px] bg-[#591038] text-white grid place-items-center font-display font-bold text-base group-hover:bg-[#70164A] transition-colors">
            M
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-[17px] tracking-tight text-[#15120E]">MEBLAB</span>
            <span className="text-[11px] text-[#591038] leading-none mt-0.5">мастерская мебели</span>
          </div>
        </a>

        {/* Десктопная навигация по якорям страницы. */}
        <nav className="hidden lg:flex items-center gap-7">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-[#15120E]/70 hover:text-[#15120E] relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#591038] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* Основная кнопка связи на десктопе. */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#591038] text-white font-semibold text-sm hover:bg-[#70164A] transition-colors shadow-[0_10px_24px_-18px_rgba(89,16,56,0.55)]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9.04 15.47 8.9 19.2c.4 0 .57-.17.78-.38l1.87-1.8 3.9 2.85c.72.4 1.24.19 1.43-.67l2.6-12.2c.26-1.12-.4-1.56-1.04-1.3L3.7 10.3c-1.1.43-1.08 1.04-.19 1.32l4.08 1.27 9.5-5.98c.45-.29.86-.13.52.18" /></svg>
            Написать в Telegram
          </a>
        </div>

        {/* Кнопка мобильного меню в виде шкафа. */}
        <button
          aria-label="Меню"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="lg:hidden w-11 h-11 rounded-xl bg-white border border-[#E8E4DA] grid place-items-center text-[#591038] active:scale-95 transition shadow-[0_8px_24px_-20px_rgba(89,16,56,0.35)]"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="transition-transform duration-300" aria-hidden>
            <rect x="3" y="3" width="18" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
            <line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" strokeWidth="1.8" />
            {!open && (
              <>
                <circle cx="10.5" cy="14" r="0.8" fill="currentColor" />
                <circle cx="13.5" cy="14" r="0.8" fill="currentColor" />
              </>
            )}
            {open && (
              <>
                <line x1="7" y1="8" x2="9.5" y2="10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="9.5" y1="8" x2="7" y2="10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="14.5" y1="8" x2="17" y2="10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                <line x1="17" y1="8" x2="14.5" y2="10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Выпадающее мобильное меню. */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          open ? "max-h-[560px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-5 pb-5 pt-1 border-t border-[#E8E4DA] bg-white">
          <nav className="flex flex-col">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3.5 px-2 -mx-2 border-b border-[#E8E4DA] text-[15px] font-medium text-[#15120E] hover:text-[#591038] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#591038] text-white font-semibold"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9.04 15.47 8.9 19.2c.4 0 .57-.17.78-.38l1.87-1.8 3.9 2.85c.72.4 1.24.19 1.43-.67l2.6-12.2c.26-1.12-.4-1.56-1.04-1.3L3.7 10.3c-1.1.43-1.08 1.04-.19 1.32l4.08 1.27 9.5-5.98c.45-.29.86-.13.52.18" /></svg>
            Написать в Telegram
          </a>
          <a
            href={PHONE_TEL}
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 rounded-2xl border border-[#591038]/20 bg-white text-[#591038] font-semibold"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            Позвонить {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </header>
  );
}
