import { motion } from "framer-motion";
import Link from "next/link";

export default function Excelencia() {
  return (
    <div className="bg-gradient-to-r from-azul-dark to-azul py-24 relative overflow-hidden">
      {/* Elementos decorativos */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-white/5 rounded-full mix-blend-overlay"></div>
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-white/5 rounded-full mix-blend-overlay"></div>

      {/* Líneas diagonales decorativas */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "linear-gradient(135deg, #ffffff 25%, transparent 25%, transparent 50%, #ffffff 50%, #ffffff 75%, transparent 75%, transparent)",
          backgroundSize: "20px 20px",
        }}
      ></div>

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <motion.div
          className="max-w-3xl mx-auto text-center text-white"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            ¡Alcancemos la excelencia juntos!
          </motion.h2>

          <motion.p
            className="text-lg md:text-xl text-white/90 mb-10 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Permítanos ayudarle a optimizar sus procesos con nuestras soluciones
            químicas de calidad. Nuestro equipo está listo para apoyar su éxito.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link href="/contacto">
              <motion.button
                className="bg-white text-azul-dark px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors shadow-lg relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10">Contáctanos</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-white to-white/80 -z-10 origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.4 }}
                ></motion.div>
              </motion.button>
            </Link>

            <Link href="/productos">
              <motion.button
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors relative overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Ver Productos
              </motion.button>
            </Link>
          </motion.div>

          {/* Estadísticas o testimonios rápidos */}
          <motion.div
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: 0.6,
              staggerChildren: 0.1,
            }}
          >
            <Testimonio
              texto="Khemia Industrial ha transformado nuestros procesos con sus soluciones innovadoras."
              autor="María Fernández"
              empresa="AgroTerra Solutions"
            />

            <Testimonio
              texto="La calidad de sus productos y la atención personalizada marcan la diferencia."
              autor="Carlos Mendoza"
              empresa="AvícolaMax"
            />

            <Testimonio
              texto="Su soporte técnico 24/7 nos ha ayudado a resolver problemas críticos."
              autor="Elena Gutiérrez"
              empresa="HidroVital Purificación"
            />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function Testimonio({
  texto,
  autor,
  empresa,
}: {
  texto: string;
  autor: string;
  empresa: string;
}) {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-sm p-6 rounded-lg"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <p className="text-white/90 italic mb-4">"{texto}"</p>
      <div className="flex items-center">
        <div className="w-8 h-8 rounded-full bg-white/20 mr-3 flex items-center justify-center text-xs font-bold">
          {autor.charAt(0)}
        </div>
        <div>
          <p className="text-white font-medium">{autor}</p>
          <p className="text-white/70 text-sm">{empresa}</p>
        </div>
      </div>
    </motion.div>
  );
}
