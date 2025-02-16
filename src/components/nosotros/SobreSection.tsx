import Image from "next/image"


export default function SobreSection() {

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
        <div className="md:w-5/6 mx-auto px-6 md:px-4 my-10">
                        <div className="flex-col flex md:flex-row items-center gap-6">
                            <div className="md:w-1/2">
                                <Image 
                                    src="/quimicos.png" 
                                    width={700}
                                    height={700}
                                    alt="Nosotros" 
                                    objectFit="cover"
                                    className="rounded"
                                />
                            </div>
                            <div className="md:w-1/2">
                                <div className="text-sm flex flex-col gap-4 text-[#4B5563]">
                                    <h1 className="text-2xl font-bold text-azul">Sobre Khemia Industrial S.A.C.</h1>
                                    <p>En Khemia Industrial S.A.C., nos dedicamos a proporcionar productos químicos y
                                        suministros de alta calidad a empresas agroindustriales, plantas de tratamiento de
                                        agua e industrias avícolas.
                                    </p>
                                    <p>
                                        Con más de un año de experiencia en el mercado, hemos construido
                                        exitosamente una sólida cartera de clientes de primer nivel en toda la región La
                                        Libertad.
                                    </p>
                                    <div className="grid grid-cols-3 gap-4 mt-4">
                                        {logros.map((logro, index) => (
                                            <LogrosCard key={index} logro={logro.logro} descripcion={logro.descripcion} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
    )
}


function LogrosCard({logro, descripcion}: {logro: string, descripcion: string}) {
    return (
        <div className="flex flex-col gap-2 text-center">
            <p className="text-azul-dark text-lg font-bold">{logro}</p>
            <p>{descripcion}</p>
        </div>
    )

}