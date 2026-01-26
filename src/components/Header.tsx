import { useState } from "react";
import Icon from "@/components/ui/icon";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-secondary text-white py-3 px-4 md:py-4 md:px-6 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Icon name="Home" className="text-primary" size={28} />
          <h1 className="text-xl md:text-2xl font-bold">ОкнаСервис</h1>
        </div>
        <nav className="hidden lg:flex gap-6">
          <a href="#services" className="hover:text-primary transition">Услуги</a>
          <a href="#prices" className="hover:text-primary transition">Цены</a>
          <a href="#problems" className="hover:text-primary transition">Проблемы</a>
          <a href="#faq" className="hover:text-primary transition">Вопросы</a>
          <a href="#contact" className="hover:text-primary transition">Контакты</a>
        </nav>
        <div className="hidden md:flex items-center gap-2 md:gap-3">
          <Icon name="Phone" size={18} className="text-primary" />
          <a href="tel:+79991234567" className="font-semibold text-sm md:text-base hover:text-primary transition">+7 (999) 123-45-67</a>
        </div>
        <div className="flex items-center gap-2">
          <a href="tel:+79991234567" className="md:hidden">
            <Button size="sm" className="bg-primary hover:bg-orange-700">
              <Icon name="Phone" size={16} />
            </Button>
          </a>
          <Button 
            variant="ghost" 
            size="sm" 
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Icon name={isMenuOpen ? "X" : "Menu"} size={24} />
          </Button>
        </div>
      </div>
      {isMenuOpen && (
        <nav className="lg:hidden mt-4 pb-4 border-t border-gray-700 pt-4">
          <div className="flex flex-col gap-3 container mx-auto">
            <a href="#services" className="hover:text-primary transition py-2" onClick={() => setIsMenuOpen(false)}>Услуги</a>
            <a href="#prices" className="hover:text-primary transition py-2" onClick={() => setIsMenuOpen(false)}>Цены</a>
            <a href="#problems" className="hover:text-primary transition py-2" onClick={() => setIsMenuOpen(false)}>Проблемы</a>
            <a href="#faq" className="hover:text-primary transition py-2" onClick={() => setIsMenuOpen(false)}>Вопросы</a>
            <a href="#contact" className="hover:text-primary transition py-2" onClick={() => setIsMenuOpen(false)}>Контакты</a>
          </div>
        </nav>
      )}
    </header>
  );
}