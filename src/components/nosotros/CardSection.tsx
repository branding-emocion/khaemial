import { motion } from "framer-motion";

export default function CardSection({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Fondo con degradado */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#EDEFFC] to-[#F7F8FF] -z-10"></div>

      {/* Formas decorativas */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-azul-light rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-1/4 translate-y-1/4"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Título con subrayado decorativo */}
          <div className="inline-block relative">
            <motion.h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {title}
            </motion.h2>
            <motion.div
              className="absolute left-1/2 -bottom-2 h-1 bg-azul-light rounded-full transform -translate-x-1/2"
              initial={{ width: 0 }}
              whileInView={{ width: "50%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            ></motion.div>
          </div>

          {/* Tarjeta con la descripción */}
          <motion.div
            className="mt-12 bg-white rounded-2xl shadow-xl p-10 relative z-10 overflow-hidden"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {/* Comillas decorativas */}
            <div className="absolute top-4 left-4 text-9xl text-azul-light/10 font-serif">
              "
            </div>
            <div className="absolute bottom-4 right-4 text-9xl text-azul-light/10 font-serif rotate-180">
              "
            </div>

            <p className="text-lg md:text-xl leading-relaxed text-gray-700 italic relative z-10">
              {description}
            </p>

            {/* Firma */}
            <div className="mt-8 flex justify-center items-center">
              <div className="w-12 h-0.5 bg-gray-300 mr-4"></div>
              <p className="text-sm text-gray-500 font-medium">
                KHEMIA INDUSTRIAL
              </p>
              <div className="w-12 h-0.5 bg-gray-300 ml-4"></div>
            </div>
          </motion.div>

          {/* Valores de la empresa */}
          <motion.div
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <ValueCard
              title="Innovación"
              description="Buscamos constantemente soluciones innovadoras para satisfacer las necesidades cambiantes de nuestros clientes."
              icon="💡"
              delay={0}
            />
            <ValueCard
              title="Calidad"
              description="Nos comprometemos a proporcionar productos y servicios de la más alta calidad que cumplan y superen las expectativas."
              icon="⭐"
              delay={0.2}
            />
            <ValueCard
              title="Integridad"
              description="Actuamos con honestidad, transparencia y responsabilidad en todas nuestras operaciones comerciales."
              icon="🤝"
              delay={0.4}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function ValueCard({
  title,
  description,
  icon,
  delay,
}: {
  title: string;
  description: string;
  icon: string;
  delay: number;
}) {
  return (
    <motion.div
      className="bg-white/80 backdrop-blur-sm rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-blue-50"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{
        y: -5,
        boxShadow:
          "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      }}
    >
      <div className="mb-4 bg-azul-light/10 w-12 h-12 rounded-full flex items-center justify-center text-2xl">
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </motion.div>
  );
}
