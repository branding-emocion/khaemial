"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaTiktok, FaInstagram, FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaXTwitter, FaLocationDot } from "react-icons/fa6";

export default function Footer() {
  const [config, setConfig] = useState<any>(null);

  useEffect(() => {
    fetch("/api/firebase/config")
      .then((r) => r.json())
      .then(({ data }) => setConfig(data))
      .catch(() => {});
  }, []);

  const c: any = config || {};
  const social = c.social || {};

  return (
    <footer className="bg-azul text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8 gap-10 mb-8">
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
                &ldquo;El éxito comienza desde que empiezas a pensar que sí puedes&rdquo;
              </p>
            </div>
          </div>

          <div className="order-2 md:order-1">
            <h3 className="font-semibold text-xl mb-4 text-center">
              Relacionados
            </h3>
            <nav className="flex flex-col space-y-2 text-center text-sm text-white/70 gap-2">
              <Link href="/nosotros" className="hover:text-blue-300 transition-colors">
                Sobre Nosotros
              </Link>
              <Link href="/productos" className="hover:text-blue-300 transition-colors">
                Productos
              </Link>
              <Link href="/#Servicios" className="hover:text-blue-300 transition-colors">
                Servicios
              </Link>
              <Link href="/contacto" className="hover:text-blue-300 transition-colors">
                Contacto
              </Link>
            </nav>
          </div>

          <div className="order-3 flex flex-col items-center">
            <h3 className="font-semibold text-xl mb-4">Conecta con Nosotros</h3>
            <div className="flex justify-center space-x-4">
              {social.tiktok && (
                <Link href={social.tiktok} className="hover:text-blue-300">
                  <FaTiktok className="w-6 h-6 text-gray-400 hover:scale-105" />
                </Link>
              )}
              {social.twitter && (
                <Link href={social.twitter} className="hover:text-blue-300">
                  <FaXTwitter className="w-6 h-6 text-gray-400 hover:scale-105" />
                </Link>
              )}
              {social.facebook && (
                <Link href={social.facebook} className="hover:text-blue-300">
                  <FaFacebook className="w-6 h-6 text-gray-400 hover:scale-105" />
                </Link>
              )}
              {social.instagram && (
                <Link href={social.instagram} className="hover:text-blue-300">
                  <FaInstagram className="w-6 h-6 text-gray-400 hover:scale-105" />
                </Link>
              )}
              {!social.tiktok && !social.twitter && !social.facebook && !social.instagram && (
                <p className="text-sm text-white/40">Próximamente</p>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6 text-sm text-gray-300 text-center">
          <div className="grid md:grid-cols-3 gap-6 place-items-center">
            {(c.address || c.city) && (
              <div className="flex items-center gap-2">
                <FaLocationDot className="w-4 h-4 text-blue-300" />
                <p>{[c.address, c.city, c.country].filter(Boolean).join(", ")}</p>
              </div>
            )}
            {c.email && (
              <div className="flex items-center gap-2">
                <MdEmail className="w-4 h-4 text-blue-300" />
                <Link href={`mailto:${c.email}`} className="hover:text-blue-300">
                  {c.email}
                </Link>
              </div>
            )}
            {c.phone && (
              <div className="flex items-center gap-2">
                <FaPhoneAlt className="w-4 h-4 text-blue-300" />
                <Link href={`tel:${c.phone}`} className="hover:text-blue-300">
                  {c.phone}
                </Link>
              </div>
            )}
          </div>

          <p className="mt-6 text-gray-400 text-sm">
            Copyright &copy; {new Date().getFullYear()} {c.companyName || "Khemia Industrial Perú"}
          </p>
          <div className="flex flex-col md:flex-row gap-4 mt-4 items-center justify-center">
            <Link href="/privacidad" title="Política de Privacidad" className="hover:text-blue-300">
              Política de Privacidad
            </Link>
            <Link href="/terms-of-service" title="Condiciones de Servicio" className="hover:text-blue-300">
              Condiciones de Servicio
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
