import { TELEGRAM, PHONE_DISPLAY, PHONE_TEL } from "../data";

// Подвал сайта: короткое описание, навигация и контактные ссылки.
export function Footer() {
  return (
    <footer className="border-t border-[#E8E4DA] bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 md:items-start md:justify-between">
          <div className="max-w-sm">
            {/* Логотип и описание мастерской. */}
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-[12px] bg-[#591038] text-white grid place-items-center font-display font-bold">
                M
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-display font-bold text-[17px] text-[#15120E] tracking-tight">MEBLAB</span>
                <span className="text-[11px] text-[#591038] leading-none mt-0.5">мастерская мебели</span>
              </div>
            </div>
            <p className="text-sm text-[#15120E]/60 leading-relaxed">
              Корпусная мебель на заказ в Перми. Полный цикл: замер, 3D-проект, производство, монтаж.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 gap-8">
            <div>
              {/* Дублирующая навигация по секциям. */}
              <div className="text-xs uppercase tracking-wider text-[#591038]/70 font-medium mb-3">Навигация</div>
              <ul className="space-y-2 text-sm">
                <li><a href="#portfolio" className="text-[#15120E]/75 hover:text-[#591038]">Портфолио</a></li>
                <li><a href="#render" className="text-[#15120E]/75 hover:text-[#591038]">3D-рендер</a></li>
                <li><a href="#advantages" className="text-[#15120E]/75 hover:text-[#591038]">Преимущества</a></li>
                <li><a href="#steps" className="text-[#15120E]/75 hover:text-[#591038]">Этапы</a></li>
                <li><a href="#contacts" className="text-[#15120E]/75 hover:text-[#591038]">Контакты</a></li>
              </ul>
            </div>
            <div>
              {/* Контакты: Telegram открывается в новой вкладке, телефон запускает звонок. */}
              <div className="text-xs uppercase tracking-wider text-[#591038]/70 font-medium mb-3">Контакты</div>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="text-[#15120E]/80 hover:text-[#591038] inline-flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M9.04 15.47 8.9 19.2c.4 0 .57-.17.78-.38l1.87-1.8 3.9 2.85c.72.4 1.24.19 1.43-.67l2.6-12.2c.26-1.12-.4-1.56-1.04-1.3L3.7 10.3c-1.1.43-1.08 1.04-.19 1.32l4.08 1.27 9.5-5.98c.45-.29.86-.13.52.18" /></svg>
                    @MEBLABPERM
                  </a>
                </li>
                <li>
                  <a href={PHONE_TEL} className="text-[#15120E]/80 hover:text-[#591038] inline-flex items-center gap-2">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li className="text-[#15120E]/60">Пермь и Пермский край</li>
                <li className="text-[#15120E]/60">Гарантия 12 месяцев</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#E8E4DA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-[#15120E]/45">© {new Date().getFullYear()} MEBLAB. Все права защищены.</p>
          <p className="text-xs text-[#15120E]/45">Договор ИП · Персональные данные защищены</p>
        </div>
      </div>
    </footer>
  );
}
