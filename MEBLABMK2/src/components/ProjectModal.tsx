import { useEffect } from "react";
import { Project, TELEGRAM } from "../data";

// Модальное окно портфолио: показывает крупное фото и кнопку связи.
export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  // Закрываем модалку по клавише Escape.
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[#15120E]/70 backdrop-blur-sm" />
      <div
        className="relative z-10 flex flex-col w-full max-w-3xl max-h-[92vh] bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 w-10 h-10 rounded-full bg-white/95 text-[#15120E] grid place-items-center hover:bg-[#591038] hover:text-white transition-colors shadow-md"
          aria-label="Закрыть"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        {/* Контент модалки: фото, название и дополнительные изображения, если они есть. */}
        <div className="overflow-y-auto">
          <div className="aspect-[16/10] bg-[#F8F7F0]">
            <img src={project.gallery[0]} alt={project.title} className="w-full h-full object-cover" />
          </div>

          <div className="p-6 sm:p-8">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#15120E] leading-tight">
              {project.title}
            </h3>

            {project.gallery.length > 1 && (
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {project.gallery.slice(1).map((src, i) => (
                  <div key={i} className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#F8F7F0]">
                    <img src={src} alt={`${project.title} ${i + 2}`} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                ))}
              </div>
            )}

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a
                href={TELEGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#591038] text-white font-semibold hover:bg-[#70164A] transition-colors"
              >
                Хочу так же → Telegram
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9.04 15.47 8.9 19.2c.4 0 .57-.17.78-.38l1.87-1.8 3.9 2.85c.72.4 1.24.19 1.43-.67l2.6-12.2c.26-1.12-.4-1.56-1.04-1.3L3.7 10.3c-1.1.43-1.08 1.04-.19 1.32l4.08 1.27 9.5-5.98c.45-.29.86-.13.52.18" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
