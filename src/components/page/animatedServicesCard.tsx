"use client";
import React from "react";
import { motion } from "framer-motion";
import ServicesCart from "../ServicesCart/ServicesCartItem";

interface ServicesCartProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export default function AnimatedServicesCard({
  title,
  description,
  icon,
}: ServicesCartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0 }}
    >
      <ServicesCart
        title={title}
        description={description}
        icon={icon}
      ></ServicesCart>
    </motion.div>
  );
}
