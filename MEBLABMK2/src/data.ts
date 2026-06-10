export type ProjectCategory = "kitchen" | "closet" | "wardrobe" | "systems";

// Тип одной карточки портфолио: название, категория, фото и признак "в работе".
export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  cover: string;
  gallery: string[];
  inProgress?: boolean;
}

// Хелпер для короткого подключения картинок из папки public/images.
export const img = (name: string) => `/images/${name}`;

// ==================== ЖИВЫЕ РАБОТЫ ====================
// Карточки реальных объектов. Порядок карточек важен: он соответствует ТЗ.
export const liveProjects: Project[] = [
  // КУХНИ (8, 1 в работе)
  { id: "lk1", category: "kitchen", title: "КУХНЯ + КЕРАМОГРАНИТ ЖК ПОГОДА", cover: img("kitchen-ceramogranit.jpg"), gallery: [img("kitchen-ceramogranit.jpg")] },
  { id: "lk2", category: "kitchen", title: "КУХНЯ БЮДЖЕТ ЖК ПОГОДА", cover: img("kitchen-budget.jpg"), gallery: [img("kitchen-budget.jpg")] },
  { id: "lk3", category: "kitchen", title: "КУХНЯ 2 ЦВЕТА СЕРЕБРИСТАЯ 5", cover: img("kitchen-two-colors.jpg"), gallery: [img("kitchen-two-colors.jpg")] },
  { id: "lk4", category: "kitchen", title: "КУХНЯ ЖК ПОГОДА", cover: img("kitchen-1.jpg"), gallery: [img("kitchen-1.jpg")] },
  { id: "lk5", category: "kitchen", title: "КУХНЯ + ФАРТУК МДФ", cover: img("kitchen-2.jpg"), gallery: [img("kitchen-2.jpg")] },
  { id: "lk6", category: "kitchen", title: "КУХНЯ В РАБОТЕ", cover: "", gallery: [], inProgress: true },
  { id: "lk7", category: "kitchen", title: "КУХНЯ В РАБОТЕ", cover: "", gallery: [], inProgress: true },
  { id: "lk8", category: "kitchen", title: "КУХНЯ В РАБОТЕ", cover: "", gallery: [], inProgress: true },

  // ШКАФЫ (6, 1 в работе)
  { id: "lc1", category: "closet", title: "ПРИХОЖАЯ СЕРЕБРИСТАЯ 5", cover: img("hallway.jpg"), gallery: [img("hallway.jpg")] },
  { id: "lc2", category: "closet", title: "ПРИХОЖАЯ ЖК ПОГОДА", cover: img("shkaf-1.jpg"), gallery: [img("shkaf-1.jpg")] },
  { id: "lc3", category: "closet", title: "ШКАФ С НИШЕЙ ПОД МОРОЗИЛЬНИК", cover: img("shkaf-3.jpg"), gallery: [img("shkaf-3.jpg")] },
  { id: "lc4", category: "closet", title: "ПРИХОЖАЯ ЖК ПОГОДА", cover: img("shkaf-4"), gallery: [img("shkaf-4")] },
  { id: "lc5", category: "closet", title: "ШКАФ В НИШУ ЖК ПОГОДА", cover: img("shkaf.jpg"), gallery: [img("shkaf.jpg")] },
  { id: "lc6", category: "closet", title: "В РАБОТЕ", cover: "", gallery: [], inProgress: true },

  // ГАРДЕРОБНЫЕ (2, обе в работе)
  { id: "lw1", category: "wardrobe", title: "ГАРДЕРОБНАЯ В РАБОТЕ", cover: "", gallery: [], inProgress: true },
  { id: "lw2", category: "wardrobe", title: "ГАРДЕРОБНАЯ В РАБОТЕ", cover: "", gallery: [], inProgress: true },

  // СИСТЕМЫ ХРАНЕНИЯ (1, в работе)
  { id: "ls1", category: "systems", title: "СИСТЕМА ХРАНЕНИЯ В РАБОТЕ", cover: "", gallery: [], inProgress: true },
];

