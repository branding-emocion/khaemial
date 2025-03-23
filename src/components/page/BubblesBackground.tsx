"use client";
import React, { useMemo } from "react";
import { motion } from "framer-motion";

interface Bubble {
  id: number;
  size: string;
  position: {
    type: "top" | "bottom" | "left" | "right";
    value: string;
    secondary?: {
      type: "top" | "bottom" | "left" | "right";
      value: string;
    };
  };
  color: string;
  opacity: number;
  blur: string;
  animation: {
    duration: number;
    delay: number;
    yRange: number[];
    xRange: number[];
    scaleRange: number[];
    opacityRange: number[];
  };
  visibility: "always" | "sm" | "md" | "lg";
}

interface BubblesBackgroundProps {
  bubbleCount?: number;
  minSize?: number;
  maxSize?: number;
}

const BubblesBackground: React.FC<BubblesBackgroundProps> = ({
  bubbleCount = 25,
  minSize = 6,
  maxSize = 40,
}) => {
  // Colores disponibles para las burbujas (todos en tonos azules)
  const colors = [
    "bg-blue-100",
    "bg-blue-200",
    "bg-blue-300",
    "bg-blue-400",
    "bg-indigo-100",
    "bg-indigo-200",
    "bg-indigo-300",
    "bg-sky-100",
    "bg-sky-200",
    "bg-sky-300",
    "bg-cyan-100",
    "bg-cyan-200",
    "bg-cyan-300",
  ];

  // Niveles de desenfoque
  const blurs = ["blur-sm", "blur-md", "blur-lg", "blur-[2px]", "blur-[3px]"];

  // Visibilidad en diferentes tamaños de pantalla
  const visibilities = ["always", "sm", "md", "lg"];

  // Función para generar un número aleatorio dentro de un rango
  const randomInRange = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  // Función para generar una posición aleatoria
  const generateRandomPosition = () => {
    const positionTypes = ["top", "bottom", "left", "right"] as const;
    const primaryType = positionTypes[randomInRange(0, 3)];

    // Asegurarse de que la posición secundaria no sea opuesta a la primaria
    let secondaryOptions = [...positionTypes];
    if (primaryType === "top")
      secondaryOptions = secondaryOptions.filter((p) => p !== "bottom");
    if (primaryType === "bottom")
      secondaryOptions = secondaryOptions.filter((p) => p !== "top");
    if (primaryType === "left")
      secondaryOptions = secondaryOptions.filter((p) => p !== "right");
    if (primaryType === "right")
      secondaryOptions = secondaryOptions.filter((p) => p !== "left");

    const secondaryType =
      secondaryOptions[randomInRange(0, secondaryOptions.length - 1)];

    return {
      type: primaryType,
      value: `${randomInRange(5, 80)}%`,
      secondary: {
        type: secondaryType,
        value: `${randomInRange(5, 80)}%`,
      },
    };
  };

  // Generar burbujas dinámicamente
  const bubbles = useMemo(() => {
    const result: Bubble[] = [];

    // Calcular cuántas burbujas de cada tamaño vamos a crear
    const largeBubbles = Math.floor(bubbleCount * 0.2); // 20% grandes
    const mediumBubbles = Math.floor(bubbleCount * 0.3); // 30% medianas
    const smallBubbles = bubbleCount - largeBubbles - mediumBubbles; // El resto pequeñas

    // Función para determinar la visibilidad según el tamaño
    const getVisibilityBySize = (size: number): "always" | "sm" | "md" | "lg" => {
      if (size > 28) return "always";
      if (size > 16) return visibilities[randomInRange(0, 1)] as "always" | "sm"; // always o sm
      if (size > 10) return visibilities[randomInRange(1, 2)] as "sm" | "md"; // sm o md
      return visibilities[randomInRange(2, 3)] as "md" | "lg"; // md o lg
    };

    // Crear burbujas grandes
    for (let i = 0; i < largeBubbles; i++) {
      const size = randomInRange(28, maxSize);
      result.push({
        id: i,
        size: `${size}`,
        position: generateRandomPosition(),
        color: colors[randomInRange(0, colors.length - 1)],
        opacity: randomInRange(10, 30) / 100, // 0.1 a 0.3
        blur: blurs[randomInRange(1, 2)], // blur-md a blur-lg
        animation: {
          duration: randomInRange(8, 12),
          delay: randomInRange(0, 30) / 10,
          yRange: [0, -randomInRange(10, 20), 0],
          xRange: [0, randomInRange(-10, 10), 0],
          scaleRange: [1, 1 + randomInRange(5, 15) / 100, 1], // 1.05 a 1.15
          opacityRange: [
            randomInRange(10, 30) / 100,
            randomInRange(20, 40) / 100,
            randomInRange(10, 30) / 100,
          ],
        },
        visibility: getVisibilityBySize(size),
      });
    }

    // Crear burbujas medianas
    for (let i = 0; i < mediumBubbles; i++) {
      const size = randomInRange(16, 28);
      result.push({
        id: largeBubbles + i,
        size: `${size}`,
        position: generateRandomPosition(),
        color: colors[randomInRange(0, colors.length - 1)],
        opacity: randomInRange(20, 40) / 100, // 0.2 a 0.4
        blur: blurs[randomInRange(0, 2)], // blur-sm a blur-lg
        animation: {
          duration: randomInRange(5, 9),
          delay: randomInRange(0, 35) / 10,
          yRange: [0, -randomInRange(8, 15), 0],
          xRange: [0, randomInRange(-8, 8), 0],
          scaleRange: [1, 1 + randomInRange(5, 12) / 100, 1], // 1.05 a 1.12
          opacityRange: [
            randomInRange(20, 40) / 100,
            randomInRange(30, 50) / 100,
            randomInRange(20, 40) / 100,
          ],
        },
        visibility: getVisibilityBySize(size),
      });
    }

    // Crear burbujas pequeñas
    for (let i = 0; i < smallBubbles; i++) {
      const size = randomInRange(minSize, 16);
      result.push({
        id: largeBubbles + mediumBubbles + i,
        size: `${size}`,
        position: generateRandomPosition(),
        color: colors[randomInRange(0, colors.length - 1)],
        opacity: randomInRange(30, 50) / 100, // 0.3 a 0.5
        blur: blurs[randomInRange(0, 1)], // blur-sm a blur-md
        animation: {
          duration: randomInRange(3, 6),
          delay: randomInRange(0, 40) / 10,
          yRange: [0, -randomInRange(5, 10), 0],
          xRange: [0, randomInRange(-5, 5), 0],
          scaleRange: [1, 1 + randomInRange(10, 25) / 100, 1], // 1.1 a 1.25
          opacityRange: [
            randomInRange(30, 50) / 100,
            randomInRange(40, 60) / 100,
            randomInRange(30, 50) / 100,
          ],
        },
        visibility: getVisibilityBySize(size),
      });
    }

    return result;
  }, [bubbleCount, minSize, maxSize, colors, blurs, visibilities]);

  // Renderizar las burbujas
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {bubbles.map((bubble) => {
        // Preparar las clases CSS para la posición
        const positionClasses: { [key in 'top' | 'bottom' | 'left' | 'right']?: string } = {};
        positionClasses[bubble.position.type] = bubble.position.value;
        if (bubble.position.secondary) {
          positionClasses[bubble.position.secondary.type] =
            bubble.position.secondary.value;
        }

        // Preparar las clases de visibilidad
        let visibilityClass = "";
        switch (bubble.visibility) {
          case "sm":
            visibilityClass = "hidden sm:block";
            break;
          case "md":
            visibilityClass = "hidden md:block";
            break;
          case "lg":
            visibilityClass = "hidden lg:block";
            break;
          default:
            visibilityClass = ""; // 'always'
        }

        // Calcular el tamaño de la burbuja con unidades responsive
        const sizeVw = parseFloat(bubble.size) / 3; // Convertimos px a vw aproximado
        const sizeClass = `w-[${sizeVw}vw] max-w-[${bubble.size}px] h-[${sizeVw}vw] max-h-[${bubble.size}px]`;

        return (
          <motion.div
            key={bubble.id}
            className={`absolute ${sizeClass} ${
              bubble.color
            } rounded-full opacity-${Math.round(bubble.opacity * 100)} ${
              bubble.blur
            } ${visibilityClass}`}
            style={positionClasses}
            animate={{
              y: bubble.animation.yRange,
              x: bubble.animation.xRange,
              scale: bubble.animation.scaleRange,
              opacity: bubble.animation.opacityRange,
            }}
            transition={{
              duration: bubble.animation.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: bubble.animation.delay,
            }}
          />
        );
      })}
    </div>
  );
};

export default BubblesBackground;
