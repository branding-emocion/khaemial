"use client"
import { ChevronDown, ChevronRight, MapPin } from "lucide-react";
import { useState } from "react";


function ContactoPage() {

    const [openFaq, setOpenFaq] = useState<number | null>(null)

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index)
    }
  return (
    <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Map Section */}
        <div className="mt-12 grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-gray-200 rounded-xl overflow-hidden h-96 relative">
            {/* Placeholder for map */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white p-3 rounded-full shadow-md">
                <div className="bg-blue-600 rounded-full h-10 w-10 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 bg-white p-4 rounded-lg shadow-md">
              <h3 className="font-bold text-gray-800 mb-1">Khemia Inc.</h3>
              <p className="text-sm text-gray-600">Chat Beyond Limits Together</p>
              <p className="text-sm text-gray-600 mt-2">San Francisco, USA</p>
              <p className="text-sm text-gray-600">123 Tech Boulevard, Suite 456</p>
              <button className="mt-3 flex items-center text-blue-600 text-sm font-medium">
                Abrir Google Maps <ChevronRight className="h-4 w-4 ml-1" />
              </button>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Nuestra Ubicación</h2>
            <h3 className="text-3xl font-bold text-gray-800 mb-8">Conectando Cerca y Lejos</h3>

            <div className="mb-6">
              <h4 className="font-semibold text-gray-800 mb-3">Sede Central</h4>
              <div className="space-y-1 text-gray-600">
                <p>Khemia Inc.</p>
                <p>San Francisco, USA</p>
                <p>123 Tech Boulevard, Suite 456</p>
                <p>San Francisco, CA 12345</p>
                <p>Estados Unidos</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-24">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">FAQ</h2>
          <h3 className="text-3xl font-bold text-gray-800 mb-8">¿Tienes alguna pregunta para nosotros?</h3>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <p className="text-gray-600 mb-6">Si tienes alguna pregunta, te responderemos a todas tus consultas.</p>

              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <input type="email" placeholder="Ingresa tu email" className="flex-grow px-4 py-3 focus:outline-none" />
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 transition duration-300">
                  Enviar
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {[
                {
                  question: "¿Qué hace que Khemia sea diferente de otras apps de mensajería?",
                  answer:
                    "Khemia ofrece características únicas de seguridad, personalización y funcionalidades grupales que la distinguen de otras aplicaciones de mensajería en el mercado.",
                },
                {
                  question: "¿Qué tan seguras son mis conversaciones en Khemia?",
                  answer:
                    "Todas las conversaciones en Khemia están protegidas con cifrado de extremo a extremo, lo que significa que solo tú y el destinatario pueden leer los mensajes.",
                },
                {
                  question: "¿Puedo personalizar mi experiencia en Khemia?",
                  answer:
                    "Sí, Khemia ofrece múltiples opciones de personalización, incluyendo temas, fondos, notificaciones personalizadas y más.",
                },
                {
                  question: "¿Qué características grupales ofrece Khemia?",
                  answer:
                    "Khemia ofrece chats grupales avanzados con administración de miembros, encuestas, compartir archivos, videollamadas grupales y más.",
                },
              ].map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-4 text-left font-medium text-gray-800 hover:bg-gray-50"
                  >
                    {faq.question}
                    <ChevronDown
                      className={`h-5 w-5 text-gray-500 transition-transform ${
                        openFaq === index ? "transform rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="p-4 bg-gray-50 border-t border-gray-200">
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
    </section>
  );
}

export default ContactoPage;