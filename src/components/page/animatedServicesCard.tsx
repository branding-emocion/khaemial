"use client";
import React from "react";
import { motion } from "framer-motion";
import ServicesCart from "../ServicesCart/ServicesCartItem";
import { useInView } from "react-intersection-observer";
interface ServicesCartProps {
  title: string;
  description: string;
  key: number;
}

export default function AnimatedServicesCard({
  title,
  description,
  key,
}: ServicesCartProps) {
  const [ref, inView] = useInView({
    triggerOnce: true, // Solo activa una vez
    threshold: 0.1, // Porcentaje del elemento visible para activar
  });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5, y: 100 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 1.0 }}
    >
      <ServicesCart
        title={title}
        description={description}
        key={key}
      ></ServicesCart>
    </motion.div>
  );
}