// ==================== ДИЗАЙН-ПРОЕКТЫ ====================
// Карточки визуализаций. Описаний нет намеренно: на сайте показываются только названия.
export const designProjects: Project[] = [
  // КУХНИ (10)
  { id: "dk1", category: "kitchen", title: "Кухня в стиле тёплый минимализм с натуральным деревом", cover: img("renderkitchen1"), gallery: [img("renderkitchen1")] },
  { id: "dk2", category: "kitchen", title: "Кухня в стиле современная неоклассика с рифлёными фасадами", cover: img("renderkitchen2.jpg"), gallery: [img("renderkitchen2.jpg")] },
  { id: "dk3", category: "kitchen", title: "Кухня в стиле современный soft-minimalism", cover: img("renderkitchen3.jpg"), gallery: [img("renderkitchen3.jpg")] },
  { id: "dk4", category: "kitchen", title: "Кухня в стиле тёмный contemporary luxury", cover: img("renderkitchen4.jpg"), gallery: [img("renderkitchen4.jpg")] },
  { id: "dk5", category: "kitchen", title: "Кухня в стиле органический минимализм", cover: img("renderkitchen5.jpg"), gallery: [img("renderkitchen5.jpg")] },
  { id: "dk6", category: "kitchen", title: "Кухня в стиле современная неоклассика Soft Luxe", cover: img("renderkitchen6.jpg"), gallery: [img("renderkitchen6.jpg")] },
  { id: "dk7", category: "kitchen", title: "Кухня в стиле Dark Organic", cover: img("renderkitchen7.jpg"), gallery: [img("renderkitchen7.jpg")] },
  { id: "dk8", category: "kitchen", title: "Кухня в стиле Natural Contemporary", cover: img("kitchenrender8.jpg"), gallery: [img("kitchenrender8.jpg")] },
  { id: "dk9", category: "kitchen", title: "Кухня в стиле Nordic Olive", cover: img("renderkitchen9.jpg"), gallery: [img("renderkitchen9.jpg")] },
  { id: "dk10", category: "kitchen", title: "Кухня в стиле Nordic Blue", cover: img("renderkitchen10.jpg"), gallery: [img("renderkitchen10.jpg")] },

  // ШКАФЫ (10)
  { id: "dc1", category: "closet", title: "Шкаф в прихожую", cover: img("shkafrender1.jpg"), gallery: [img("shkafrender1.jpg")] },
  { id: "dc2", category: "closet", title: "Шкаф с нишей", cover: img("shkafrender2.jpg"), gallery: [img("shkafrender2.jpg")] },
  { id: "dc3", category: "closet", title: "Встроенный шкаф в спальню", cover: img("skafrender3.jpg"), gallery: [img("skafrender3.jpg")] },
  { id: "dc4", category: "closet", title: "Встроенный шкаф ", cover: img("skafrender4.jpg"), gallery: [img("skafrender4.jpg")] },
  { id: "dc5", category: "closet", title: "Гардеробная", cover: img("garderobrender2.jpg"), gallery: [img("garderobrender2.jpg")] },
  { id: "dc6", category: "closet", title: "Шкаф-стенка в гостиную", cover: img("shkafrender6.jpg"), gallery: [img("shkafrender6.jpg")] },
  { id: "dc7", category: "closet", title: "Прихожая с зеркалом", cover: img("shkafrender7.jpg"), gallery: [img("shkafrender7.jpg")] },
  { id: "dc8", category: "closet", title: "Гардеробная", cover: img("garderobrender1.jpg"), gallery: [img("garderobrender1.jpg")] },
  { id: "dc9", category: "closet", title: "Шкаф с системой умного хранения", cover: img("garderobrender3.jpg"), gallery: [img("garderobrender3.jpg")] },
  { id: "dc10", category: "closet", title: "Встроенный шкаф", cover: img("shkafrender10.jpg"), gallery: [img("shkafrender10.jpg")] },

  // ГАРДЕРОБНЫЕ (10)
  { id: "dw1", category: "wardrobe", title: "Гардеробная с островом", cover: img("shkafrender9.jpg"), gallery: [img("shkafrender9.jpg")] },
  { id: "dw2", category: "wardrobe", title: "Проходная гардеробная", cover: img("shkafrender8.jpg"), gallery: [img("shkafrender8.jpg")] },
  { id: "dw3", category: "wardrobe", title: "Гардеробная в мансарде", cover: img("garderobrender4.jpg"), gallery: [img("garderobrender4.jpg")] },
  { id: "dw4", category: "wardrobe", title: "Мини-гардеробная 2,5 м²", cover: img("garderobrender5.jpg"), gallery: [img("garderobrender5.jpg")] },
  { id: "dw5", category: "wardrobe", title: "Гардеробная с пуфом", cover: img("garderobrender6.jpg"), gallery: [img("garderobrender6.jpg")] },
  { id: "dw6", category: "wardrobe", title: "П-образная гардеробная", cover: img("garderobrender7.jpg"), gallery: [img("garderobrender7.jpg")] },
  { id: "dw7", category: "wardrobe", title: "Гардеробная с вращающейся штангой", cover: img("garderobrender8.jpg"), gallery: [img("garderobrender8.jpg")] },
  { id: "dw8", category: "wardrobe", title: "Гардеробная с зоной ухода", cover: img("garderobrender9.jpg"), gallery: [img("garderobrender9.jpg")] },
  { id: "dw9", category: "wardrobe", title: "Гардеробная для двоих", cover: img("garderobrender2.jpg"), gallery: [img("garderobrender2.jpg")] },
  { id: "dw10", category: "wardrobe", title: "Гардеробная с сейфом", cover: img("garderobrender1"), gallery: [img("garderobrender1")] },

  // СИСТЕМЫ ХРАНЕНИЯ (10)
  { id: "ds1", category: "systems", title: "Модульные полки в гостиную", cover: img("kitchen-ceramogranit.jpg"), gallery: [img("kitchen-ceramogranit.jpg")] },
  { id: "ds2", category: "systems", title: "Настенные модули в спальню", cover: img("kitchen-budget.jpg"), gallery: [img("kitchen-budget.jpg")] },
  { id: "ds3", category: "systems", title: "Система хранения в прихожей", cover: img("kitchen-two-colors.jpg"), gallery: [img("kitchen-two-colors.jpg")] },
  { id: "ds4", category: "systems", title: "Детская система хранения", cover: img("kitchen-1.jpg"), gallery: [img("kitchen-1.jpg")] },
  { id: "ds5", category: "systems", title: "Книжный стеллаж-перегородка", cover: img("kitchen-2.jpg"), gallery: [img("kitchen-2.jpg")] },
  { id: "ds6", category: "systems", title: "Открытые полки в ванной", cover: img("kitchen-3.jpg"), gallery: [img("kitchen-3.jpg")] },
  { id: "ds7", category: "systems", title: "Подвесная консоль в коридоре", cover: img("hallway.jpg"), gallery: [img("hallway.jpg")] },
  { id: "ds8", category: "systems", title: "Панельная система с крючками", cover: img("wardrobe-1.jpg"), gallery: [img("wardrobe-1.jpg")] },
  { id: "ds9", category: "systems", title: "Встроенная ниша-стеллаж", cover: img("wardrobe-2.jpg"), gallery: [img("wardrobe-2.jpg")] },
  { id: "ds10", category: "systems", title: "Модульная система для балкона", cover: img("garage.jpg"), gallery: [img("garage.jpg")] },
];

// Контакты используются в кнопках Telegram и телефонных ссылках по всему сайту.
export const TELEGRAM = "https://t.me/MEBLABPERM";
export const PHONE_DISPLAY = "tel:+79221106652";
export const PHONE_TEL = "tel:+79221106652";
export const WARRANTY = "12 месяцев";
