import Icon from "@/components/ui/icon";

export default function Header() {
  return (
    <header className="bg-secondary text-white py-4 px-6 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Icon name="Home" className="text-primary" size={32} />
          <h1 className="text-2xl font-bold">ОкнаСервис</h1>
        </div>
        <nav className="hidden md:flex gap-6">
          <a href="#services" className="hover:text-primary transition">Услуги</a>
          <a href="#prices" className="hover:text-primary transition">Цены</a>
          <a href="#problems" className="hover:text-primary transition">Проблемы</a>
          <a href="#faq" className="hover:text-primary transition">Вопросы</a>
          <a href="#contact" className="hover:text-primary transition">Контакты</a>
        </nav>
        <div className="flex items-center gap-3">
          <Icon name="Phone" size={20} className="text-primary" />
          <span className="font-semibold">+7 (999) 123-45-67</span>
        </div>
      </div>
    </header>
  );
}
