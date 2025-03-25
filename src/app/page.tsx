// import Image from "next/image";
"use client";
import ProductCarousel from "@/components/ProductCarousel/ProductCarousel";
import HeroSection from "@/components/page/HeroSection";
import AnimatedServicesCard from "@/components/page/AnimatedServicesCard";
import TechAssistantSection from "@/components/page/TechAssistantSection";
import { motion } from "framer-motion";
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
        "Totalmente personalizado para maximizar el rendimiento de nuestros productos químicos.",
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
        className="bg-gradient-to-b from-azul to-azul-dark relative overflow-hidden py-24 px-6"
      >
        {/* Elementos decorativos de fondo */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%23FFFFFF" fill-opacity="0.05" fill-rule="evenodd"%3E%3Ccircle cx="20" cy="20" r="3"/%3E%3C/g%3E%3C/svg%3E")',
            backgroundSize: "40px 40px",
          }}
        ></div>

        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/5 rounded-full mix-blend-overlay"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/5 rounded-full mix-blend-overlay"></div>

        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            className="flex flex-col items-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-3 bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full">
              <span className="text-sm font-medium tracking-wider text-white">
                NUESTROS SERVICIOS
              </span>
            </div>

            <h2 className="md:text-5xl sm:text-4xl text-3xl font-bold text-white text-center mb-4">
              Soluciones a su medida
            </h2>

            <motion.div
              className="h-1.5 w-24 bg-azul-light my-4 rounded-full"
              initial={{ width: 0 }}
              whileInView={{ width: "6rem" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            ></motion.div>

            <p className="text-white/90 text-center max-w-2xl md:text-lg text-base mb-4">
              Respaldados por nuestra experiencia en la industria química y un
              equipo altamente especializado para satisfacer todas sus
              necesidades
            </p>
          </motion.div>

          <motion.div
            className="flex items-center justify-center w-full"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 w-[95%] sm:w-[90%] max-w-4xl mx-auto h-full">
              {services.map((service, index) => (
                <AnimatedServicesCard
                  key={index}
                  title={service.title}
                  description={service.description}
                  delay={index * 0.2}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      <section className="py-24 lg:px-10 md:px-5 px-4 w-full">
        {/* <div className="flex flex-col gap-2 items-center">
          <h1 className="lg:text-5xl font-bold text-azul md:text-3xl sm:text-2xl  text-center">
            Productos Destacados
          </h1>
          <p className="text-gray-600 md:text-lg text-base text-center">
            Descubre nuestra selección de productos premium.
          </p>
        </div> */}
        <br />
        <ProductCarousel />
        <div className="my-32"></div>
        <TechAssistantSection />
        {/* <ProductList></ProductList> */}
      </section>
      {/* <FloatingRivas></FloatingRivas> */}
    </section>
  );
}
