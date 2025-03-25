"use client";
import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import Image from "next/image";

export default function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState("resumen");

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
        <title>Política de Privacidad | Khemia Industrial</title>
        <meta
          name="description"
          content="Política de privacidad de Khemia Industrial"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <section className="flex-grow container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar - Tabla de contenidos */}
          <div className="md:col-span-1 bg-gray-50 p-4 rounded-lg shadow-sm h-fit sticky top-24">
            <h3 className="text-xl font-semibold text-azul border-b border-gray-200 pb-2 mb-4">
              Índice
            </h3>
            <nav className="space-y-2">
              {[
                { id: "resumen", name: "Resumen" },
                { id: "titular", name: "Titular y Responsable" },
                { id: "tipos", name: "Tipos de Datos" },
                { id: "modalidad", name: "Modalidad y lugar" },
                { id: "finalidad", name: "Finalidad del Tratamiento" },
                { id: "detalle", name: "Información detallada" },
                // { id: "cookies", name: "Política de Cookies" },
                // { id: "ue", name: "Usuarios en la UE" },
                // { id: "adicional", name: "Información adicional" },
                // { id: "definiciones", name: "Definiciones" },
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
              <h4 className="font-semibold text-lg mb-2">
                ¿Cómo podemos ayudarle?
              </h4>
              <ul className="space-y-2 list-disc list-inside text-sm">
                <li>
                  Pedirnos conocer y acceder a la información que tenemos sobre
                  usted
                </li>
                <li>
                  Pedirnos que corrijamos información que tenemos sobre usted
                </li>
                <li>Ejercitar su derecho al olvido</li>
                <li>Pedirnos portar sus datos a otro servicio</li>
              </ul>
              <div className="mt-4 pt-4 border-t border-azul-dark">
                <p className="text-sm">
                  Aunque intentamos crear una experiencia de usuario positiva,
                  entendemos que en ocasiones pueden surgir problemas.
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
                Política de privacidad
              </h1>
              <p className="text-gray-600">
                Bienvenido a la política de privacidad de Khemia Industrial.
                Esta política le ayudará a entender qué datos recogemos, por qué
                los recogemos y qué derechos tiene usted al respecto.
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Última revisión: 21 marzo 2025
              </p>
            </header>

            <section id="resumen" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                Resumen
              </h2>
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-semibold text-azul mb-2">
                    Datos que recogemos automáticamente
                  </h3>
                  <p className="mb-4">
                    Recogemos datos sobre usted automáticamente, por ejemplo,
                    cuando visita Khemia Industrial.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-3 rounded shadow-sm">
                      <h4 className="font-medium text-azul-dark mb-1">
                        Rastreadores
                      </h4>
                      <ul className="text-sm list-disc list-inside text-gray-700">
                        <li>Datos de uso</li>
                        <li>Cantidad de Usuarios</li>
                        <li>Estadísticas de sesión</li>
                      </ul>
                    </div>

                    <div className="bg-white p-3 rounded shadow-sm">
                      <h4 className="font-medium text-azul-dark mb-1">
                        Terceros de confianza
                      </h4>
                      <ul className="text-sm list-disc list-inside text-gray-700">
                        <li>Google LLC</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 bg-white p-3 rounded shadow-sm">
                    <h4 className="font-medium text-azul-dark mb-1">
                      Cómo los usamos
                    </h4>
                    <ul className="text-sm list-disc list-inside text-gray-700">
                      <li>Estadísticas</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section id="titular" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                Titular y Responsable del tratamiento de los Datos
              </h2>
              <div className="p-4 border-l-4 border-azul-light bg-gray-50">
                <p className="font-medium">
                  Khemia Industrial - Av.05 de abril Mz "Q" Lt "3"
                </p>
                <p>Urb.Santa Sofia. La Libertad-Trujillo</p>
                <p className="mt-2">
                  <span className="font-medium">
                    Correo electrónico de contacto del Titular:
                  </span>
                  <a
                    href="mailto:comercial@khemiaindustrialperu.com"
                    className="text-azul-light hover:underline ml-1"
                  >
                    comercial@khemiaindustrialperu.com
                  </a>
                </p>
              </div>
            </section>

            <section id="tipos" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                Tipos de Datos que recogemos
              </h2>
              <div className="space-y-4">
                <p>
                  Entre las clases de Datos Personales que recoge esta
                  Aplicación, ya sea directamente o a través de terceros, se
                  encuentran:
                </p>

                <ul className="list-disc list-inside pl-4 space-y-1">
                  <li>Rastreadores</li>
                  <li>Datos de uso</li>
                  <li>Cantidad de Usuarios</li>
                  <li>Estadísticas de sesión</li>
                </ul>

                <p className="text-sm text-gray-600 mt-4">
                  La información completa referente a cada categoría de Datos
                  Personales que se recogen se proporciona en las secciones de
                  la presente política de privacidad dedicadas a tal fin o
                  mediante textos explicativos específicos que se muestran antes
                  de la recogida de dichos Datos.
                </p>

                <p className="text-sm text-gray-600">
                  Los Datos Personales podrán ser proporcionados libremente por
                  el Usuario o, en caso de los Datos de Uso, serán recogidos
                  automáticamente cuando se utilice esta Aplicación.
                </p>

                <div className="bg-azul-50 p-4 rounded-lg border border-azul-100 mt-4">
                  <p className="text-sm">
                    Salvo que se indique lo contrario, todos los Datos
                    solicitados por esta Aplicación son obligatorios y la
                    negativa a proporcionarlos podrá imposibilitar que esta
                    Aplicación pueda proceder a la prestación de sus servicios.
                    En los casos en los que esta Aplicación indique
                    específicamente que ciertos Datos no son obligatorios, los
                    Usuarios serán libres de no comunicar tales Datos sin que
                    esto tenga consecuencia alguna sobre la disponibilidad o el
                    funcionamiento del Servicio.
                  </p>
                  <p className="text-sm mt-2">
                    Los Usuarios que tengan dudas sobre qué Datos son
                    obligatorios pueden contactar con el Titular.
                  </p>
                </div>

                <p className="text-sm text-gray-600 mt-2">
                  El uso de Cookies - o de otras herramientas de seguimiento -
                  por parte de esta Aplicación o por los titulares de servicios
                  de terceros utilizados por esta Aplicación tiene como
                  finalidad la prestación del Servicio solicitado por el
                  Usuario, además de cualesquiera otras finalidades que se
                  describan en el presente documento y en la Política de
                  Cookies.
                </p>

                <p className="text-sm text-gray-600 font-medium mt-4">
                  El Usuario asume la responsabilidad respecto de los Datos
                  Personales de terceros que se obtengan, publiquen o compartan
                  a través de esta Aplicación.
                </p>
              </div>
            </section>

            {/* Continuar con las demás secciones... */}
            <section id="modalidad" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                Modalidad y lugar del tratamiento de los Datos recogidos
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium text-azul mb-2">
                    Modalidades de Tratamiento
                  </h3>
                  <p className="mb-3">
                    El Titular tratará los Datos de los Usuarios de manera
                    adecuada y adoptará las medidas de seguridad apropiadas para
                    impedir el acceso, la revelación, alteración o destrucción
                    no autorizados de los Datos.
                  </p>
                  <p>
                    El tratamiento de Datos se realizará mediante ordenadores
                    y/o herramientas informáticas, siguiendo procedimientos y
                    modalidades organizativas estrictamente relacionadas con las
                    finalidades señaladas. Además del Titular, en algunos casos
                    podrán acceder a los Datos ciertas categorías de personas
                    autorizadas, relacionadas con el funcionamiento de esta
                    Aplicación (administración, ventas, marketing, departamento
                    jurídico y de administración de sistemas) o contratistas
                    externos que presten servicios al Titular (tales como
                    proveedores externos de servicios técnicos, empresas de
                    mensajería, empresas de hosting, empresas de informática,
                    agencias de comunicación) que serán nombrados por el Titular
                    como Encargados del Tratamiento, si fuera necesario. Se
                    podrá solicitar al Titular en cualquier momento una lista
                    actualizada de dichas personas.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-azul mb-2">Lugar</h3>
                  <p className="mb-3">
                    Los Datos se tratan en las oficinas del Titular, así como en
                    cualquier otro lugar en el que se encuentren situadas las
                    partes implicadas en dicho proceso de tratamiento.
                  </p>
                  <p>
                    Dependiendo de la localización de los Usuarios, las
                    transferencias de Datos pueden implicar la transferencia de
                    los Datos de los Usuarios a otro país diferente al suyo
                    propio. Para más información sobre el lugar de tratamiento
                    de dichos Datos transferidos, los Usuarios podrán consultar
                    la sección que contiene los detalles sobre el tratamiento de
                    los Datos Personales.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-azul mb-2">
                    Período de conservación
                  </h3>
                  <p>
                    Salvo que se indique lo contrario en el presente documento,
                    los Datos Personales serán tratados y conservados durante el
                    tiempo necesario y para la finalidad por la que han sido
                    recogidos y podrán conservarse durante más tiempo debido a
                    una obligación legal pertinente o sobre la base del
                    consentimiento de los Usuarios.
                  </p>
                </div>
              </div>
            </section>

            <section id="finalidad" className="mb-12">
              <h2 className="text-2xl font-semibold text-azul-dark border-b border-gray-200 pb-2 mb-4">
                Finalidad del Tratamiento de los Datos recogidos
              </h2>
              <p className="mb-4">
                Los Datos relativos al Usuario son recogidos para permitir al
                Titular prestar su Servicio, cumplir sus obligaciones legales,
                responder a solicitudes de ejecución, proteger sus derechos e
                intereses (o los de sus Usuarios o terceros), detectar cualquier
                actividad maliciosa o fraudulenta, así como para las siguientes
                finalidades:
              </p>
              <div className="bg-azul-50 p-4 rounded-lg">
                <p className="font-medium text-azul">Estadísticas</p>
              </div>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
