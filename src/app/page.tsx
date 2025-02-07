import Image from "next/image";
import ServicesCartItem from "@/components/ServicesCart/ServicesCartItem";
import ProductCarousel from "@/components/ProductCarousel/ProductCarousel";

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
      <section className="w-full h-[calc(100vh-64px)] flex items-center justify-center relative bg-gradient-to-b from-white to-blue-100">
        <div className="absolute">
          <h1 className="text-7xl">Seguridad</h1>
          <h1 className="text-7xl">Garantizada</h1>
        </div>
        <Image
          src="/hero_main.png"
          alt="hero khemia image"
          width={500}
          height={500}
        />
      </section>

      <section className="bg-azul h-3/4 p-12">
        <h1 className="flex items-center justify-center text-3xl font-semibold text-blanquito">
          Nuestros Servicios
        </h1>
        <p className="flex items-center justify-center p-4 text-blanquito">
          Soportadas en una gestión eficiente y un equipo especializado
        </p>
        <div className="p-8 flex items-center justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <ServicesCartItem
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
          <h1 className="text-3xl font-bold">Productos Destacados</h1>
          <p className="text-gray-600">
            Descubre nuestra selección de productos premiuum
          </p>
        </div>
        <div className="flex justify-end">
          <button className="text-azul-light">Ver todos los productos</button>
        </div>
        <ProductCarousel />
      </section>
    </section>
  );
}
