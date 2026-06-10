import { TELEGRAM, PHONE_DISPLAY, PHONE_TEL, img } from "../data";
import { Reveal } from "./Reveal";

// Блок ответственности, финальный CTA и карточки команды MEBLAB.

const stages = [
  { n: "01", title: "Замер", desc: "Приезжаем, измеряем, обсуждаем задачу" },
  { n: "02", title: "Проект", desc: "3D-визуализация и спецификация" },
  { n: "03", title: "Производство", desc: "Изготовление на собственной базе" },
  { n: "04", title: "Монтаж", desc: "Аккуратная сборка на месте" },
  { n: "05", title: "Контроль", desc: "Проверка чек-листом по этапам" },
  { n: "06", title: "Гарантия", desc: "24 месяца поддержки после сдачи" },
];

export function Contacts() {
  return (
    <section id="contacts" className="py-16 sm:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Круговая схема ответственности по этапам проекта. */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs uppercase tracking-[0.2em] text-[#591038]/70 font-medium mb-2">Ответственность</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#15120E] tracking-tight leading-[1.1]">
              Контроль всех этапов под чёткой ответственностью MEBLAB
            </h2>
            <p className="mt-4 text-[15px] text-[#15120E]/60">
              Каждый шаг работы — под единым контролем. Без передачи между подрядчиками, без потери качества.
            </p>
          </div>
        </Reveal>

        {/* Финальный призыв связаться с командой. */}
        <Reveal>
          <div className="relative rounded-3xl bg-white border border-[#E8E4DA] shadow-[0_18px_60px_-42px_rgba(89,16,56,0.4)] p-6 sm:p-10 overflow-hidden">
            <div className="relative flex items-center justify-center py-14">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[220px] h-[220px] rounded-full border-2 border-dashed border-[#591038]/35 sm:w-[260px] sm:h-[260px] md:w-[320px] md:h-[320px]" />
              </div>
              <div className="relative z-10 w-32 h-32 sm:w-36 sm:h-36 rounded-full bg-[#591038] text-white grid place-items-center shadow-xl">
                <div className="text-center">
                  <div className="font-display font-bold text-lg sm:text-xl leading-none">MEBLAB</div>
                  <div className="text-[10px] uppercase tracking-widest opacity-90 mt-1">ответственность</div>
                </div>
              </div>

              <div className="hidden md:block absolute inset-0">
                {stages.map((s, i) => {
                  const angle = (i / stages.length) * Math.PI * 2 - Math.PI / 2;
                  const r = 42;
                  const x = 50 + Math.cos(angle) * r;
                  const y = 50 + Math.sin(angle) * r;
                  return (
                    <div
                      key={s.n}
                      className="absolute w-16 h-16 rounded-2xl bg-white shadow-lg border border-[#591038]/25 grid place-items-center font-display font-bold text-[#591038] text-sm hover:bg-[#591038] hover:text-white transition-colors"
                      style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                      title={s.title}
                    >
                      {s.n}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {stages.map((s, i) => (
                <div
                  key={s.n}
                  className="group relative rounded-2xl bg-[#F8F7F0] border border-[#E8E4DA] p-5 hover:border-[#591038]/50 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-[#591038] text-white grid place-items-center font-display font-bold">
                      {s.n}
                    </div>
                    <div className="flex-1">
                      <div className="font-display font-semibold text-[#15120E]">{s.title}</div>
                      <div className="text-sm text-[#15120E]/60 mt-1">{s.desc}</div>
                    </div>
                    {i < stages.length - 1 && (
                      <svg className="hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 text-[#591038]/50" width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-10 rounded-3xl bg-[#591038] text-white p-8 sm:p-12 text-center shadow-[0_24px_70px_-36px_rgba(89,16,56,0.65)]">
            <h3 className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl tracking-tight leading-tight">
              Готовы обсудить ваш проект?
            </h3>
            <p className="mt-3 text-white/85 max-w-xl mx-auto">
              Напишите в Telegram — ответим в течение часа. Замер и проект бесплатно.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center items-center">
              <a
                href={TELEGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-white text-[#591038] font-semibold hover:bg-[#F8F7F0] transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M9.04 15.47 8.9 19.2c.4 0 .57-.17.78-.38l1.87-1.8 3.9 2.85c.72.4 1.24.19 1.43-.67l2.6-12.2c.26-1.12-.4-1.56-1.04-1.3L3.7 10.3c-1.1.43-1.08 1.04-.19 1.32l4.08 1.27 9.5-5.98c.45-.29.86-.13.52.18" /></svg>
                Написать @MEBLABPERM
              </a>
              <a
                href={PHONE_TEL}
                className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl border border-white/40 text-white font-semibold hover:border-white hover:bg-white/10 transition-colors"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {PHONE_DISPLAY}
              </a>
            </div>
            <p className="mt-5 text-xs text-white/80">
              MEBLAB · мастерская мебели · Пермь и Пермский край · Гарантия 12 месяцев
            </p>
          </div>
        </Reveal>

        {/* Команда MEBLAB: фото лежат в public/images/memberteam*.svg и их можно заменить своими. */}
        <Reveal>
          <div className="mt-12">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#15120E] text-center tracking-tight">
              Команда MEBLAB
            </h3>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-3xl mx-auto">
              {[
                { name: "Максим", role: "CEO", photo: "Maksik.png" },
                { name: "Константин", role: "Локомотив", photo: "kostya.png" },
                { name: "Антон", role: "Сенсей", photo: "Antoha.png" },
              ].map((m) => (
                <div key={m.name} className="flex flex-col items-center text-center group">
                  <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 border-[#E8E4DA] shadow-[0_10px_30px_-10px_rgba(89,16,56,0.2)] mb-4 group-hover:border-[#591038]/40 transition-colors">
                    <img
                      src={img(m.photo)}
                      alt={m.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="font-display font-semibold text-lg text-[#15120E]">{m.name}</div>
                  <div className="text-sm text-[#15120E]/55">{m.role}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
