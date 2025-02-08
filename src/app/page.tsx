// import Image from "next/image";
import ProductCarousel from "@/components/ProductCarousel/ProductCarousel";
import HeroSection from "@/components/page/HeroSection";
import AnimatedServicesCard from "@/components/page/AnimatedServicesCard";
import ProductList from "@/components/ProductList";
import TechAssistantSection from "@/components/page/TechAssistantSection";
import GmailApi from "@/components/page/EmailServices/GmailApi";

export default function Home() {
  const services = [
    {
      title: "Logística",
      description:
        "Servicio logístico integral que asegura la entrega puntual y en perfectas condiciones de nuestros productos.",
    },
    {
      title: "Asesoramiento Técnico",
      description:
        "Asesoramiento técnico personalizado para maximizar el rendimiento de nuestros productos químicos.",
    },
    {
      title: "Distribución Productos Químicos",
      description:
        "Distribución confiable y personalizada para impulsar la productividad y el éxito de nuestros clientes.",
    },
  ];

  return (
    <section>
      <HeroSection />

      <section
        id="Servicios"
        className="bg-azul h-screen flex flex-col items-center justify-center p-10 gap-4"
      >
        <div className="flex flex-col items-center">
          <h1 className="md:text-5xl text-3xl font-bold text-blanquito">
            Nuestros Servicios
          </h1>
          <br />
          <p className="text-blanquito">
            Soportadas en una gestión eficiente y un equipo especializado
          </p>
        </div>
        <div className="p-8 flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <AnimatedServicesCard
                title={service.title}
                description={service.description}
                key={index}
              />
            ))}
          </div>
        </div>
      </section>
      {/* ya me fui :p att: kevin  <3tqm*/}
      <section className="py-32 px-10 w-full">
        <div className="flex flex-col gap-2 items-center">
          <h1 className="lg:text-5xl font-bold text-azul text-3xl">
            Productos Destacados
          </h1>
          <p className="text-gray-600 md:text-lg text-base">
            Descubre nuestra selección de productos premium.
          </p>
        </div>
        <br />
        <div className="flex md:justify-end justify-center">
          <button className="text-azul-light px-4 py-2 rounded-full hover:bg-azul-light hover:text-blanquito transition-colors">
            Ver todos los productos
          </button>
        </div>
        <ProductCarousel />
        <div className="my-32"></div>
        <TechAssistantSection />
        <GmailApi></GmailApi>
        {/* <ProductList></ProductList> */}
      </section>
      {/* <FloatingRivas></FloatingRivas> */}
    </section>
  );
}
