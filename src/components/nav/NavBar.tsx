"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaBars } from "react-icons/fa";
import Cart from "../Cart/Cart";
import MobileMenu from "./MobileMenu";
import { motion } from "framer-motion";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  let timeoutId: NodeJS.Timeout;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const links = [
    { href: "/", text: "Inicio" },
    { href: "/productos", text: "Productos" },  
    { href: "/nosotros", text: "Nosotros" },
    { href: "/#Servicios", text: "Servicios" },
    { href: "/send", text: "Probar Correo" },
  ];

  const subCategories = [
    { href: `/productos?category=${encodeURIComponent("Avicolas y Agropecuarios")}`, text: "Avícolas y Agropecuarios" },
    { href: `/productos?category=${encodeURIComponent("Productos de Limpieza")}`, text: "Productos de Limpieza" },
    { href: `/productos?category=${encodeURIComponent("Agroindustria y Agroquimico")}`, text: "Agroindustria y Agroquímico" },
    { href: `/productos?category=${encodeURIComponent("Fertilizantes")}`, text: "Fertilizantes" },
  ];
  

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-white">
      <div className="flex h-16 items-center justify-between sm:px-10 px-5 md:px-20">
        <Link href="/" className="flex justify-center items-center">
          <Image
            src="/khemia_logotipo_dark.png"
            alt="Khemia Industrial Logo"
            width={180}
            height={20}
            priority
            className="hover:scale-105 transition-transform"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-10 items-center">
          <Link href="/" className="text-[#374151] font-semibold hover:text-azul-light">
            Inicio
          </Link>
          <div className="relative" onMouseEnter={() => {
            clearTimeout(timeoutId);
            setIsDropdownOpen(true);
          }} onMouseLeave={() => {
            timeoutId = setTimeout(() => setIsDropdownOpen(false), 300);
          }}>
            <Link href="/productos" className="text-[#374151] font-semibold hover:text-azul-light">
              Productos
            </Link>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute left-0 mt-2 w-56 bg-white border border-gray-200 shadow-lg rounded-lg overflow-hidden"
              >
                {subCategories.map((sub, index) => (
                  <Link
                    key={index}
                    href={sub.href}
                    className="block px-4 py-3 text-gray-700 hover:bg-azul-light hover:text-white transition-colors"
                  >
                    {sub.text}
                  </Link>
                ))}
              </motion.div>
            )}
          </div>

          {links.filter(link => link.text!="Inicio" && link.text!="Productos" ).map((link, index) => (
            <Link key={index} href={link.href} className="text-[#374151] font-semibold hover:text-azul-light">
              {link.text}
            </Link>
          ))}
          <Cart />
        </nav>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex gap-2 items-center">
          <button className="hover:bg-gray-100 p-2 rounded-md transition-colors duration-300" onClick={() => setIsOpen(!isOpen)}>
            <FaBars className="w-5 h-5 text-gray-700" />
          </button>
          <Cart />
        </div>

        {/* Mobile Menu */}
        <MobileMenu isOpen={isOpen} links={links} onClose={() => setIsOpen(false)} />
      </div>
    </header>
  );
}
