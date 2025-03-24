import Image from "next/image";
import { motion } from "framer-motion";

export default function SobreSection() {
  const logros = [
    {
      logro: "100+",
      descripcion: "Clientes satisfechos",
      icon: "👨‍💼",
    },
    {
      logro: "500+",
      descripcion: "Productos químicos",
      icon: "🧪",
    },
    {
      logro: "24/7",
      descripcion: "Soporte técnico",
      icon: "🛠️",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="container mx-auto px-6 py-24">
      <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        {/* Imagen con sombra y efectos */}
        <motion.div
          className="md:w-1/2 relative"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-br from-azul-light to-azul-dark rounded-xl opacity-20"></div>
          <div className="relative overflow-hidden rounded-xl shadow-2xl">
            <Image
              src="/quimicos.png"
              width={700}
              height={700}
              alt="Nosotros"
              className="rounded-xl object-cover w-full h-auto transform hover:scale-105 transition-transform duration-700 ease-in-out"
            />
            {/* Insignia flotante */}
            <motion.div
              className="absolute -right-6 -bottom-6 bg-white shadow-lg rounded-lg py-3 px-4"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
                ease: "easeInOut",
              }}
            >
              <p className="text-azul-dark font-bold">Desde 2023</p>
            </motion.div>
          </div>

          {/* Decoración de fondo */}
          <div className="absolute -z-10 -bottom-10 -right-10 w-56 h-56 bg-gradient-to-r from-blue-100 to-blue-50 rounded-full blur-3xl opacity-80"></div>
        </motion.div>

        {/* Contenido */}
        <motion.div
          className="md:w-1/2"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <div className="text-sm flex flex-col gap-6 text-gray-600">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="bg-azul-light/10 text-azul-dark text-xs font-semibold px-4 py-1.5 rounded-full">
                SOBRE NOSOTROS
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-azul mt-4 mb-2">
                Sobre Khemia Industrial S.A.C.
              </h2>
              <div className="w-20 h-1 bg-azul-light rounded-full mb-6"></div>
            </motion.div>

            <motion.p
              className="text-base md:text-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              En Khemia Industrial S.A.C., nos dedicamos a proporcionar
              productos químicos y suministros de{" "}
              <span className="text-azul-dark font-semibold">alta calidad</span>{" "}
              a empresas agroindustriales, plantas de tratamiento de agua e
              industrias avícolas.
            </motion.p>

            <motion.p
              className="text-base md:text-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Con más de un año de experiencia en el mercado, hemos construido
              exitosamente una sólida cartera de clientes de primer nivel en
              toda la región La Libertad.
            </motion.p>

            {/* Logros */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {logros.map((logro, index) => (
                <LogrosCard
                  key={index}
                  logro={logro.logro}
                  descripcion={logro.descripcion}
                  icon={logro.icon}
                  variants={itemVariants}
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function LogrosCard({
  logro,
  descripcion,
  icon,
  variants,
}: {
  logro: string;
  descripcion: string;
  icon: string;
  variants: any;
}) {
  return (
    <motion.div
      className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-lg shadow-blue-100/50 hover:shadow-xl hover:shadow-blue-200/50 transition-all duration-300 transform hover:-translate-y-1"
      variants={variants}
    >
      <div className="text-3xl mb-1">{icon}</div>
      <h3 className="text-azul-dark text-2xl font-bold">{logro}</h3>
      <p className="text-gray-600 text-center">{descripcion}</p>
    </motion.div>
  );
}
