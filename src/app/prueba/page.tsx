"use client";
import React from "react";
import { motion } from "framer-motion";

export default function Page() {
  return (
    <section className="w-full h-[calc(100vh-64px)] relative bg-gradient-to-b from-white via-blue-50 to-blue-100 overflow-hidden">
      {/* Elementos decorativos - burbujas químicas */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Burbujas grandes */}
        <motion.div
          className="absolute top-20 left-1/4 w-32 h-32 bg-blue-300 rounded-full opacity-20 blur-md"
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0,
          }}
        />

        <motion.div
          className="absolute bottom-24 right-24 w-36 h-36 bg-blue-200 rounded-full opacity-25 blur-md"
          animate={{
            y: [0, -20, 0],
            x: [0, -10, 0],
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.35, 0.25],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        <motion.div
          className="absolute top-40 left-10 w-40 h-40 bg-blue-200 rounded-full opacity-10 blur-lg"
          animate={{
            y: [0, -10, 0],
            x: [0, 5, 0],
            scale: [1, 1.05, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
        />

        {/* Burbujas medianas */}
        <motion.div
          className="absolute top-1/3 right-1/4 w-24 h-24 bg-blue-300 rounded-full opacity-30 blur-md"
          animate={{
            y: [0, -12, 0],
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
          className="absolute top-2/3 left-1/3 w-20 h-20 bg-blue-400 rounded-full opacity-20 blur-md"
          animate={{
            y: [0, -8, 0],
            x: [0, 8, 0],
            scale: [1, 1.05, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />

        <motion.div
          className="absolute bottom-1/4 right-1/3 w-24 h-24 bg-blue-200 rounded-full opacity-25 blur-md"
          animate={{
            y: [0, -10, 0],
            scale: [1, 1.08, 1],
            opacity: [0.25, 0.35, 0.25],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
        />

        <motion.div
          className="absolute left-1/2 top-60 w-28 h-28 bg-indigo-300 rounded-full opacity-20 blur-md"
          animate={{
            y: [0, -15, 0],
            x: [0, -8, 0],
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 7.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.2,
          }}
        />

        {/* Burbujas pequeñas */}
        <motion.div
          className="absolute top-1/2 left-16 w-12 h-12 bg-blue-300 rounded-full opacity-30 blur-sm"
          animate={{
            y: [0, -15, 0],
            x: [0, 5, 0],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.5,
          }}
        />

        <motion.div
          className="absolute top-1/4 right-20 w-10 h-10 bg-blue-400 rounded-full opacity-20 blur-sm"
          animate={{
            y: [0, -8, 0],
            x: [0, -5, 0],
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.5,
          }}
        />

        <motion.div
          className="absolute bottom-1/3 left-1/4 w-16 h-16 bg-blue-200 rounded-full opacity-25 blur-sm"
          animate={{
            y: [0, -10, 0],
            x: [0, 8, 0],
            scale: [1, 1.1, 1],
            opacity: [0.25, 0.4, 0.25],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.7,
          }}
        />

        <motion.div
          className="absolute top-32 left-1/2 w-14 h-14 bg-sky-300 rounded-full opacity-25 blur-sm"
          animate={{
            y: [0, -12, 0],
            x: [0, 6, 0],
            scale: [1, 1.2, 1],
            opacity: [0.25, 0.4, 0.25],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3.2,
          }}
        />

        {/* Burbujas muy pequeñas */}
        <motion.div
          className="absolute top-40 right-1/3 w-8 h-8 bg-blue-300 rounded-full opacity-40 blur-[2px]"
          animate={{
            y: [0, -5, 0],
            scale: [1, 1.2, 1],
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        />

        <motion.div
          className="absolute bottom-40 right-1/4 w-6 h-6 bg-blue-400 rounded-full opacity-30 blur-[2px]"
          animate={{
            y: [0, -7, 0],
            x: [0, 3, 0],
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.3,
          }}
        />

        <motion.div
          className="absolute top-3/4 left-28 w-10 h-10 bg-blue-200 rounded-full opacity-30 blur-[3px]"
          animate={{
            y: [0, -6, 0],
            x: [0, -4, 0],
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />

        <motion.div
          className="absolute top-1/2 right-20 w-7 h-7 bg-blue-300 rounded-full opacity-40 blur-[2px]"
          animate={{
            y: [0, -8, 0],
            x: [0, -3, 0],
            scale: [1, 1.15, 1],
            opacity: [0.4, 0.55, 0.4],
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.7,
          }}
        />

        <motion.div
          className="absolute bottom-28 left-20 w-9 h-9 bg-blue-400 rounded-full opacity-30 blur-[2px]"
          animate={{
            y: [0, -6, 0],
            x: [0, 4, 0],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.3,
          }}
        />

        {/* Burbujas con colores ligeramente diferentes */}
        <motion.div
          className="absolute top-10 right-20 w-28 h-28 bg-indigo-200 rounded-full opacity-20 blur-md"
          animate={{
            y: [0, -12, 0],
            scale: [1, 1.05, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.8,
          }}
        />

        <motion.div
          className="absolute bottom-16 left-1/3 w-20 h-20 bg-sky-300 rounded-full opacity-25 blur-md"
          animate={{
            y: [0, -10, 0],
            x: [0, 5, 0],
            scale: [1, 1.1, 1],
            opacity: [0.25, 0.35, 0.25],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.9,
          }}
        />

        <motion.div
          className="absolute top-80 right-80 w-14 h-14 bg-cyan-300 rounded-full opacity-20 blur-sm"
          animate={{
            y: [0, -8, 0],
            scale: [1, 1.15, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.3,
          }}
        />

        <motion.div
          className="absolute bottom-60 right-40 w-16 h-16 bg-blue-100 rounded-full opacity-30 blur-md"
          animate={{
            y: [0, -10, 0],
            x: [0, 6, 0],
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.45, 0.3],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.6,
          }}
        />

        <motion.div
          className="absolute top-10 left-80 w-24 h-24 bg-blue-300 rounded-full opacity-10 blur-lg"
          animate={{
            y: [0, -7, 0],
            x: [0, -4, 0],
            scale: [1, 1.05, 1],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.4,
          }}
        />
      </div>
    </section>
  );
}
