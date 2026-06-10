import { Reveal } from "./Reveal";

// Список преимуществ: каждая запись превращается в карточку.
const items = [
  {
    title: "Эргономика и стиль",
    text: "Продумываем мелочи, которые важны в быту: удобные ящики, подсветку, расположение техники — чтобы каждый день было комфортно.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M3 12l2-6 6-2 6 2 2 6-2 6-6 2-6-2-2-6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: "Система контроля качества",
    text:
      "На каждом проекте работаем по чек-листам — от электрики до финальной регулировки. При замере клиент получает чек-лист на три цикла.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M7 9h10M7 13h10M7 17h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M16 16l2 2 3-3" stroke="#591038" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Рендер по фото за сутки",
    text: "Пришлите снимки комнаты. Через 24 часа увидите будущую мебель в 3D — и сможете согласовать все детали до начала работ.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <path d="M4 7h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="12" cy="13" r="4" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: "Один подрядчик",
    text: "Команда под руководством MEBLAB. Замер, договор, производство, монтаж — одна ответственность, без передачи между подрядчиками.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
        <circle cx="9" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M2.5 20c.5-4 3.5-6 6.5-6s6 2 6.5 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM21.5 20c-.4-3-2.3-5-4.5-5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function Advantages() {
  return (
    <section id="advantages" className="py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs uppercase tracking-[0.2em] text-[#591038]/70 font-medium mb-2">Почему MEBLAB</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#15120E] tracking-tight leading-[1.1]">
              Понятный процесс. Без сюрпризов.
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Карточки преимуществ MEBLAB. */}
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 80}>
              <div className="h-full rounded-[16px] bg-white border border-[#E8E4DA]/70 p-6 shadow-[0_2px_8px_rgba(89,16,56,0.06)] hover:shadow-[0_14px_32px_-18px_rgba(89,16,56,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#591038]/40">
                <div className="w-12 h-12 rounded-2xl bg-[#F8F7F0] text-[#591038] grid place-items-center mb-4">
                  {it.icon}
                </div>
                <h3 className="font-display font-semibold text-lg text-[#15120E] leading-snug">
                  {it.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#15120E]/65">{it.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
