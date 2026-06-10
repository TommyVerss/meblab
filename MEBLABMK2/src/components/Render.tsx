import { TELEGRAM } from "../data";
import { Reveal } from "./Reveal";

// Блок 3D-проекта: объясняет бесплатный рендер по фото и ведёт в Telegram.
const img = (n: string) => `/images/${n}`;

export function Render() {
  return (
    <section id="render" className="py-16 sm:py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-14 items-center">
          <Reveal className="lg:col-span-3">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-[#591038]/70 font-medium mb-2">3D-проект</div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#15120E] tracking-tight leading-[1.1] max-w-3xl">
                Пришлите фото — получите 3D-рендер за 24 часа
              </h2>
              <p className="mt-4 text-[15px] sm:text-base text-[#15120E]/60 max-w-xl leading-relaxed">
                Сфотографируйте помещение или пришлите скриншот из Pinterest. Уже через сутки увидите, как будет выглядеть ваша мебель — до начала любых работ.
              </p>

              <div className="mt-5 rounded-2xl bg-[#F8F7F0] border-l-4 border-[#591038] p-5">
                {/* Ключевая мысль: не нужно отдельно платить дизайн-студии. */}
                <p className="text-[15px] text-[#15120E]/80 leading-relaxed">
                  <span className="font-semibold text-[#15120E]">Не нужно платить дизайнерской студии</span>, чтобы увидеть будущую мебель в своём интерьере. Мы делаем это бесплатно — прямо в рамках вашего проекта.
                </p>
              </div>

              <ul className="mt-6 space-y-3">
                {/* Список выгод блока 3D-визуализации. */}
                {[
                  "Рендер дистанционно — без выезда",
                  "Показываем 2–3 варианта дизайна",
                  "Правки по фасадам и фурнитуре — бесплатно",
                  "Затем выезжаем на бесплатный замер",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-[#15120E]/80">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-[#591038] grid place-items-center shrink-0">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    <span className="text-sm sm:text-[15px]">{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <a
                  href={TELEGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl bg-[#591038] text-white font-semibold hover:bg-[#70164A] transition-colors shadow-[0_18px_40px_-22px_rgba(89,16,56,0.55)]"
                >
                  Отправить фото в Telegram
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-2">
            {/* Иллюстрация справа: фото проекта и подпись о готовом рендере. */}
            <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_50px_-20px_rgba(89,16,56,0.35)]">
              <img src={img("kitchen-3.jpg")} alt="Пример рендера" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur rounded-2xl p-4 flex items-center gap-3 border border-[#E8E4DA]">
                <div className="w-9 h-9 rounded-xl bg-[#591038] text-white grid place-items-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                  </svg>
                </div>
                <div className="text-sm">
                  <div className="font-semibold text-[#15120E]">Готово: 3D-рендер</div>
                  <div className="text-[#15120E]/55 text-xs">Отправлен клиенту в Telegram</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
