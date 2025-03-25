import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaTiktok, FaInstagram, FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaXTwitter, FaLocationDot } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8 gap-10 mb-8">
          {/* Center Column */}
          <div className="order-1 md:order-2 flex flex-col items-center text-center">
            <Link href="/">
              <Image
                src="/khemia_logotype.webp"
                alt="Khemia Industrial Logo"
                width={200}
                height={60}
                className="mb-4"
              />
            </Link>
            <div className="w-full h-full flex items-center justify-center">
              <p className="text-sm italic max-w-md text-white/70">
                "El éxito comienza desde que empiezas a pensar que sí puedes"
              </p>
            </div>
          </div>

          {/* Left Column */}
          <div className="order-2 md:order-1">
            <h3 className="font-semibold text-xl mb-4 text-center">
              Relacionados
            </h3>
            <nav className="flex flex-col space-y-2 text-center text-sm text-white/70 gap-2">
              <Link href="#" className="hover:text-blue-300 transition-colors">
                Sobre Nosotros
              </Link>
              <Link
                href="/productos"
                className="hover:text-blue-300 transition-colors"
              >
                Productos
              </Link>
              <Link
                href="/#Servicios"
                className="hover:text-blue-300 transition-colors"
              >
                Servicios
              </Link>
              <Link
                href="/contacto"
                className="hover:text-blue-300 transition-colors"
              >
                Contacto
              </Link>
            </nav>
          </div>

          {/* Right Column */}
          <div className="order-3 flex flex-col items-center ">
            <h3 className="font-semibold text-xl mb-4">Conecta con Nosotros</h3>
            <div className="flex justify-center space-x-4">
              <Link href="#" className="hover:text-blue-300">
                <FaTiktok className="w-6 h-6 text-gray-400 hover:scale-105" />
              </Link>
              <Link href="#" className="hover:text-blue-300">
                <FaXTwitter className="w-6 h-6 text-gray-400 hover:scale-105" />
              </Link>
              <Link href="#" className="hover:text-blue-300">
                <FaFacebook className="w-6 h-6 text-gray-400 hover:scale-105" />
              </Link>
              <Link href="#" className="hover:text-blue-300">
                <FaInstagram className="w-6 h-6 text-gray-400 hover:scale-105" />
              </Link>
            </div>
          </div>
        </div>

        {/* Información de Contacto */}
        <div className="border-t border-gray-700 pt-6 text-sm text-gray-300 text-center">
          <div className="grid md:grid-cols-3 gap-6 place-items-center">
            {/* Dirección */}
            <div className="flex items-center gap-2">
              <FaLocationDot className="w-4 h-4 text-blue-300" />
              <p>
                Av. 05 de abril Mz "Q" Lt "3", Urb. Santa Sofia, Trujillo, Perú
              </p>
            </div>

            {/* Correo Electrónico */}
            <div className="flex items-center gap-2">
              <MdEmail className="w-4 h-4 text-blue-300" />
              <Link
                href="mailto:comercial@khemiaindustrialperu.com"
                className="hover:text-blue-300"
              >
                comercial@khemiaindustrialperu.com
              </Link>
            </div>

            {/* Teléfono */}
            <div className="flex items-center gap-2">
              <FaPhoneAlt className="w-4 h-4 text-blue-300" />
              <Link href="tel:+51977156411" className="hover:text-blue-300">
                +51 977 156 411
              </Link>
            </div>
          </div>

          {/* Copyright */}
          <p className="mt-6 text-gray-400 text-sm">
            Copyright © 2025 Khemia Industrial Perú
          </p>
          <div className="flex flex-col md:flex-row gap-4 mt-4 items-center justify-center">
            <Link
              href="/privacidad"
              title="Política de Privacidad"
              className="hover:text-blue-300"
            >
              Política de Privacidad
            </Link>
            <Link
              href="/terms-of-service"
              title="Condiciones de Servicio"
              className="hover:text-blue-300"
            >
              Condiciones de Servicio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
