import { TELEGRAM } from "../data";
import { Reveal } from "./Reveal";

// Этапы работы: порядок шагов от сообщения до готового монтажа.
const steps = [
  { n: "01", title: "Пишете в Telegram", text: "Опишите задачу или скиньте фото. Отвечаем в течение часа." },
  { n: "02", title: "Бесплатный замер и 3D-проект", text: "Выезжаем, всё измеряем и за 24 часа готовим 3D-визуализацию." },
  { n: "03", title: "Производство и доставка", text: "Подписываем договор, изготавливаем мебель и привозим к вам." },
  { n: "04", title: "Монтаж и результат", text: "Аккуратная сборка командой, проверка фурнитуры, уборка после установки." },
];

export function Steps() {
  return (
    <section id="steps" className="py-16 sm:py-20 scroll-mt-20 bg-[#F8F7F0]/55">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs uppercase tracking-[0.2em] text-[#591038]/70 font-medium mb-2">Этапы работы</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#15120E] tracking-tight leading-[1.1]">
              От первого сообщения — до готовой мебели
            </h2>
          </div>
        </Reveal>

        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Карточки этапов работы. */}
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="relative h-full bg-white border border-[#E8E4DA]/70 rounded-[16px] p-6 shadow-[0_2px_8px_rgba(89,16,56,0.05)] hover:shadow-[0_14px_32px_-18px_rgba(89,16,56,0.2)] transition-all duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display font-bold text-3xl text-[#591038]">{s.n}</span>
                  <span className="w-9 h-9 rounded-full bg-[#F8F7F0] text-[#591038] grid place-items-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg text-[#15120E] leading-snug">{s.title}</h3>
                <p className="mt-2 text-sm text-[#15120E]/65 leading-relaxed">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          {/* Кнопка начала работы ведёт в Telegram. */}
          <div className="mt-10 flex justify-center">
            <a
              href={TELEGRAM}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-[#591038] text-white font-medium hover:bg-[#70164A] transition-colors shadow-[0_18px_40px_-22px_rgba(89,16,56,0.55)]"
            >
              Начать с бесплатного замера
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
