import { FaWhatsapp, FaEnvelope, FaPhone, FaCheckCircle } from "react-icons/fa";

interface ButtonProps {
  text: string;
  type?: "whatsapp" | "email" | "phone" | "contactenos" | "cotizar" | "default";
  className?: string;
  onClick?: () => void;
}

export default function Button({
  text,
  type = "default",
  className = "",
  onClick,
}: ButtonProps) {
  // Define colores e íconos según el tipo
  const buttonStyles: Record<
    "whatsapp" | "email" | "phone" | "contactenos" | "cotizar" | "default",
    { backgroundColor: string; icon: React.ReactNode }
  > = {
    whatsapp: {
      backgroundColor: "#25D366",
      icon: <FaWhatsapp className="h-5 w-5" />,
    },
    email: {
      backgroundColor: "#06426F", // azul.contrast
      icon: <FaEnvelope className="h-5 w-5" />,
    },
    phone: {
      backgroundColor: "#1188E9", // azul.light
      icon: <FaPhone className="h-5 w-5" />,
    },
    contactenos: {
      backgroundColor: "#06426F", // azul.light
      icon: <FaPhone className="h-5 w-5" />,
    },
    cotizar: {
      backgroundColor: "#1188E9", // azul.light
      icon: <FaCheckCircle className="h-5 w-5" />,
    },
    default: {
      backgroundColor: "#1188E9",
      icon: null,
    },
  };

  // Obtén estilos e ícono según el tipo o usa un valor predeterminado
  const { backgroundColor, icon } =
    buttonStyles[type as keyof typeof buttonStyles];

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-md text-white transition-transform hover:scale-105 ${className}`}
      style={{ backgroundColor }}
    >
      {icon}
      <span>{text}</span>
    </button>
  );
}
