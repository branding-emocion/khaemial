"use client";
import { LinkMenu } from "@/types/linksMenu";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaBars } from "react-icons/fa";
import Cart from "../Cart/Cart";
import { useSession } from "next-auth/react";
import SignOut from "../page/GoogleServices/SignOut";
import SignIn from "../page/GoogleServices/SignIn";
import UserAvatar from "../page/GoogleServices/UserAvatar";
import MobileMenu from "./MobileMenu";
import { motion } from "framer-motion";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { data: session } = useSession();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  let timeoutId: NodeJS.Timeout;

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
        setIsOpen(false);
      }
    };

    const handleScroll = () => {
      if (window.scrollY > 10) {
        setHasScrolled(true);
      } else {
        setHasScrolled(false);
      }
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    // Verificar scroll inicial
    handleScroll();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const links = [
    { href: "/", text: "Inicio" },
    { href: "/productos", text: "Productos" },
    { href: "/nosotros", text: "Nosotros" },
    { href: "/#Servicios", text: "Servicios" },
    { href: "/contacto", text: "Contacto" },
  ];

  const subCategories = [
    {
      href: `/productos?category=${encodeURIComponent(
        "Avicolas y Agropecuarios"
      )}`,
      text: "Avícolas y Agropecuarios",
    },
    {
      href: `/productos?category=${encodeURIComponent(
        "Productos de Limpieza"
      )}`,
      text: "Productos de Limpieza",
    },
    {
      href: `/productos?category=${encodeURIComponent(
        "Agroindustria y Agroquimico"
      )}`,
      text: "Agroindustria y Agroquímico",
    },
    {
      href: `/productos?category=${encodeURIComponent("Fertilizantes")}`,
      text: "Fertilizantes",
    },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        hasScrolled
          ? "border-white/10 bg-azul-contrast shadow-md"
          : "border-black/10 "
      }`}
    >
      <div className="flex h-16 items-center justify-between sm:px-10 px-5 md:px-20">
        <Link href="/" className="flex justify-center items-center">
          <Image
            src={
              hasScrolled
                ? "/khemia_logotype.webp"
                : "/khemia_logotype_dark.webp"
            }
            alt="Khemia Industrial Logo"
            width={180}
            height={20}
            priority={true}
            className="hover:scale-105 transition-transform"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-10 items-center">
          <Link
            href="/"
            className={`font-semibold transition-colors duration-300 ${
              hasScrolled
                ? "text-white hover:text-azul-light"
                : "text-[#374151] hover:text-azul-light"
            }`}
          >
            Inicio
          </Link>
          <div
            className="relative"
            onMouseEnter={() => {
              clearTimeout(timeoutId);
              setIsDropdownOpen(true);
            }}
            onMouseLeave={() => {
              timeoutId = setTimeout(() => setIsDropdownOpen(false), 300);
            }}
          >
            <Link
              href="/productos"
              className={`font-semibold transition-colors duration-300 ${
                hasScrolled
                  ? "text-white hover:text-azul-light"
                  : "text-[#374151] hover:text-azul-light"
              }`}
            >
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
          {links
            .filter((link) => link.text != "Inicio" && link.text != "Productos")
            .map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className={`font-semibold transition-colors duration-300 ${
                  hasScrolled
                    ? "text-white hover:text-azul-light"
                    : "text-[#374151] hover:text-azul-light"
                }`}
              >
                {link.text}
              </Link>
            ))}
          <SignIn inverted={hasScrolled}></SignIn>
          <Cart inverted={hasScrolled} />
        </nav>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex gap-2 items-center">
          <button
            className={`p-2 rounded-md transition-colors duration-300 ${
              hasScrolled ? "hover:bg-gray-700" : "hover:bg-gray-100"
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            <FaBars
              className={`w-5 h-5 transition-colors duration-300 ${
                hasScrolled ? "text-white" : "text-gray-700"
              }`}
            />
          </button>
          <Cart inverted={hasScrolled} />
        </div>

        {/* Mobile Menu */}
        <MobileMenu
          isOpen={isOpen}
          links={links}
          onClose={() => setIsOpen(false)}
          inverted={hasScrolled}
        />
      </div>
    </header>
  );
}

interface NavLinkProps {
  href: string;
  text: string;
  inverted: boolean;
}

function NavLink({ href, text, inverted }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`transition-colors duration-300 font-semibold ${
        inverted
          ? "text-white hover:text-azul-light"
          : "text-azul-contrast hover:text-azul-light"
      }`}
    >
      {text}
    </Link>
  );
}
