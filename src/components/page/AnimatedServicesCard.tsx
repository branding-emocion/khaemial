"use client";
import React from "react";
import { motion } from "framer-motion";
import ServiceCard from "../Services/ServicesCard";
import { useInView } from "react-intersection-observer";

interface AnimatedServicesCardProps {
  title: string;
  description: string;
  delay?: number;
  index?: number;
}

export default function AnimatedServicesCard({
  title,
  description,
  delay = 0,
  index = 0,
}: AnimatedServicesCardProps) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 50,
        damping: 20,
        duration: 0.8,
        delay: delay || index * 0.2,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="h-full"
    >
      <ServiceCard title={title} description={description} />
    </motion.div>
  );
}
