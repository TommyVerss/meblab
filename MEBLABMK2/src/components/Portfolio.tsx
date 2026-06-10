import { useState } from "react";
import { liveProjects, designProjects, Project, ProjectCategory } from "../data";
import { ProjectModal } from "./ProjectModal";
import { Reveal } from "./Reveal";

// Портфолио: две вкладки (живые работы / дизайн-проекты), фильтры и карточки.
type Tab = "live" | "design";
type Category = "all" | ProjectCategory;

const categories: { id: Category; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "kitchen", label: "Кухни" },
  { id: "closet", label: "Шкафы" },
  { id: "wardrobe", label: "Гардеробные" },
];

// Человекочитаемые названия категорий для бейджей и заголовков.
const catTitle: Record<ProjectCategory, string> = {
  kitchen: "Кухни",
  closet: "Шкафы",
  wardrobe: "Гардеробные",
  systems: "Системы хранения",
};

// Фильтрует список карточек по выбранной категории.
function filterByCat(list: Project[], cat: Category): Project[] {
  if (cat === "all") return list;
  return list.filter((p) => p.category === cat);
}

// Карточка для объектов, которые ещё находятся в работе и пока без фото.
function PlaceholderCard({ title }: { title: string }) {
  return (
    <div className="rounded-[16px] overflow-hidden bg-[#F8F7F0] border-2 border-dashed border-[#591038]/40 aspect-[4/3] flex flex-col items-center justify-center text-center px-6 hover:border-[#591038] transition-colors">
      <div className="w-16 h-16 rounded-full bg-[#591038]/15 grid place-items-center mb-4">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#591038" strokeWidth="1.5" strokeLinecap="round">
          <path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      </div>
      <div className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#591038] text-white px-3 py-1.5 rounded-full mb-3">
        В работе
      </div>
      <h4 className="font-display font-semibold text-[15px] text-[#15120E] leading-tight max-w-[220px]">
        {title}
      </h4>
    </div>
  );
}

export function Portfolio() {
  // tab переключает раздел, cat переключает категорию, active открывает модальное окно.
  const [tab, setTab] = useState<Tab>("live");
  const [cat, setCat] = useState<Category>("all");
  const [active, setActive] = useState<Project | null>(null);

  const list = tab === "live" ? liveProjects : designProjects;
  const visibleList = list.filter((project) => project.category !== "systems");
  const filtered = filterByCat(visibleList, cat);

  return (
    <section id="portfolio" className="py-16 sm:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs uppercase tracking-[0.2em] text-[#591038]/70 font-medium mb-2">Портфолио</div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#15120E] tracking-tight leading-[1.1]">
              Посмотрите, что мы делаем
            </h2>
            <p className="mt-4 text-[15px] text-[#15120E]/60 max-w-lg mx-auto">
              Два раздела: уже живущие у клиентов интерьеры и визуализации проектов, которые могут вам подойти.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="flex flex-col sm:flex-row items-center sm:items-end justify-between gap-5 mb-8">
            {/* Переключатель разделов портфолио. */}
            <div className="inline-flex rounded-full bg-[#F8F7F0] border border-[#E8E4DA] p-1.5 gap-1">
              <button
                onClick={() => { setTab("live"); setCat("all"); }}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition ${
                  tab === "live" ? "bg-white text-[#15120E] shadow-sm" : "text-[#15120E]/60 hover:text-[#15120E]"
                }`}
              >
                Живые работы
              </button>
              <button
                onClick={() => { setTab("design"); setCat("all"); }}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-sm font-medium transition ${
                  tab === "design" ? "bg-white text-[#15120E] shadow-sm" : "text-[#15120E]/60 hover:text-[#15120E]"
                }`}
              >
                Дизайн-проекты
              </button>
            </div>

            <div className="w-full sm:w-auto -mx-5 sm:mx-0 px-5 sm:px-0">
              {/* Фильтры категорий; на мобильных прокручиваются горизонтально. */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar sm:flex-wrap sm:justify-end pb-1 sm:pb-0">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCat(c.id)}
                    className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                      cat === c.id
                        ? "bg-[#591038] text-white"
                        : "bg-white border border-[#E8E4DA] text-[#15120E]/70 hover:border-[#591038] hover:text-[#15120E]"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="mb-6">
            <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#15120E]">
              {tab === "live" ? "Работы, которые уже живут у клиентов" : "Дизайн-проекты (визуализация)"}
              {cat !== "all" && <span className="text-[#15120E]/40"> · {catTitle[cat as ProjectCategory]}</span>}
            </h3>
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <div className="py-16 text-center text-[#15120E]/50 rounded-2xl bg-[#F8F7F0]/50 border border-dashed border-[#E8E4DA]">
            В этой категории пока нет работ. Выберите другую.
          </div>
        ) : (
          /* Сетка карточек портфолио. */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i, 6) * 40}>
                {p.inProgress ? (
                  <PlaceholderCard title={p.title} />
                ) : (
                  <article
                    onClick={() => setActive(p)}
                    className="group cursor-pointer rounded-[16px] overflow-hidden bg-white border border-[#E8E4DA]/70 shadow-[0_2px_8px_rgba(89,16,56,0.08)] hover:shadow-[0_18px_40px_-20px_rgba(89,16,56,0.25)] transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#F8F7F0]">
                      <img
                        src={p.cover}
                        alt={p.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#15120E]/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/15 backdrop-blur px-3 py-1.5 rounded-full">
                          {tab === "live" ? "Живой проект" : "Визуализация"}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold bg-[#591038] text-white px-3 py-1.5 rounded-full">
                          Открыть
                        </span>
                      </div>
                      <div className="absolute top-3 left-3">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/90 backdrop-blur text-[#15120E] px-2.5 py-1 rounded-full">
                          {catTitle[p.category]}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h4 className="font-display font-semibold text-[17px] text-[#15120E] leading-tight">
                        {p.title}
                      </h4>
                    </div>
                  </article>
                )}
              </Reveal>
            ))}
          </div>
        )}
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />

      {/* Примечание по срокам изготовления. */}
      <Reveal>
        <div className="mt-8 flex justify-center">
          <p className="text-sm text-[#15120E]/45 italic text-center sm:text-left">
            Сроки изготовления каждого изделия индивидуальны и рассчитываются при согласовании проекта
          </p>
        </div>
      </Reveal>
    </section>
  );
}
