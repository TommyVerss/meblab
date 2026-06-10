import { TELEGRAM } from "../data";
import { Reveal } from "./Reveal";

// Первый экран: оффер, кнопка Telegram, мини-статистика и декоративный чертёж мебели.
export function Hero() {
  return (
    <section id="top" className="relative pt-20 sm:pt-24 pb-16 sm:pb-20 overflow-hidden bg-white">
      {/* Фоновый чертёж мебели: подчёркивает проектирование, не мешает тексту. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 text-[#591038]"
        style={{
          backgroundImage: "url('/images/blueprint.svg')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "900px",
          backgroundPosition: "right 12%",
          opacity: 0.14,
          filter: "blur(0.5px)",
          mixBlendMode: "multiply",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 text-[#591038]"
        style={{
          backgroundImage: "url('/images/blueprint.svg')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "600px",
          backgroundPosition: "left 110%",
          opacity: 0.08,
          filter: "blur(1px)",
          mixBlendMode: "multiply",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.65) 55%, rgba(255,255,255,0.9) 100%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-10 lg:gap-14 items-center relative">
        <Reveal>
          <div className="flex flex-col items-start">
            {/* Плашка географии и статуса заказов. */}
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8F7F0] border border-[#591038]/30 text-[#591038] text-xs sm:text-sm font-medium mb-5">
              <span className="w-1 h-1 rounded-full bg-[#591038]" />
              <span>Принимаем заказы</span>
              <span className="w-1 h-1 rounded-full bg-[#591038]" />
              <span>Пермь и край</span>
            </span>

            <h1 className="font-display font-bold text-[#15120E] text-[34px] leading-[1.1] sm:text-5xl lg:text-[54px] lg:leading-[1.08] tracking-tight">
              Интерьерные решения, кухни и шкафы <span className="text-[#591038]">на заказ</span>
            </h1>

            <p className="mt-5 text-[17px] sm:text-lg text-[#15120E]/65 max-w-xl leading-relaxed">
              Полный цикл: замер, 3D-проект, производство, монтаж. Под чёткой ответственностью MEBLAB — без потери качества между этапами.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              {/* Главная CTA-кнопка ведёт в Telegram. */}
              <a
                href={TELEGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-[#591038] text-white font-semibold hover:bg-[#70164A] transition-all shadow-[0_18px_40px_-22px_rgba(89,16,56,0.55)]"
              >
                Получить бесплатный проект
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>



            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4 w-full max-w-md">
              {/* Три быстрых преимущества под кнопкой. */}
              {[
                { v: "0 ₽", t: "замер" },
                { v: "24 ч", t: "3D-рендер" },
                { v: "12 мес", t: "гарантия" },
              ].map((s) => (
                <div key={s.t} className="rounded-2xl bg-white/80 backdrop-blur px-4 py-3 text-center border border-[#E8E4DA] shadow-[0_10px_34px_-28px_rgba(89,16,56,0.4)]">
                  <div className="font-display font-bold text-[#591038] text-lg sm:text-xl">{s.v}</div>
                  <div className="text-xs text-[#15120E]/55 mt-0.5">{s.t}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          {/* Коллаж проектов справа на десктопе и ниже текста на мобильных. */}
          <div className="grid grid-cols-5 grid-rows-6 gap-3 sm:gap-4 h-[420px] sm:h-[520px]">
            <div className="col-span-3 row-span-4 rounded-[20px] overflow-hidden shadow-[0_20px_50px_-20px_rgba(89,16,56,0.35)]">
              <img src={img("kitchen-1.jpg")} alt="Кухня" className="w-full h-full object-cover" loading="eager" />
            </div>
            <div className="col-span-2 row-span-3 rounded-[20px] overflow-hidden shadow-[0_20px_50px_-20px_rgba(89,16,56,0.3)]">
              <img src={img("wardrobe-1.jpg")} alt="Шкаф" className="w-full h-full object-cover" loading="eager" />
            </div>
            <div className="col-span-2 row-span-3 rounded-[20px] overflow-hidden shadow-[0_20px_50px_-20px_rgba(89,16,56,0.3)]">
              <img src={img("kitchen-3.jpg")} alt="Кухня" className="w-full h-full object-cover" loading="eager" />
            </div>
            <div className="col-span-3 row-span-2 rounded-[20px] overflow-hidden shadow-[0_20px_50px_-20px_rgba(89,16,56,0.3)]">
              <img src={img("kitchen-2.jpg")} alt="Кухня" className="w-full h-full object-cover" loading="eager" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Локальный хелпер для картинок первого экрана.
const img = (n: string) => `/images/${n}`;
