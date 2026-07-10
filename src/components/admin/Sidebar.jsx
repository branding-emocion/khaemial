"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import {
  LayoutDashboard,
  LogOut,
  ChevronRight,
  ChevronLeft,
  Package,
  Layers,
  HelpCircle,
  MessageSquare,
  ShoppingBag,
  Shield,
  FlaskConical,
  Settings,
} from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import Swal from "sweetalert2";

const items = [
  { label: "Panel de Control", href: "/admin/", icon: LayoutDashboard },
  { label: "Categorías", href: "/admin/categorias", icon: Layers },
  { label: "Productos", href: "/admin/productos", icon: Package },
  { label: "Cotizaciones", href: "/admin/cotizaciones", icon: MessageSquare },
  { label: "FAQs", href: "/admin/faqs", icon: HelpCircle },
  { label: "Configuración", href: "/admin/config", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: '<span style="font-weight: 900;">¿CERRAR SESIÓN?</span>',
      html: '<p style="font-size: 14px; color: #666;">Estás a punto de salir del panel de administración.</p>',
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#1e3a8a",
      cancelButtonColor: "#64748b",
      confirmButtonText: "SÍ, SALIR",
      cancelButtonText: "CANCELAR",
      background: "#FFFFFF",
      customClass: {
        popup: "rounded-[32px]",
        confirmButton: "rounded-xl font-bold tracking-widest px-6 py-3",
        cancelButton: "rounded-xl font-bold tracking-widest px-6 py-3",
      },
    });
    if (result.isConfirmed) {
      if (isLoggingOut) return;
      try {
        setIsLoggingOut(true);
        await signOut(auth);
        router.push("/admin/login");
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoggingOut(false);
      }
    }
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: isCollapsed ? "80px" : "280px" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="sticky top-0 h-screen flex-shrink-0 bg-gradient-to-b from-azul to-azul-dark flex flex-col z-50 shadow-xl"
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3.5 top-10 z-[60] flex h-7 w-7 items-center justify-center rounded-full bg-azul-light text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
      >
        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>

      <div className="mb-8 flex flex-col items-center overflow-hidden px-4 pt-8">
        <div className={`relative mb-4 transition-all duration-300 ${isCollapsed ? "h-10 w-10" : "h-16 w-32"}`}>
          <img
            src="/khemia_logotype.webp"
            alt="Khemia"
            className="h-full w-full object-contain brightness-0 invert"
          />
        </div>
        {!isCollapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="whitespace-nowrap text-center">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-white/90">
              ADMIN <span className="text-azul-light">PANEL</span>
            </h2>
            <p className="text-[10px] italic text-azul-light/70">
              Khemia Industrial
            </p>
          </motion.div>
        )}
      </div>

      <nav className="custom-scrollbar flex-1 space-y-0.5 overflow-x-hidden overflow-y-auto px-3">
        {!isCollapsed && (
          <p className="mb-3 whitespace-nowrap px-4 text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
            Menú Principal
          </p>
        )}

        {items.map((it) => {
          const active =
            it.href === "/admin/"
              ? pathname === "/admin" || pathname === "/admin/"
              : pathname === it.href || pathname.startsWith(it.href + "/");
          const Icon = it.icon;

          return (
            <Link
              key={it.href}
              href={it.href}
              className={`group relative flex items-center rounded-xl transition-all duration-200
                ${isCollapsed ? "justify-center px-0 py-3.5" : "justify-between px-4 py-3"}
                ${active ? "bg-white/15 text-white" : "text-white/60 hover:bg-white/10 hover:text-white"}
              `}
            >
              {active && !isCollapsed && (
                <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-azul-light" />
              )}

              <div className="flex items-center gap-3">
                <span className={`flex items-center justify-center rounded-lg transition-all duration-200
                  ${isCollapsed ? "h-9 w-9" : "h-8 w-8"}
                  ${active ? "bg-azul-light/20 text-azul-light" : "text-white/50 group-hover:bg-white/10 group-hover:text-azul-light"}
                `}>
                  <Icon size={isCollapsed ? 20 : 17} strokeWidth={active ? 2.2 : 1.8} />
                </span>
                {!isCollapsed && (
                  <span className={`whitespace-nowrap text-[13px] tracking-tight transition-colors duration-200
                    ${active ? "font-black text-white" : "font-semibold group-hover:text-white"}
                  `}>
                    {it.label}
                  </span>
                )}
              </div>

              {!isCollapsed && active && (
                <motion.div layoutId="activeIndicator" className="h-1.5 w-1.5 rounded-full bg-azul-light shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
              )}

              {isCollapsed && (
                <div className="pointer-events-none absolute left-14 z-50 whitespace-nowrap rounded-lg bg-azul-dark px-2.5 py-1.5 text-[10px] font-bold text-white opacity-0 shadow-xl transition-opacity group-hover:opacity-100">
                  {it.label}
                  <span className="absolute -left-1 top-1/2 -translate-y-1/2 border-4 border-transparent border-r-azul-dark" />
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-white/10 p-3">
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className={`flex w-full items-center rounded-xl px-4 py-3 text-white/40 transition-all duration-200 hover:bg-red-500/20 hover:text-red-300 disabled:opacity-50 group ${isCollapsed ? "justify-center" : "gap-3"}`}
        >
          <LogOut size={17} className={`shrink-0 transition-transform duration-200 ${isLoggingOut ? "animate-pulse" : "group-hover:-translate-x-0.5"}`} />
          {!isCollapsed && (
            <span className="whitespace-nowrap text-[12px] font-black uppercase tracking-widest">
              {isLoggingOut ? "SALIENDO..." : "CERRAR SESIÓN"}
            </span>
          )}
        </button>

        <div className={`mt-3 flex flex-col items-center transition-all duration-300 ${isCollapsed ? "opacity-40" : "opacity-100"}`}>
          {!isCollapsed && (
            <p className="mb-1.5 text-[8px] font-black uppercase tracking-[0.3em] text-white/20">
              Khemia Industrial S.A.C.
            </p>
          )}
          <div className="flex items-center gap-1 text-white/20">
            <FlaskConical size={10} />
            <span className="text-[8px] font-bold">v1.0.0</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 10px; }
      `}</style>
    </motion.aside>
  );
}
