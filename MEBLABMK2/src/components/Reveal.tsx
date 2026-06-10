import { useEffect, useRef, useState, type ReactNode } from "react";

// Компонент Reveal добавляет плавное появление элементов при скролле.
interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = "", delay = 0 }: Props) {
  // ref нужен, чтобы IntersectionObserver понимал, какой элемент отслеживать.
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  // Когда блок попал в область видимости, включаем CSS-класс .in.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setTimeout(() => setShown(true), delay);
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`reveal ${shown ? "in" : ""} ${className}`}>
      {children}
    </div>
  );
}
