"use client";
import {
  ChevronDown,
  ChevronRight,
  MapPin,
  Mail,
  Phone,
  Clock,
  ExternalLink,
} from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

function ContactoPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [email, setEmail] = useState("");

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="bg-gradient-to-b from-white to-gray-50 min-h-screen">
      {/* Hero section */}
      <motion.section
        className="relative bg-gradient-to-r from-azul to-azul-dark text-white py-20 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        {/* Elementos decorativos */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full mix-blend-overlay transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full mix-blend-overlay transform translate-x-1/4 translate-y-1/4"></div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="inline-block mb-3 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
              <span className="text-sm font-medium tracking-wider">
                CONTÁCTANOS
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Estamos aquí para ayudarte
            </h1>
            <p className="text-xl text-white/90 max-w-2xl mb-8">
              Queremos conocerte y entender tus necesidades. Ponte en contacto
              con nosotros y un especialista te atenderá personalmente.
            </p>

            <div className="flex flex-wrap gap-6 mt-10">
              <ContactCard
                icon={<Mail className="h-6 w-6" />}
                title="Correo Electrónico"
                details={["info@khemia.com", "ventas@khemia.com"]}
                bgColor="bg-white/10"
              />

              <ContactCard
                icon={<Phone className="h-6 w-6" />}
                title="Teléfono"
                details={["+51 944 123 456", "+51 (01) 555-7890"]}
                bgColor="bg-white/10"
              />

              <ContactCard
                icon={<Clock className="h-6 w-6" />}
                title="Horario de Atención"
                details={["Lunes a Viernes: 9am - 6pm", "Sábados: 9am - 1pm"]}
                bgColor="bg-white/10"
              />
            </div>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Map Section */}
        <motion.div
          className="mt-8 grid md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="bg-white rounded-xl overflow-hidden h-[450px] relative shadow-xl"
            variants={itemVariants}
          >
            {/* Fondo decorativo para el mapa */}
            <div
              className="absolute inset-0 bg-gray-100 bg-opacity-50"
              style={{
                backgroundImage:
                  'url("data:image/svg+xml,%3Csvg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="%239C92AC" fill-opacity="0.05" fill-rule="evenodd"%3E%3Ccircle cx="3" cy="3" r="3"/%3E%3Ccircle cx="13" cy="13" r="3"/%3E%3C/g%3E%3C/svg%3E")',
                backgroundSize: "30px 30px",
              }}
            ></div>

            {/* Placeholder para mapa (se podría integrar Google Maps aquí) */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="bg-white p-4 rounded-full shadow-lg"
                animate={{
                  scale: [1, 1.05, 1],
                  boxShadow: [
                    "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                    "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                    "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                  ],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
              >
                <div className="bg-azul rounded-full h-12 w-12 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
              </motion.div>
            </div>

            <motion.div
              className="absolute bottom-6 left-6 bg-white p-5 rounded-lg shadow-xl w-72"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <div className="flex items-center mb-4">
                <div className="h-10 w-10 rounded-full bg-azul-light/20 flex items-center justify-center mr-3">
                  <MapPin className="h-5 w-5 text-azul" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">
                    Khemia Industrial S.A.C.
                  </h3>
                  <p className="text-sm text-azul-dark">
                    Soluciones Químicas Innovadoras
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-gray-600 text-sm mb-4">
                <p>Trujillo, La Libertad, Perú</p>
                <p>Av. Industrial 123, Urb. Santa Inés</p>
              </div>

              <Link
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.button
                  className="w-full flex items-center justify-center bg-azul-light/10 text-azul-dark py-2 px-4 rounded-md font-medium text-sm hover:bg-azul-light/20 transition-colors duration-300"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Abrir en Google Maps <ExternalLink className="h-4 w-4 ml-2" />
                </motion.button>
              </Link>
            </motion.div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <span className="bg-azul-light/10 text-azul-dark text-xs font-semibold px-4 py-1.5 rounded-full">
              UBICACIÓN
            </span>
            <h2 className="text-3xl font-bold text-gray-800 mt-4 mb-6">
              Nuestra oficina central
            </h2>
            <div className="w-20 h-1 bg-azul-light rounded-full mb-8"></div>

            <div className="prose prose-lg text-gray-600 mb-8">
              <p>
                Estamos ubicados estratégicamente en la ciudad de Trujillo, para
                atender de manera eficiente a todos nuestros clientes en la
                región La Libertad y a nivel nacional.
              </p>
              <p>
                Nuestras instalaciones cuentan con un laboratorio moderno, un
                almacén amplio y oficinas administrativas donde podremos
                atenderte personalmente.
              </p>
            </div>

            <div className="bg-white shadow-md rounded-xl p-6 border border-gray-100">
              <h4 className="font-semibold text-gray-800 mb-3 flex items-center">
                <MapPin className="h-5 w-5 text-azul-light mr-2" />
                Sede Central
              </h4>
              <div className="space-y-2 text-gray-600">
                <p>Khemia Industrial S.A.C.</p>
                <p>Av. Industrial 123, Urb. Santa Inés</p>
                <p>Trujillo, La Libertad</p>
                <p>Perú</p>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <h4 className="font-semibold text-gray-800 mb-3">
                  Horario de Atención
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="font-medium text-gray-700">
                      Lunes a Viernes:
                    </p>
                    <p className="text-gray-600">9:00 AM - 6:00 PM</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Sábados:</p>
                    <p className="text-gray-600">9:00 AM - 1:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          className="mt-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="bg-azul-light/10 text-azul-dark text-xs font-semibold px-4 py-1.5 rounded-full">
            PREGUNTAS FRECUENTES
          </span>
          <h2 className="text-3xl font-bold text-gray-800 mt-4 mb-2">
            ¿Tienes alguna pregunta para nosotros?
          </h2>
          <div className="w-20 h-1 bg-azul-light rounded-full mb-8"></div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <p className="text-gray-600 mb-6 text-lg">
                  Si tienes alguna pregunta específica que no encuentras en
                  nuestra sección de FAQ, déjanos tu correo y te responderemos a
                  la brevedad.
                </p>

                <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">
                    Contáctanos
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Tu correo electrónico
                      </label>
                      <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nombre@empresa.com"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-azul-light focus:border-azul-light transition-all duration-300 outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-gray-700 mb-1"
                      >
                        Tu mensaje
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder="¿En qué podemos ayudarte?"
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-azul-light focus:border-azul-light transition-all duration-300 outline-none"
                      ></textarea>
                    </div>

                    <motion.button
                      className="w-full bg-azul hover:bg-azul-dark text-white font-medium py-3 px-6 rounded-lg transition duration-300 flex items-center justify-center"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Enviar mensaje <Mail className="h-4 w-4 ml-2" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </div>

            <motion.div
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                {
                  question: "¿Qué productos químicos ofrece Khemia Industrial?",
                  answer:
                    "Ofrecemos una amplia gama de productos químicos para diversos sectores, incluyendo productos avícolas y agropecuarios, productos de limpieza, soluciones para agroindustria y agroquímicos, y diversos tipos de fertilizantes de alta calidad.",
                },
                {
                  question: "¿Realizan envíos a nivel nacional?",
                  answer:
                    "Sí, realizamos envíos a todo el Perú. Nuestro servicio de logística garantiza que tus productos lleguen en perfectas condiciones y en el tiempo establecido, independientemente de tu ubicación.",
                },
                {
                  question:
                    "¿Ofrecen asesoría técnica para el uso de sus productos?",
                  answer:
                    "Definitivamente. Nuestro equipo de especialistas está disponible para brindarte asesoría técnica personalizada sobre la aplicación y uso óptimo de nuestros productos según tus necesidades específicas.",
                },
                {
                  question: "¿Cuáles son los métodos de pago aceptados?",
                  answer:
                    "Aceptamos diversos métodos de pago, incluyendo transferencia bancaria, depósito, tarjetas de crédito/débito, y para clientes corporativos ofrecemos opciones de crédito previa evaluación.",
                },
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                  variants={itemVariants}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-5 text-left font-medium text-gray-800 hover:bg-gray-50 transition-colors duration-300"
                  >
                    <span className="pr-8">{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 text-azul transition-transform duration-300 ${
                        openFaq === index ? "transform rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="p-5 bg-gray-50 border-t border-gray-200">
                          <p className="text-gray-600">{faq.answer}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

function ContactCard({
  icon,
  title,
  details,
  bgColor,
}: {
  icon: React.ReactNode;
  title: string;
  details: string[];
  bgColor: string;
}) {
  return (
    <motion.div
      className={`p-5 rounded-xl ${bgColor} backdrop-blur-sm`}
      whileHover={{
        y: -5,
        boxShadow:
          "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start">
        <div className="bg-white/20 w-10 h-10 rounded-full flex items-center justify-center mr-4">
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-white mb-2">{title}</h3>
          <ul className="space-y-1">
            {details.map((detail, index) => (
              <li key={index} className="text-white/90 text-sm">
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

export default ContactoPage;
