"use client";
import { LinkMenu } from "@/types/linksMenu";
import CarritoIcon from "@/ux/icons/CarritoIcon";
import Link from "next/link";
import { useState } from "react";
import MobileMenu from "./MobileMenu";
import Image from "next/image";
import Cart from "../Cart/Cart";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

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
        <Link
          href="/"
          className="flex font-bold gap-2 items-center text-azul-masDark text-lg md:text-xl"
        >
          <Image
            src="/khemia_logotipo_dark.png"
            alt="Khemia Industrial Logo"
            width={220}
            height={20}
            priority={true}
            className="hover:scale-105 transition-transform w-auto h-auto"
          />
          {/* <p>Khemia Industrial</p> */}
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-16 items-center">
          <div className="flex gap-6 items-center">
            {links.map((link, index) => (
              <Link
                href={link.href}
                key={index}
                className="text-[#374151] transition-colors duration-300 hover:text-azul-light font-semibold"
              >
                {link.text}
              </Link>
            ))}
          </div>
          {/* <button onClick={openTrolley}>
            <CarritoIcon size={24} color={"#1A237E"} />
          </button> */}
          <Cart></Cart>
        </nav>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex gap-6 items-center">
          <button className="" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#1A237E"
                  d="M18.3 5.71L12 12l-6.3-6.29-1.42 1.42L10.59 13.4l-6.3 6.3 1.42 1.42L12 14.82l6.3 6.3 1.42-1.42-6.3-6.3 6.3-6.29-1.42-1.42z"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#1A237E"
                  d="M3 18h18v-2H3v2zM3 13h18v-2H3v2zM3 6v2h18V6H3z"
                />
              </svg>
            )}
          </button>
          {/* <button onClick={openTrolley}>
            <CarritoIcon size={24} color={"#1A237E"} />
          </button> */}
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
