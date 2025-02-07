"use client";
import { LinkMenu } from "@/types/linksMenu";
import CarritoIcon from "@/ux/icons/CarritoIcon";
import KhemiaIcon from "@/ux/icons/KhemiaIcon";
import Link from "next/link";
import { useEffect, useState } from "react";
import MobileMenu from "./MobileMenu";
import { FaShoppingCart, FaBars  } from "react-icons/fa";


export default function NavBar() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
      const handleResize = () => {
        if (window.innerWidth > 1024) {
          console.log(window.innerWidth)
          setIsOpen(false);
        }
      }

      window.addEventListener("resize", handleResize);
      return () => {
        window.removeEventListener("resize", handleResize);
      }
    }, [])

    const openTrolley = () => {
        alert("Trolley not working yet :c")
    }
    const links: LinkMenu[] = [
        { href: "/", text: "Inicio" },
        { href: "/productos", text: "Productos" },
        { href: "/nosotros", text: "Nosotros" },
        { href: "/servicios", text: "Servicios" },
        { href: "/contacto", text: "Contacto" },
    ]

    return (
        <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-white">
            <div className="flex h-16 items-center justify-between px-10 md:px-20">
                <Link href="/" className="flex font-bold gap-2 items-center text-azul-light text-lg md:text-xl">
                    <KhemiaIcon size={32} color={"#1188E9"}/>
                    <p>Khemia Industrial</p>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex gap-10 items-center">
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
                    <button className="hover:bg-gray-100 p-2 rounded-md transition-colors duration-300" onClick={openTrolley}>
                        <FaShoppingCart className="w-5 h-5 text-gray-700 transition-colors duration-300"/>
                    </button>
                </nav>

                {/* Mobile Navigation */}
                <div className="lg:hidden flex gap-2 items-center">
                    <button className="hover:bg-gray-100 p-2 rounded-md transition-colors duration-300" onClick={() => setIsOpen(!isOpen)}>
                        <FaBars className="w-5 h-5 text-gray-700 transition-colors duration-300" />
                    </button>
                    <button className="hover:bg-gray-100 p-2 rounded-md transition-colors duration-300" onClick={openTrolley}>
                        <FaShoppingCart className="w-5 h-5 text-gray-700 transition-colors duration-300"/>
                    </button>
                </div>
                
                {/* Mobile Menu */}
                <MobileMenu isOpen={isOpen} links={links} onClose={() => setIsOpen(false)} />
            </div>
        </header>
    );

}