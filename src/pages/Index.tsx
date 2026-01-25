import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Icon from "@/components/ui/icon";

export default function Index() {
  const services = [
    {
      icon: "Wrench",
      title: "Ремонт окон ПВХ",
      description: "Замена уплотнителя, регулировка, смазка фурнитуры",
      image: "https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/04f81f73-7858-4898-9ee0-98d01a983ea2.jpg"
    },
    {
      icon: "DoorOpen",
      title: "Ремонт дверей ПВХ",
      description: "Полное обслуживание и ремонт пластиковых дверей",
      image: "https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/1fbe81a6-d664-4edd-b70d-1ec3dc5b7176.jpg"
    },
    {
      icon: "Blinds",
      title: "Жалюзи и рулонные шторы",
      description: "Установка жалюзи и штор любых видов",
      image: "https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/ec101cbd-2ab9-47c5-b2b0-44c1a04ca976.jpg"
    }
  ];

  const priceList = [
    { service: "Замена уплотнителя окна", unit: "створка", price: "1400" },
    { service: "Замена уплотнителя двери", unit: "дверь", price: "1800" },
    { service: "Регулировка ПВХ окна", unit: "створка", price: "500" },
    { service: "Смазка фурнитуры створки", unit: "створка", price: "200" },
    { service: "Нанесение герметика на стыки", unit: "окно", price: "500" },
    { service: "Замена ручки (без учёта стоимости)", unit: "ручка", price: "300" },
    { service: "Ремонт/замена запорной фурнитуры", unit: "створка", price: "от 2000" },
    { service: "Исправление геометрии створки", unit: "створка", price: "800" },
    { service: "Замена стеклопакета", unit: "створка", price: "от 2000" }
  ];

  const advantages = [
    {
      icon: "BadgeRussianRuble",
      title: "Фиксированные цены",
      description: "Никаких скрытых доплат — цена известна заранее"
    },
    {
      icon: "Clock",
      title: "Быстрый выезд",
      description: "Приедем в удобное для вас время"
    },
    {
      icon: "Award",
      title: "Опыт более 10 лет",
      description: "Тысячи довольных клиентов"
    },
    {
      icon: "Shield",
      title: "Гарантия качества",
      description: "Официальная гарантия на все работы"
    }
  ];

  const gallery = [
    "https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/1fbe81a6-d664-4edd-b70d-1ec3dc5b7176.jpg",
    "https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/04f81f73-7858-4898-9ee0-98d01a983ea2.jpg",
    "https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/ec101cbd-2ab9-47c5-b2b0-44c1a04ca976.jpg",
    "https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/1fbe81a6-d664-4edd-b70d-1ec3dc5b7176.jpg",
    "https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/04f81f73-7858-4898-9ee0-98d01a983ea2.jpg",
    "https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/ec101cbd-2ab9-47c5-b2b0-44c1a04ca976.jpg"
  ];

  const installationServices = [
    {
      icon: "Square",
      title: "Установка ПВХ окон",
      description: "Профессиональный монтаж окон любой сложности с гарантией",
      price: "от 3500 ₽"
    },
    {
      icon: "DoorClosed",
      title: "Установка ПВХ дверей",
      description: "Монтаж входных и межкомнатных дверей из ПВХ",
      price: "от 4500 ₽"
    },
    {
      icon: "Columns",
      title: "ПВХ перегородки",
      description: "Изготовление и установка пластиковых перегородок",
      price: "от 5000 ₽"
    }
  ];

  const faqItems = [
    {
      question: "Как быстро вы можете приехать?",
      answer: "Мы можем приехать в день обращения или на следующий день в удобное для вас время. Срочные выезды — в течение 2-3 часов."
    },
    {
      question: "Даёте ли вы гарантию на работы?",
      answer: "Да, на все виды работ предоставляется официальная гарантия от 6 месяцев до 2 лет в зависимости от вида услуги."
    },
    {
      question: "Нужно ли что-то готовить перед приездом мастера?",
      answer: "Достаточно обеспечить свободный доступ к окнам или дверям. Все необходимые материалы и инструменты привезёт мастер."
    },
    {
      question: "Можно ли отремонтировать окна зимой?",
      answer: "Да, большинство работ выполняются круглогодично. Исключение — замена стеклопакетов в морозы ниже -15°C."
    },
    {
      question: "Как происходит оплата?",
      answer: "Оплата производится после выполнения работ. Принимаем наличные и безналичный расчёт."
    },
    {
      question: "Выезд мастера платный?",
      answer: "Выезд мастера и диагностика бесплатны при заказе работ. Если работы не заказываете — 500 рублей."
    }
  ];

  const videoReviews = [
    { id: 1, title: "Отзыв о замене уплотнителя", thumbnail: "https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/04f81f73-7858-4898-9ee0-98d01a983ea2.jpg" },
    { id: 2, title: "Ремонт окон в квартире", thumbnail: "https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/1fbe81a6-d664-4edd-b70d-1ec3dc5b7176.jpg" },
    { id: 3, title: "Установка жалюзи", thumbnail: "https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/ec101cbd-2ab9-47c5-b2b0-44c1a04ca976.jpg" }
  ];

  const windowProblems = [
    {
      id: "geometry",
      title: "Изменение геометрии",
      icon: "Triangle",
      description: "Створка провисла или деформировалась",
      causes: ["Износ петель", "Усадка здания", "Неправильный монтаж"],
      solution: "Регулировка петель, замена фурнитуры, исправление геометрии створки"
    },
    {
      id: "pressure",
      title: "Плохой прижим",
      icon: "Grip",
      description: "Окно неплотно прилегает к раме",
      causes: ["Износ уплотнителя", "Неправильная регулировка", "Деформация створки"],
      solution: "Замена уплотнителя, регулировка прижима, настройка фурнитуры"
    },
    {
      id: "seal",
      title: "Нарушение герметичности",
      icon: "Wind",
      description: "Продувание, холод, конденсат",
      causes: ["Старый уплотнитель", "Трещины в герметике", "Неплотное прилегание"],
      solution: "Замена уплотнителя, нанесение герметика, регулировка створки"
    },
    {
      id: "opening",
      title: "Сложность открытия/закрытия",
      icon: "DoorOpen",
      description: "Ручка туго ходит, окно заклинивает",
      causes: ["Загрязнение фурнитуры", "Отсутствие смазки", "Деформация"],
      solution: "Смазка фурнитуры, регулировка механизма, замена запорных элементов"
    },
    {
      id: "draft",
      title: "Продувание",
      icon: "Waves",
      description: "Холодный воздух проникает через окно",
      causes: ["Износ уплотнителя", "Неправильная регулировка", "Щели в откосах"],
      solution: "Замена уплотнителя, регулировка прижима лето/зима, герметизация стыков"
    }
  ];

  return (
    <div className="min-h-screen">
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

      <section className="relative bg-gradient-to-r from-secondary to-gray-800 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/1fbe81a6-d664-4edd-b70d-1ec3dc5b7176.jpg" 
            alt="" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Ремонт окон ПВХ<br />
              <span className="text-primary">по фиксированной цене</span>
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Без скрытых доплат. Цена известна до начала работ.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-red-700 text-white font-semibold text-lg px-8 py-6">
                Вызвать мастера
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-secondary font-semibold text-lg px-8 py-6">
                Узнать цены
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Наши услуги</h2>
            <p className="text-gray-600 text-lg">Профессиональное обслуживание окон, дверей и жалюзи</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <Card key={idx} className="hover:shadow-xl transition-shadow overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon name={service.icon} className="text-primary" size={24} />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full bg-primary hover:bg-red-700">Подробнее</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="installation" className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Установка ПВХ конструкций</h2>
            <p className="text-gray-600 text-lg">Монтаж окон, дверей и перегородок под ключ</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {installationServices.map((service, idx) => (
              <Card key={idx} className="text-center hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name={service.icon} className="text-primary" size={32} />
                  </div>
                  <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary mb-4">{service.price}</div>
                  <Button className="w-full bg-primary hover:bg-red-700">Заказать расчёт</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="prices" className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Фиксированные цены</h2>
            <p className="text-gray-600 text-lg">Прозрачное ценообразование. Никаких скрытых платежей</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-secondary text-white">
                        <th className="text-left py-4 px-6 font-semibold">Услуга</th>
                        <th className="text-left py-4 px-6 font-semibold">Единица</th>
                        <th className="text-right py-4 px-6 font-semibold">Цена</th>
                      </tr>
                    </thead>
                    <tbody>
                      {priceList.map((item, idx) => (
                        <tr key={idx} className={`border-b ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-primary/5 transition`}>
                          <td className="py-4 px-6">{item.service}</td>
                          <td className="py-4 px-6 text-gray-600">{item.unit}</td>
                          <td className="py-4 px-6 text-right font-bold text-primary text-lg">{item.price} ₽</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
            <div className="mt-8 text-center">
              <Button size="lg" className="bg-primary hover:bg-red-700 text-white font-semibold px-8">
                Заказать расчёт
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-gradient-to-r from-primary to-red-700 text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {advantages.map((adv, idx) => (
              <div key={idx} className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={adv.icon} size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">{adv.title}</h3>
                <p className="text-white/90">{adv.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="problems" className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Основные проблемы с ПВХ окнами</h2>
            <p className="text-gray-600 text-lg">Решим любую проблему профессионально и быстро</p>
          </div>
          <div className="max-w-5xl mx-auto">
            <Tabs defaultValue="geometry" className="w-full">
              <TabsList className="grid grid-cols-2 md:grid-cols-5 w-full h-auto gap-2 bg-transparent">
                {windowProblems.map((problem) => (
                  <TabsTrigger 
                    key={problem.id} 
                    value={problem.id}
                    className="data-[state=active]:bg-primary data-[state=active]:text-white border border-gray-300 py-3 px-2 text-sm"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Icon name={problem.icon} size={20} />
                      <span className="hidden md:inline">{problem.title}</span>
                      <span className="md:hidden text-xs">{problem.title.split(' ')[0]}</span>
                    </div>
                  </TabsTrigger>
                ))}
              </TabsList>
              {windowProblems.map((problem) => (
                <TabsContent key={problem.id} value={problem.id} className="mt-8">
                  <Card>
                    <CardHeader>
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                          <Icon name={problem.icon} className="text-primary" size={32} />
                        </div>
                        <div>
                          <CardTitle className="text-2xl">{problem.title}</CardTitle>
                          <CardDescription className="text-base mt-1">{problem.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                          <Icon name="AlertCircle" className="text-primary" size={20} />
                          Основные причины:
                        </h4>
                        <ul className="space-y-2">
                          {problem.causes.map((cause, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-gray-700">
                              <Icon name="ChevronRight" className="text-primary mt-1 flex-shrink-0" size={16} />
                              {cause}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                          <Icon name="Wrench" className="text-primary" size={20} />
                          Решение:
                        </h4>
                        <p className="text-gray-700 bg-primary/5 p-4 rounded-lg">{problem.solution}</p>
                      </div>
                      <Button className="w-full bg-primary hover:bg-red-700 text-white font-semibold">
                        Вызвать мастера
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>
      </section>

      <section id="gallery" className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Наши работы</h2>
            <p className="text-gray-600 text-lg">Примеры выполненных проектов</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((img, idx) => (
              <div key={idx} className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer">
                <img 
                  src={img} 
                  alt={`Работа ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Icon name="ZoomIn" className="text-white" size={32} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Видео-отзывы клиентов</h2>
            <p className="text-gray-600 text-lg">Реальные отзывы о нашей работе</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {videoReviews.map((video) => (
              <Card key={video.id} className="overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow">
                <div className="relative aspect-video overflow-hidden bg-gray-900">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon name="Play" className="text-white ml-1" size={28} />
                    </div>
                  </div>
                </div>
                <CardContent className="pt-4">
                  <h3 className="font-semibold text-lg">{video.title}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-16 md:py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Частые вопросы</h2>
            <p className="text-gray-600 text-lg">Ответы на популярные вопросы о наших услугах</p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`}>
                  <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-700 text-base leading-relaxed">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">О компании</h2>
              <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                Мы специализируемся на профессиональном ремонте и обслуживании окон и дверей ПВХ. 
                Наша команда имеет более 10 лет опыта в этой сфере.
              </p>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                Мы гордимся нашей прозрачной ценовой политикой — все цены фиксированы и известны 
                заранее. Никаких неприятных сюрпризов и скрытых доплат.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <Icon name="CheckCircle" className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Гарантия на все виды работ</span>
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="CheckCircle" className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Профессиональные мастера</span>
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="CheckCircle" className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Качественные материалы</span>
                </li>
                <li className="flex items-start gap-3">
                  <Icon name="CheckCircle" className="text-primary mt-1 flex-shrink-0" size={20} />
                  <span className="text-gray-700">Быстрый выезд и работа</span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <img 
                src="https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/ec101cbd-2ab9-47c5-b2b0-44c1a04ca976.jpg"
                alt="О компании"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Свяжитесь с нами</h2>
            <p className="text-gray-600 text-lg">Оставьте заявку и мы свяжемся с вами в ближайшее время</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Форма обратной связи</CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div>
                    <Input placeholder="Ваше имя" />
                  </div>
                  <div>
                    <Input type="tel" placeholder="Телефон" />
                  </div>
                  <div>
                    <Textarea placeholder="Опишите вашу проблему или вопрос" rows={4} />
                  </div>
                  <Button className="w-full bg-primary hover:bg-red-700 text-white font-semibold">
                    Отправить заявку
                  </Button>
                </form>
              </CardContent>
            </Card>
            <div className="space-y-6">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon name="Phone" className="text-primary" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Телефон</h3>
                      <p className="text-gray-600">+7 (999) 123-45-67</p>
                      <p className="text-gray-600">+7 (999) 765-43-21</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon name="Mail" className="text-primary" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Email</h3>
                      <p className="text-gray-600">info@oknaservice.ru</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon name="MapPin" className="text-primary" size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Адрес</h3>
                      <p className="text-gray-600">г. Москва, ул. Примерная, д. 123</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-secondary text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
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
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
            <p>&copy; 2026 ОкнаСервис. Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}