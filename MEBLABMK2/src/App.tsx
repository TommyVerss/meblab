import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Portfolio } from "./components/Portfolio";
import { Render } from "./components/Render";
import { Advantages } from "./components/Advantages";
import { Steps } from "./components/Steps";
import { Contacts } from "./components/Contacts";
import { Footer } from "./components/Footer";

// Главная структура лендинга: здесь задаётся порядок всех секций страницы.
export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#15120E]">
      <Header />
      <main>
        {/* Первый экран с оффером и визуальным блоком. */}
        <Hero />
        {/* Портфолио с фильтрами и модальным просмотром. */}
        <Portfolio />
        {/* Блок про 3D-рендер по фото. */}
        <Render />
        {/* Преимущества MEBLAB. */}
        <Advantages />
        {/* Этапы работы от заявки до монтажа. */}
        <Steps />
        {/* Ответственность, CTA и команда. */}
        <Contacts />
      </main>
      {/* Подвал с навигацией и контактами. */}
      <Footer />
    </div>
  );
}
