"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaChevronDown } from "react-icons/fa";

export default function HeroSection() {
  return (
    <section className="w-full h-[calc(100vh-64px)] relative bg-gradient-to-b from-white via-blue-50 to-blue-100 overflow-hidden">
      {/* Elementos decorativos - burbujas químicas */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/5 w-32 h-32 bg-blue-200 rounded-full opacity-20 blur-md"
          animate={{
            y: [0, -15, 0],
            scale: [1, 1.05, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-24 h-24 bg-blue-300 rounded-full opacity-30 blur-md"
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.4, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />
        <motion.div
          className="absolute top-2/3 left-1/3 w-20 h-20 bg-blue-100 rounded-full opacity-40 blur-md"
          animate={{
            y: [0, -12, 0],
            scale: [1, 1.08, 1],
            opacity: [0.4, 0.5, 0.4],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      {/* Versión para pantallas grandes */}
      <div className="w-full h-full items-center justify-between hidden lg:flex px-10">
        {/* Textos a la izquierda */}
        <div className="flex flex-col items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: "-100vw" }}
            animate={{ opacity: 1, x: "0vw" }}
            transition={{
              duration: 1.5,
              ease: "easeOut",
              delay: 0.2,
            }}
            className=""
          >
            <motion.h1
              className="text-3xl sm:text-5xl md:text-7xl xl:text-[100px] font-bold text-blue-600 whitespace-nowrap"
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0.5,
              }}
            >
              Seguridad
            </motion.h1>
          </motion.div>

          {/* Texto derecho */}
          <motion.div
            initial={{ opacity: 0, x: "100vw" }}
            animate={{ opacity: 1, x: "0vw" }}
            transition={{
              duration: 1.0,
              ease: "easeOut",
              delay: 0.8,
            }}
            className=""
          >
            <motion.h1
              className="text-3xl sm:text-5xl md:text-7xl xl:text-[100px] font-bold text-azul-contrast whitespace-nowrap"
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: 0.5,
              }}
            >
              Garantizada
            </motion.h1>
          </motion.div>

          {/* Subtítulo - más enfocado a productos químicos */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.0,
              ease: "easeOut",
              delay: 1.5,
            }}
            className="mt-6 text-lg text-blue-700 max-w-md text-center"
          >
            Productos químicos de alta pureza con certificación y trazabilidad
            garantizada
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.0,
              ease: "easeOut",
              delay: 1.8,
            }}
            className="flex mt-10 gap-4"
          >
            <Link
              href="/productos"
              className="bg-green-600 hover:bg-green-700 text-white py-3 px-6 rounded-md font-medium shadow-lg transition-all hover:shadow-xl"
            >
              Explorar Productos
            </Link>
            <Link
              href="#Servicios"
              className="bg-blue-600 hover:bg-blue-700 text-blanquito py-3 px-6 rounded-md font-medium shadow-sm hover:shadow-md transition-all"
            >
              Nuestros Servicios
            </Link>
          </motion.div>
        </div>

        {/* Imagen central con efecto de flotación */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: "100vw" }}
          animate={{ opacity: 1, scale: 1, x: "8vw" }}
          transition={{
            duration: 2,
            delay: 0.8,
          }}
          className="w-full max-w-[200px] sm:max-w-[300px] md:max-w-[400px] lg:max-w-[500px] mx-auto relative z-10"
        >
          <motion.div
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/hero_main.png"
              alt="hero khemia image"
              width={500}
              height={500}
              className="w-full h-auto drop-shadow-2xl"
              priority
            />

            {/* Etiqueta de certificación */}
            <motion.div
              className="absolute -right-10 top-1/4 bg-white p-2 rounded-full shadow-lg"
              animate={{
                rotate: [0, 10, 0, -10, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center border-2 border-blue-200">
                <div className="text-xs text-center text-blue-800 font-bold">
                  100%
                  <br />
                  Garantía
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Versión para dispositivos móviles */}
      <div className="lg:hidden w-full h-full flex flex-col items-center justify-center space-y-8 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="w-full max-w-[250px] relative"
        >
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <Image
              src="/hero_main.png"
              alt="hero khemia image"
              width={350}
              height={350}
              className="w-full h-auto drop-shadow-xl"
              priority
            />
          </motion.div>

          {/* Etiqueta móvil */}
          <motion.div
            className="absolute -right-4 top-1/4 bg-white p-1 rounded-full shadow-lg"
            animate={{
              rotate: [0, 10, 0, -10, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center border-2 border-blue-200">
              <div className="text-[10px] text-center text-blue-800 font-bold">
                100%
                <br />
                Garantía
              </div>
            </div>
          </motion.div>
        </motion.div>

        <div className="flex flex-col gap-1 items-center">
          <motion.h1
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-4xl sm:text-5xl font-bold text-blue-600 text-center"
          >
            Seguridad
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-4xl sm:text-5xl font-bold text-blue-800 text-center"
          >
            Garantizada
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.0,
              ease: "easeOut",
              delay: 1.2,
            }}
            className="mt-3 text-sm text-blue-700 text-center px-2"
          >
            Productos químicos de alta pureza certificados
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.0,
              ease: "easeOut",
              delay: 1.8,
            }}
            className="flex mt-8 gap-3"
          >
            <Link
              href="/productos"
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md shadow-md"
            >
              Ver Productos
            </Link>
            <Link
              href="#Servicios"
              className="bg-white border border-blue-600 text-blue-600 py-2 px-4 rounded-md shadow-sm"
            >
              Servicios
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <motion.div
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Link href="#Servicios">
          <FaChevronDown className="text-blue-600 w-6 h-6" />
        </Link>
      </motion.div>
    </section>
  );
}
