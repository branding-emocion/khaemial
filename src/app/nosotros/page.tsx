import AboutHero from "@/components/nosotros/AboutHero";
import SobreSection from "@/components/nosotros/SobreSection";
import CardSection from "@/components/nosotros/CardSection";
import Image from "next/image";
import Excelencia from "@/components/nosotros/Excelencia";


export default function PageNosotros() {

    return (
        <div>
            <AboutHero 
                title='Khemia Industry S.A.C.'
                description='Su Socio de Confianza en Soluciones Químicas'
            />
            <SobreSection />
            <CardSection 
                title='Nuestra Misión'
                description='"En Khemia Industrial S.A.C., nuestra misión es apoyar el crecimiento y la eficiencia de nuestros socios ofreciendo soluciones innovadoras y confiables adaptadas a sus necesidades únicas."'
            />
            <Excelencia />
        </div>
    )
}
