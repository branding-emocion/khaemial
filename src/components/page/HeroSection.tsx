"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="w-full h-[calc(100vh-64px)] relative bg-gradient-to-b from-white to-blue-100 overflow-hidden">
      <div className="w-full h-full items-center justify-between hidden lg:flex px-10">
        {/* Left text */}
        <div className="flex flex-col items-center">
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
              className="text-3xl sm:text-5xl md:text-7xl xl:text-[100px] font-bold text-azul-light whitespace-nowrap"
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

          {/* Right text */}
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
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.0,
              ease: "easeOut",
              delay: 1.8,
            }}
            className="flex mt-10"
          >
            <Link
              href="/productos"
              className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-md"
            >
              Compra Ahora
            </Link>
          </motion.div>
        </div>

        {/* Center image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, x: "100vw" }}
          animate={{ opacity: 1, scale: 1, x: "8vw" }}
          transition={{
            duration: 2,
            delay: 0.8,
          }}
          className="w-full max-w-[200px] sm:max-w-[300px] md:max-w-[400px] lg:max-w-[500px] mx-auto "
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
              className="w-full h-auto"
              priority
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile version - stacked layout */}
      <div className="lg:hidden w-full h-full flex flex-col items-center justify-center space-y-8 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="w-full max-w-[250px]"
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
              className="w-full h-auto"
              priority
            />
          </motion.div>
        </motion.div>
        <div className="flex flex-col gap-1 items-center">
          <motion.h1
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-4xl sm:text-5xl font-bold text-azul-light text-center"
          >
            Seguridad
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-4xl sm:text-5xl font-bold text-azul-dark text-center"
          >
            Garantizada
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 1.0,
              ease: "easeOut",
              delay: 1.8,
            }}
            className="flex mt-10"
          >
            <Link
              href="/productos"
              className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-md"
            >
              Compra Ahora
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
