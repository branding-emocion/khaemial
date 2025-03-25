import { FaGlobe, FaUserTie, FaTruck, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  delay?: number;
}

export default function ServiceCard({
  title,
  description,
  icon,
  delay = 0,
}: ServiceCardProps) {
  const getIcon = () => {
    if (icon) return icon;
    switch (title) {
      case "Logística":
        return <FaGlobe />;
      case "Asesoramiento Técnico":
        return <FaUserTie />;
      case "Distribución Productos Químicos":
        return <FaTruck />;
      default:
        return <FaGlobe />;
    }
  };

  return (
    <motion.div
      className="w-full rounded-xl overflow-hidden relative group"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, delay },
        },
      }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.3 }}
    >
      {/* Card background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white to-blue-50 rounded-xl transform transition-transform duration-300 group-hover:scale-[0.96]"></div>

      {/* Card content */}
      <div className="relative p-8 z-10 h-full flex flex-col">
        <div className="mb-6 flex justify-center">
          <div className="bg-azul-light/10 w-16 h-16 rounded-full flex items-center justify-center text-azul-dark text-2xl shadow-sm transition-all duration-300 group-hover:bg-azul-light group-hover:text-white group-hover:shadow-md">
            {getIcon()}
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-800 text-center mb-4 transition-colors group-hover:text-azul-dark">
          {title}
        </h3>

        <p className="text-gray-600 text-center flex-grow text-base">
          {description}
        </p>

        <motion.div
          className="mt-6 flex justify-center items-center opacity-0 transform translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 0 }}
          viewport={{ once: true }}
          whileHover={{ opacity: 1, y: 0 }}
        >
          <a
            href="#"
            className="text-azul-dark font-medium text-sm flex items-center"
          >
            Conocer más <FaChevronRight className="ml-1 text-xs" />
          </a>
        </motion.div>
      </div>

      {/* Bottom accent bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-azul-light transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></div>
    </motion.div>
  );
}
