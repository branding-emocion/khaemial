"use client";
import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";

export default function TerminosCondiciones() {
  const [activeSection, setActiveSection] = useState("terminos");

  const handleSectionClick = (section: string) => {
    setActiveSection(section);
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Head>
        <title>Términos y Condiciones | Khemia Industrial</title>
        <meta
          name="description"
          content="Términos y condiciones de Khemia Industrial"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar - Tabla de contenidos */}
          <div className="md:col-span-1 bg-gray-50 p-4 rounded-lg shadow-sm h-fit sticky top-24">
            <h3 className="text-xl font-semibold text-azul border-b border-gray-200 pb-2 mb-4">
              Índice
            </h3>
            <nav className="space-y-2">
              {[
                { id: "terminos", name: "Términos" },
                { id: "licencia", name: "Licencia de Uso" },
                { id: "descargo", name: "Descargo de responsabilidad" },
                { id: "limitaciones", name: "Limitaciones" },
                { id: "precision", name: "Precisión de los materiales" },
                { id: "enlaces", name: "Enlaces" },
                { id: "modificaciones", name: "Modificaciones" },
                { id: "ley-aplicable", name: "Ley Aplicable" },
                { id: "contacto", name: "Contacto" },
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleSectionClick(item.id)}
                  className={`cursor-pointer px-3 py-2 rounded ${
                    activeSection === item.id
                      ? "bg-azul-light text-white"
                      : "hover:bg-gray-200 text-azul-dark"
                  }`}
                >
                  {item.name}
                </div>
              ))}
            </nav>

            <div className="mt-8 bg-azul text-white p-4 rounded-lg">
              <h4 className="font-semibold text-lg mb-2">¿Necesita ayuda?</h4>
              <p className="text-sm mb-4">
                Si tiene alguna pregunta sobre nuestros términos y condiciones,
                no dude en ponerse en contacto con nuestro equipo legal.
              </p>
              <div className="mt-4 pt-4 border-t border-azul-dark">
                <p className="text-sm">
                  Estamos comprometidos con la transparencia y el cumplimiento
                  legal en todas nuestras operaciones.
                </p>
                <button className="mt-3 bg-white text-azul px-4 py-2 rounded hover:bg-gray-100 transition duration-200 font-medium text-sm">
                  Contactarnos
                </button>
              </div>
            </div>
          </div>

          {/* Contenido principal */}
          <div className="md:col-span-3 bg-white p-6 rounded-lg shadow-sm">
            <header className="mb-8">
              <h1 className="text-3xl font-bold text-azul mb-2">
                Términos y Condiciones de Khemia Industrial
              </h1>
              <p className="text-gray-600">
                Bienvenido a los términos y condiciones de Khemia Industrial.
                Por favor, lea atentamente estos términos y condiciones antes de
                utilizar nuestro sitio web o adquirir nuestros productos y
                servicios.
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Última actualización: 24 marzo 2025
              </p>
            </header>

            <section id="terminos" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                1. Términos
              </h2>
              <p className="mb-4">
                Al acceder al sitio web de Khemia Industrial, acepta estar
                sujeto a estos términos de servicio, todas las leyes y
                regulaciones aplicables, y acepta que es responsable de cumplir
                con las leyes locales aplicables. Si no está de acuerdo con
                alguno de estos términos, tiene prohibido utilizar o acceder a
                este sitio. Los materiales contenidos en este sitio web están
                protegidos por las leyes aplicables de derechos de autor y
                marcas registradas.
              </p>
              <p>
                Al realizar compras de nuestros productos químicos, acepta
                cumplir con las normativas de seguridad y manejo de productos
                químicos correspondientes a su localidad.
              </p>
            </section>

            <section id="licencia" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                2. Licencia de Uso
              </h2>
              <p className="mb-4">
                Se concede permiso para descargar temporalmente una copia de los
                materiales (información o software) en el sitio web de Khemia
                Industrial para visualización personal y transitoria, no
                comercial. Esta es la concesión de una licencia, no una
                transferencia de título, y bajo esta licencia no puede:
              </p>

              <ul className="list-disc pl-6 space-y-2 mb-4">
                <li>Modificar o copiar los materiales;</li>
                <li>
                  Usar los materiales para cualquier propósito comercial, o para
                  cualquier exhibición pública (comercial o no comercial);
                </li>
                <li>
                  Intentar descompilar o aplicar ingeniería inversa a cualquier
                  software contenido en el sitio web de Khemia Industrial;
                </li>
                <li>
                  Eliminar cualquier nota de derechos de autor u otras
                  anotaciones de propiedad de los materiales; o
                </li>
                <li>
                  Transferir los materiales a otra persona o 'reflejar' los
                  materiales en cualquier otro servidor.
                </li>
              </ul>

              <p>
                Esta licencia se terminará automáticamente si viola alguna de
                estas restricciones y puede ser terminada por Khemia Industrial
                en cualquier momento. Al finalizar su visualización de estos
                materiales o al finalizar esta licencia, debe destruir cualquier
                material descargado en su posesión, ya sea en formato
                electrónico o impreso.
              </p>
            </section>

            <section id="descargo" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                3. Descargo de responsabilidad
              </h2>
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <p className="mb-3">
                  Los materiales en el sitio web de Khemia Industrial se
                  proporcionan «tal cual». Khemia Industrial no ofrece
                  garantías, expresas o implícitas, y por la presente renuncia y
                  niega todas las demás garantías, incluidas, sin limitación,
                  las garantías implícitas o condiciones de comerciabilidad,
                  idoneidad para un propósito particular o no infracción de la
                  propiedad intelectual u otras violaciones de derechos.
                </p>
                <p>
                  Además, Khemia Industrial no garantiza ni hace declaraciones
                  sobre la precisión, los resultados probables o la fiabilidad
                  del uso de los materiales en su sitio web o en relación con
                  dichos materiales o en cualquier sitio vinculado a este sitio.
                </p>
              </div>
              <div className="bg-azul-50 p-4 rounded-lg border border-azul-100">
                <p className="font-medium text-azul-dark mb-2">Importante:</p>
                <p className="text-sm">
                  Los productos químicos comercializados por Khemia Industrial
                  deben ser utilizados siguiendo estrictamente las indicaciones
                  de uso y las hojas de seguridad proporcionadas. El uso
                  inadecuado de productos químicos puede resultar en daños a la
                  salud, propiedad o al medio ambiente.
                </p>
              </div>
            </section>

            <section id="limitaciones" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                4. Limitaciones
              </h2>
              <p className="mb-4">
                En ningún caso Khemia Industrial o sus proveedores serán
                responsables de ningún daño (incluidos, entre otros, daños por
                pérdida de datos o ganancias, o debido a la interrupción del
                negocio) que surjan del uso o la imposibilidad de usar los
                materiales o productos de Khemia Industrial, incluso si Khemia
                Industrial o un representante autorizado de Khemia Industrial ha
                sido notificado oralmente o por escrito sobre la posibilidad de
                tales daños.
              </p>
              <p>
                Dado que algunas jurisdicciones no permiten limitaciones en las
                garantías implícitas, o limitaciones de responsabilidad por
                daños consecuentes o incidentales, estas limitaciones pueden no
                aplicarse a usted.
              </p>
            </section>

            <section id="precision" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                5. Precisión de los materiales
              </h2>
              <p className="mb-4">
                Los materiales que aparecen en el sitio web de Khemia Industrial
                podrían incluir errores técnicos, tipográficos o fotográficos.
                Khemia Industrial no garantiza que ninguno de los materiales en
                su sitio web sea preciso, completo o actual. Khemia Industrial
                puede hacer cambios en los materiales contenidos en su sitio web
                en cualquier momento sin previo aviso. Sin embargo, Khemia
                Industrial no se compromete a actualizar los materiales.
              </p>
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-100">
                <p className="text-sm">
                  Las especificaciones técnicas, composición y características
                  de los productos pueden ser modificadas sin previo aviso para
                  mejorar su calidad y eficacia. Consulte siempre la versión más
                  reciente de nuestras fichas técnicas disponibles en nuestro
                  sitio web o contactando directamente con nuestro servicio de
                  atención al cliente.
                </p>
              </div>
            </section>

            <section id="enlaces" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                6. Enlaces
              </h2>
              <p>
                Khemia Industrial no ha revisado todos los sitios vinculados a
                su sitio web y no es responsable del contenido de ningún sitio
                vinculado. La inclusión de cualquier enlace no implica
                aprobación por parte de Khemia Industrial del sitio. El uso de
                cualquier sitio web vinculado es bajo el propio riesgo del
                usuario.
              </p>
            </section>

            <section id="modificaciones" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                7. Modificaciones
              </h2>
              <p>
                Khemia Industrial puede revisar estos términos de servicio para
                su sitio web en cualquier momento sin previo aviso. Al utilizar
                este sitio web, acepta estar sujeto a la versión actual de estos
                términos de servicio.
              </p>
            </section>

            <section id="ley-aplicable" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                8. Ley Aplicable
              </h2>
              <p className="mb-4">
                Estos términos y condiciones se rigen e interpretan de acuerdo
                con las leyes de Perú y usted se somete irrevocablemente a la
                jurisdicción exclusiva de los tribunales en La
                Libertad-Trujillo, Perú.
              </p>
              <div className="bg-azul-50 p-4 rounded-lg">
                <p className="text-sm">
                  Para cualquier controversia que pudiera surgir por la
                  interpretación o cumplimiento del presente contrato, las
                  partes se someten a la jurisdicción de los tribunales
                  competentes de La Libertad-Trujillo, renunciando expresamente
                  a cualquier otro fuero que pudiera corresponderles.
                </p>
              </div>
            </section>

            <section id="contacto" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                9. Contacto
              </h2>
              <p className="mb-4">
                Si tiene alguna pregunta sobre estos Términos y Condiciones, por
                favor contáctenos:
              </p>
              <div className="p-4 border-l-4 border-azul-light bg-gray-50">
                <p className="font-medium">
                  Khemia Industrial - Av.05 de abril Mz "Q" Lt "3"
                </p>
                <p>Urb.Santa Sofia. La Libertad-Trujillo</p>
                <p className="mt-2">
                  <span className="font-medium">Correo electrónico:</span>
                  <a
                    href="mailto:comercial@khemiaindustrialperu.com"
                    className="text-azul-light hover:underline ml-1"
                  >
                    comercial@khemiaindustrialperu.com
                  </a>
                </p>
                <p className="mt-2">
                  <span className="font-medium">Teléfono:</span>
                  <span className="ml-1">+51 (044) 123-4567</span>
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
