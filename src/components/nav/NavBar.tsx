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
  const { data: session } = useSession();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024) {
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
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
    <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-white">
      <div className="flex h-16 items-center justify-between sm:px-10 px-5 md:px-20">
        <Link href="/" className="flex justify-center items-center">
          <Image
            src="/khemia_logotipo_dark.png"
            alt="Khemia Industrial Logo"
            width={180}
            height={20}
            priority={true}
            className="hover:scale-105 transition-transform "
          />
          {/* <p>Khemia Industrial</p> */}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-10 items-center">
          <div className="flex gap-6 items-center">
            {links.map((link, index) => (
              <NavLink key={index} href={link.href} text={link.text} />
            ))}
            {session?.user?.name ? (
              <div className="flex gap-2 items-center">
                {/* <p>hay usuario, {session.user.name}</p> */}
                <UserAvatar></UserAvatar>
                <SignOut></SignOut>
              </div>
            ) : (
              <SignIn></SignIn>
            )}
          </div>
          {/* <FaShoppingCart className="w-5 h-5 text-gray-700 transition-colors duration-300" /> */}
          <Cart></Cart>
        </nav>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex gap-2 items-center">
          <button
            className="hover:bg-gray-100 p-2 rounded-md transition-colors duration-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            <FaBars className="w-5 h-5 text-gray-700 transition-colors duration-300" />
          </button>
          {/* <FaShoppingCart className="w-5 h-5 text-gray-700 transition-colors duration-300" /> */}
          <Cart></Cart>
        </div>

        {/* Mobile Menu */}
        <MobileMenu
          isOpen={isOpen}
          links={links}
          onClose={() => setIsOpen(false)}
        />
      </div>
    </header>
  );
}

function NavLink({ href, text }: LinkMenu) {
  return (
    <Link
      href={href}
      className="text-[#374151] transition-colors duration-300 hover:text-azul-light font-semibold"
    >
      {text}
    </Link>
  );
}
