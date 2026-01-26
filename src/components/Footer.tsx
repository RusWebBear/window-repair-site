import Icon from "@/components/ui/icon";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Icon name="Home" className="text-primary" size={28} />
              <h3 className="text-xl font-bold">ОкнаСервис</h3>
            </div>
            <p className="text-gray-300">
              Профессиональный ремонт и обслуживание окон и дверей ПВХ по фиксированным ценам
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Услуги</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Ремонт окон ПВХ</li>
              <li>Ремонт дверей ПВХ</li>
              <li>Установка жалюзи</li>
              <li>Рулонные шторы</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Информация</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#about" className="hover:text-primary transition">О компании</a></li>
              <li><a href="#prices" className="hover:text-primary transition">Цены</a></li>
              <li><a href="#gallery" className="hover:text-primary transition">Наши работы</a></li>
              <li><a href="#contact" className="hover:text-primary transition">Контакты</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Контакты</h4>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-center gap-2">
                <Icon name="Phone" size={16} />
                +7 (999) 123-45-67
              </li>
              <li className="flex items-center gap-2">
                <Icon name="Mail" size={16} />
                info@oknaservice.ru
              </li>
              <li className="flex items-center gap-2">
                <Icon name="MapPin" size={16} />
                г. Москва
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-6 md:mt-8 pt-6 md:pt-8 text-center text-gray-300 text-sm md:text-base">
          <p>&copy; 2026 ОкнаСервис. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}