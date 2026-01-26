import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-secondary to-gray-800 text-white py-12 md:py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://cdn.poehali.dev/projects/96ce5976-763d-40ff-870d-6be366721377/files/1fbe81a6-d664-4edd-b70d-1ec3dc5b7176.jpg" 
          alt="" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
            Ремонт окон ПВХ<br />
            <span className="text-primary">по фиксированной цене</span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl mb-6 md:mb-8 text-gray-200">
            Без скрытых доплат. Цена известна до начала работ.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
            <Button size="lg" className="bg-primary hover:bg-orange-700 text-white font-semibold text-base md:text-lg px-6 md:px-8 py-5 md:py-6 w-full sm:w-auto">
              Вызвать мастера
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-secondary font-semibold text-base md:text-lg px-6 md:px-8 py-5 md:py-6 w-full sm:w-auto">
              Узнать цены
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}