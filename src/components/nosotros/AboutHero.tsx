import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutHero({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="relative h-[500px] w-full overflow-hidden">
      {/* Fondo de imagen con efecto de zoom ligero */}
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="h-full w-full"
      >
        <Image
          src="/nosotros.jpg"
          alt="Laboratory equipment background"
          fill
          priority
          className="object-cover object-center brightness-[0.65] filter"
        />
      </motion.div>

      {/* Overlay con gradiente y patrón sutil */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-blue-950/70 to-blue-800/50"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%239C92AC" fill-opacity="0.05" fill-rule="evenodd"%3E%3Ccircle cx="3" cy="3" r="3"/%3E%3Ccircle cx="13" cy="13" r="3"/%3E%3C/g%3E%3C/svg%3E")',
        }}
      >
        <div className="container mx-auto flex h-full flex-col items-start justify-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-block mb-2 bg-azul-light/20 backdrop-blur-sm px-3 py-1 rounded-full">
              <span className="text-sm font-medium tracking-wider text-white">
                NOSOTROS
              </span>
            </div>

            <h1 className="mb-4 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              <span className="inline-block">
                {title.split(" ").map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1 + i * 0.1,
                      ease: "easeOut",
                    }}
                    className="inline-block mr-4"
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <p className="max-w-2xl text-lg text-white/90 sm:text-xl leading-relaxed">
                {description}
              </p>

              <div className="mt-8 flex space-x-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative px-6 py-3 bg-azul-light text-white font-medium rounded-md overflow-hidden group"
                >
                  <span className="relative z-10">Conoce Más</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-azul to-azul-dark transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-6 py-3 border border-white/30 text-white font-medium rounded-md hover:bg-white/10 transition-colors duration-300"
                >
                  Contáctanos
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Decoración de forma geométrica */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-azul-light/20 rounded-full blur-3xl"></div>
    </div>
  );
}
