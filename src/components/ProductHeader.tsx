import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProductHeader({ title, breadcrumb }: { title: string; breadcrumb: string }) {
  return (
    <div className="relative h-[300px] w-full overflow-hidden">
      <Image
        src="/quimicos.png"
        alt="Industrial barrels background"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-white/60" />
      <div className="relative h-full flex flex-col justify-center items-center text-gray-800">
        <h1 className="text-4xl md:text-5xl font-semibold mb-4">{title}</h1>
        <nav className="flex items-center gap-2 text-sm md:text-base">
          <Link href="/" className="text-azul-dark hover:text-blue-400 transition-colors">
            Inicio
          </Link>
          <ChevronRight className="h-4 w-4" />
          <span>{breadcrumb}</span>
        </nav>
      </div>
    </div>
  );
}
