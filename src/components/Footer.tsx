import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaTiktok, FaInstagram, FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaXTwitter, FaLocationDot } from "react-icons/fa6";
export default function Footer() {
  return (
    <footer className="bg-azul text-white py-12">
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
            <div className=" w-full h-full flex items-center justify-center">
              <div className="flex space-x-4 justify-center ">
                <Link
                  href="#"
                  className="hover:text-blue-300 transition-colors"
                >
                  <FaTiktok className="w-6 h-6 text-[#B3DAF9] hover:scale-105 transition-transform" />
                  <span className="sr-only">TikTok</span>
                </Link>
                <Link
                  href="#"
                  className="hover:text-blue-300 transition-colors"
                >
                  <FaXTwitter className="w-6 h-6 text-[#B3DAF9] hover:scale-105 transition-transform" />
                  <span className="sr-only">Twitter</span>
                </Link>
                <Link
                  href="#"
                  className="hover:text-blue-300 transition-colors"
                >
                  <FaFacebook className="w-6 h-6 text-[#B3DAF9] hover:scale-105 transition-transform" />
                  <span className="sr-only">Facebook</span>
                </Link>
                <Link
                  href="#"
                  className="hover:text-blue-300 transition-colors"
                >
                  <FaInstagram className="w-6 h-6 text-[#B3DAF9] hover:scale-105 transition-transform" />
                  <span className="sr-only">Instagram</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 mt-8">
          <div className="grid md:grid-cols-3 grid-cols-1 md:gap-4 gap-6 text-sm text-gray-300 place-items-center">
            <div className="flex flex-col md:flex-row md:justify-end gap-4 items-center">
              <FaLocationDot className="inline-block w-4 h-4 text-azul-light" />
              <p className="text-wrap">
                Av. 05 de abril Mz "Q" Lt "3" <br />
                Urb.Santa Sofia. Trujillo, Perú
              </p>
            </div>
            <div className="flex gap-4">
              <Link
                href="mailto:comercial@khemiaindustrialperu.com"
                className="hover:text-blue-300 transition-colors flex gap-2 md:flex-row flex-col items-center"
              >
                <MdEmail className="inline-block w-4 h-4 text-azul-light" />
                <p>comercial@khemiaindustrialperu.com</p>{" "}
              </Link>
            </div>
            <div className="flex flex-col md:flex-row md:justify-end gap-4">
              <Link
                href="tel:+51977156411"
                className="hover:text-blue-300 transition-colors flex gap-2 md:flex-row flex-col md:items-start items-center"
              >
                <FaPhoneAlt className="inline-block w-4 h-4 text-azul-light" />
                +51 977 156 411
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
