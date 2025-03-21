import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaTiktok, FaInstagram, FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaXTwitter, FaLocationDot } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Columna Izquierda - Enlaces */}
          <div className="text-center md:text-left">
            <h3 className="font-semibold text-xl mb-4">Relacionados</h3>
            <nav className="flex flex-col space-y-2 text-sm text-gray-400">
              <Link href="#" className="hover:text-blue-300">Sobre Nosotros</Link>
              <Link href="#" className="hover:text-blue-300">Productos</Link>
              <Link href="#" className="hover:text-blue-300">Servicios</Link>
              <Link href="#" className="hover:text-blue-300">Contacto</Link>
            </nav>
          </div>

          {/* Columna Central - Logo y Frase */}
          <div className="flex flex-col items-center text-center">
            <Image
              src="/khemia_logotype.webp"
              alt="Khemia Industrial Logo"
              width={200}
              height={60}
              className="mb-4"
            />
            <p className="text-sm italic max-w-md text-gray-400">
              "El éxito comienza desde que empiezas a pensar que sí puedes"
            </p>
          </div>

          {/* Columna Derecha - Redes Sociales */}
          <div className="text-center">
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
          <a href="https://www.iubenda.com/privacy-policy/43565732/" title="Política de Privacidad ">Política de Privacidad</a>
        </div>
      </div>
    </footer>
  );
}