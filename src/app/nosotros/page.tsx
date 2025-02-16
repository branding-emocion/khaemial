import SobreSection from "@/components/nosotros/SobreSection";
import Image from "next/image";


export default function PageNosotros() {

    const logros = [
        {
            logro: "100+",
            descripcion: "Clientes satisfechos"
        },
        {
            logro: "500+",
            descripcion: "Productos químicos"
        },
        {
            logro: "24/7",
            descripcion: "Soporte técnico"
        }
    ]
    return (
        <div>
            <SobreSection />

            <div className="text-sm flex flex-col gap-6 text-[#4B5563] justify-center text-center py-16">
                <h1 className="text-2xl text-azul font-semibold">¡Alcancemos la excelencia juntos!</h1>
                <p>Permítanos ayudarle a optimizar sus procesos con nuestras soluciones químicas de calidad.</p>
                <div>
                    <button className="bg-azul-dark rounded-sm text-white py-2 px-4 hover:bg-azul-dark/80 duration-300 ">Contáctanos</button>
                </div>
            </div>
        </div>
    )
}
