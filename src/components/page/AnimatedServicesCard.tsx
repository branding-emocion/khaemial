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
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.5, y: 50 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.8, type: "spring", stiffness: 50 }}
    >
      <ServicesCart
        title={title}
        description={description}
        key={key}
      ></ServicesCart>
    </motion.div>
  );
}
