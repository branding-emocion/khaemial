"use client";
import { LinkMenu } from "@/types/linksMenu";
import Link from "next/link";
import { useEffect, useState } from "react";
import MobileMenu from "./MobileMenu";
import { FaShoppingCart, FaBars } from "react-icons/fa";
import Image from "next/image";
import Cart from "../Cart/Cart";
import { useSession } from "next-auth/react";
import SignOut from "../page/GoogleServices/SignOut";
import SignIn from "../page/GoogleServices/SignIn";
import UserAvatar from "../page/GoogleServices/UserAvatar";
export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const { data: session } = useSession();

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

  const links: LinkMenu[] = [
    { href: "/", text: "Inicio" },
    { href: "/productos", text: "Productos" },
    { href: "/nosotros", text: "Nosotros" },
    { href: "/#Servicios", text: "Servicios" },
    { href: "/contacto", text: "Contacto" },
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
          <div className="flex gap-6 items-center">
            {links.map((link, index) => (
              <NavLink
                key={index}
                href={link.href}
                text={link.text}
                inverted={hasScrolled}
              />
            ))}
            {session?.user?.name ? (
              <div className="flex gap-2 items-center">
                <UserAvatar />
                <SignOut />
              </div>
            ) : (
              <SignIn inverted={hasScrolled} />
            )}
          </div>
          <Cart />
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
          <Cart />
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
