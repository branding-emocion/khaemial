import { FaGlobe, FaUserTie, FaTruck } from "react-icons/fa";

interface ServicesCartProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export default function ServicesCart({
  title,
  description,
  icon,
}: ServicesCartProps) {
  const getIcon = () => {
    if (icon) return icon;
    switch (title) {
      case "Logística":
        return <FaGlobe className="h-8 w-8 text-azul-light" />;
      case "Asesoramiento Técnico":
        return <FaUserTie className="h-8 w-8 text-azul-light" />;
      case "Distribución Productos Químicos":
        return <FaTruck className="h-8 w-8 text-azul-light" />;
      //   default:
      //     return <FaGlobe className="h-8 w-8 text-azul-light" />;
    }
  };

  return (
    <div
      className="w-full max-w-sm bg-gradient-to-b from-white to-blue-50 rounded-lg shadow-md p-6 
      transition-transform duration-300 hover:scale-105 
      md:min-h-[300px] lg:min-h-[200px] md:min-w-[200px]"
    >
      <div className="flex flex-col items-center">
        <div className="mb-4">{getIcon()}</div>
        <h3 className="text-lg font-semibold text-center text-gray-800 mb-2">
          {title}
        </h3>
        <p className="text-sm text-gray-600 text-center hidden lg:block md:block">
          {description}
        </p>
      </div>
    </div>
  );
}
