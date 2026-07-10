"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { FaBars, FaChevronDown } from "react-icons/fa";
import Cart from "../Cart/Cart";
import { useSession } from "next-auth/react";
import SignOut from "../page/GoogleServices/SignOut";
import SignIn from "../page/GoogleServices/SignIn";
import UserAvatar from "../page/GoogleServices/UserAvatar";
import MobileMenu from "./MobileMenu";
import { motion, AnimatePresence } from "framer-motion";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { data: session } = useSession();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const pathname = usePathname();
  const [currentPath, setCurrentPath] = useState("");
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    setCurrentPath(pathname || "");
  }, [pathname]);
  let timeoutId: NodeJS.Timeout;

  // Detectar cambios en el hash de la URL
  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash);
    };

    // Establecer hash inicial
    setActiveHash(window.location.hash);

    // Escuchar cambios en el hash
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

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
            className={`font-semibold transition-colors duration-300 relative ${
              hasScrolled
                ? "text-white hover:text-azul-light"
                : "text-azul-contrast hover:text-azul-light"
            } ${currentPath === "/" ? "text-azul-light" : ""}`}
          >
            Inicio
            {currentPath === "/" && (
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-azul-light rounded-full"></span>
            )}
          </Link>
          <div
            className="relative"
            ref={dropdownRef}
            onMouseEnter={() => {
              clearTimeout(timeoutId);
              setIsDropdownOpen(true);
            }}
            onMouseLeave={() => {
              timeoutId = setTimeout(() => setIsDropdownOpen(false), 300);
            }}
          >
            <div className="flex items-center gap-1 cursor-pointer">
              <Link
                href="/productos"
                className={`font-semibold transition-colors duration-300 relative ${
                  hasScrolled
                    ? "text-white hover:text-azul-light"
                    : "text-azul-contrast hover:text-azul-light"
                } ${
                  currentPath === "/productos" ||
                  currentPath.startsWith("/productos/")
                    ? "text-azul-light"
                    : ""
                }`}
              >
                Productos
                {(currentPath === "/productos" ||
                  currentPath.startsWith("/productos/")) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-azul-light rounded-full"></span>
                )}
              </Link>
              <FaChevronDown
                className={`w-3 h-3 transition-all duration-300 ${
                  hasScrolled
                    ? "text-white group-hover:text-azul-light"
                    : "text-[#374151] group-hover:text-azul-light"
                } ${isDropdownOpen ? "rotate-180" : "rotate-0"}`}
              />
            </div>
            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 5, scale: 0.95 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="absolute left-0 mt-3 w-64 bg-white border border-gray-100 rounded-lg overflow-hidden shadow-lg backdrop-blur-sm"
                  style={{
                    boxShadow:
                      "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.05)",
                    borderTop: "3px solid var(--azul-light, #0099ff)",
                  }}
                >
                  <div className="py-2">
                    {subCategories.map((sub, index) => (
                      <Link
                        key={index}
                        href={sub.href}
                        className={`flex items-center px-5 py-3 hover:bg-gray-50 transition-all duration-200 ${
                          pathname === sub.href ||
                          pathname.includes(
                            encodeURIComponent(
                              sub.text.toLowerCase().replace(/ /g, "-")
                            )
                          )
                            ? "text-azul-light font-medium bg-gray-50"
                            : "text-gray-700 hover:text-azul-light"
                        }`}
                      >
                        <motion.span
                          initial={{ x: 0 }}
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                          className="block"
                        >
                          {sub.text}
                        </motion.span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {links
            .filter((link) => link.text != "Inicio" && link.text != "Productos")
            .map((link, index) => (
              <Link
                key={index}
                href={link.href}
                className={`font-semibold transition-colors duration-300 relative ${
                  hasScrolled
                    ? "text-white hover:text-azul-light"
                    : "text-[#374151] hover:text-azul-light"
                } ${
                  currentPath === link.href ||
                  (!link.href.includes("#") &&
                    currentPath.startsWith(link.href) &&
                    link.href !== "/") ||
                  (link.href.includes("#") &&
                    currentPath === "/" &&
                    activeHash === link.href.substring(link.href.indexOf("#")))
                    ? "text-azul-light"
                    : ""
                }`}
              >
                {link.text}
                {(currentPath === link.href ||
                  (!link.href.includes("#") &&
                    currentPath.startsWith(link.href) &&
                    link.href !== "/") ||
                  (link.href.includes("#") &&
                    currentPath === "/" &&
                    activeHash ===
                      link.href.substring(link.href.indexOf("#")))) && (
                  <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-azul-light rounded-full"></span>
                )}
              </Link>
            ))}
          {session?.user?.name ? (
            <div className="flex items-center px-4 py-4">
              <UserAvatar />
              <SignOut inverted={hasScrolled} />
            </div>
          ) : (
            <SignIn inverted={hasScrolled} />
          )}
          {/* <SignIn inverted={hasScrolled}></SignIn> */}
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
  const pathname = usePathname();
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const checkActive = () => {
      // Si es un enlace exacto o un enlace de sección sin hash
      if (pathname === href) {
        return true;
      }

      // Si es una subpágina (pero no para la página de inicio)
      if (!href.includes("#") && pathname.startsWith(href) && href !== "/") {
        return true;
      }

      // Si es un enlace con hash (sección en la página principal)
      if (href.includes("#") && pathname === "/") {
        const currentHash = window.location.hash;
        const linkHash = href.substring(href.indexOf("#"));
        return currentHash === linkHash;
      }

      return false;
    };

    setIsActive(checkActive());

    // Actualizar cuando cambie el hash
    const handleHashChange = () => {
      setIsActive(checkActive());
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [href, pathname]);

  return (
    <Link
      href={href}
      className={`transition-colors duration-300 font-semibold relative ${
        inverted
          ? "text-white hover:text-azul-light"
          : "text-azul-contrast hover:text-azul-light"
      } ${isActive ? "text-azul-light" : ""}`}
    >
      {text}
      {isActive && (
        <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-azul-light rounded-full"></span>
      )}
    </Link>
  );
}
