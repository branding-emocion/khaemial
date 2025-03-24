"use client";
import Link from "next/link"
import { Home, ArrowLeft, Search, HelpCircle } from "lucide-react"
import { useEffect, useState } from "react";


const NotFound = () => {

    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
      setIsVisible(true)
    }, [])
  
    return (
      <div className="min-h-[90vh] flex items-center justify-center p-6">
        <div
          className={`max-w-5xl w-full mx-auto transition-opacity duration-500 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="grid md:grid-cols-12">
              {/* Barra lateral */}
              <div className="md:col-span-4 bg-gradient-to-br from-azul-contrast to-azul-dark text-white p-8 md:p-10">
                <div className="h-full flex flex-col">
                  <div className="mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 mb-4">
                      <HelpCircle className="h-6 w-6 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold">404</h2>
                    <p className="text-blue-100 mt-2">Página no encontrada</p>
                  </div>
  
                  <div className="space-y-6 mt-auto">
                    <div>
                      <h3 className="text-sm font-medium text-blue-100 mb-2">Soporte</h3>
                      <p className="text-sm text-blue-50">
                        Si necesita ayuda, nuestro equipo de soporte está disponible 24/7.
                      </p>
                    </div>
  
                    <div>
                      <h3 className="text-sm font-medium text-blue-100 mb-2">Contacto</h3>
                      <p className="text-sm text-blue-50">
                        soporte@khemia.com
                        <br />
                        +51 977 156 411
                      </p>
                    </div>
                  </div>
                </div>
              </div>
  
              {/* Contenido principal */}
              <div className="md:col-span-8 p-8 md:p-10">
                <div className="max-w-2xl">
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                    No pudimos encontrar la página que busca
                  </h1>
                  <p className="text-gray-600 mb-8">
                    La página solicitada no existe o ha sido movida a otra ubicación. Le recomendamos verificar la URL o
                    utilizar las siguientes opciones para encontrar lo que busca.
                  </p>
  
                  <div className="flex flex-col sm:flex-row gap-4 mb-8">
                    <Link
                      href="/"
                      className="flex items-center justify-center gap-2 bg-azul-contrast hover:bg-azul-dark text-white px-6 py-3 rounded-md font-medium transition-colors"
                    >
                      <Home className="h-5 w-5" />
                      Página principal
                    </Link>
                    <button
                      onClick={() => window.history.back()}
                      className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-800 border border-gray-300 px-6 py-3 rounded-md font-medium transition-colors"
                    >
                      <ArrowLeft className="h-5 w-5" />
                      Página anterior
                    </button>
                  </div>
  
                  <div className="relative mb-8">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Buscar en el sitio..."
                      className="block w-full pl-10 pr-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
  
                  <div className="border-t border-gray-100 pt-6">
                    <h2 className="text-sm font-medium text-gray-500 mb-4">Enlaces populares</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {[
                        { href: "/", text: "Inicio" },
                        { href: "/productos", text: "Productos" },
                        { href: "/nosotros", text: "Nosotros" },
                        { href: "/#Servicios", text: "Servicios" },
                        { href: "/contacto", text: "Contacto" },
                      ].map((link, index) => (
                        <Link
                          key={index}
                          href={link.href}
                          className="px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-md text-sm transition-colors text-center"
                        >
                          {link.text}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
}

export default NotFound