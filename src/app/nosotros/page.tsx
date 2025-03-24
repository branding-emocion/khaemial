"use client";
import AboutHero from "@/components/nosotros/AboutHero";
import SobreSection from "@/components/nosotros/SobreSection";
import CardSection from "@/components/nosotros/CardSection";
import Excelencia from "@/components/nosotros/Excelencia";
import { motion } from "framer-motion";

export default function PageNosotros() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <AboutHero
        title="Khemia Industry S.A.C."
        description="Su Socio de Confianza en Soluciones Químicas Innovadoras"
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <SobreSection />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <CardSection
          title="Nuestra Misión"
          description='"En Khemia Industrial S.A.C., nuestra misión es apoyar el crecimiento y la eficiencia de nuestros socios ofreciendo soluciones innovadoras y confiables adaptadas a sus necesidades únicas."'
        />
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeInUp}
      >
        <Excelencia />
      </motion.div>
    </div>
  );
}
