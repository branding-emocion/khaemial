"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";
import {
  Package,
  ShoppingBag,
  Layers,
  HelpCircle,
  TrendingUp,
  AlertTriangle,
  Clock,
  CheckCircle,
  ArrowUpRight,
  FlaskConical,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Link from "next/link";

const C = {
  azul: "#1e3a8a",
  azulLight: "#3b82f6",
  azulDark: "#1e3a5f",
  gold: "#f59e0b",
  green: "#16a34a",
  red: "#dc2626",
};

const TooltipKhemia = ({ active, payload, label, prefix = "S/" }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-sm font-black" style={{ color: p.color }}>
          {p.name}: {prefix}{typeof p.value === "number" ? p.value.toFixed(2) : p.value}
        </p>
      ))}
    </div>
  );
};

const KpiCard = ({ icon: Icon, label, value, sub, color, delay = 0, href }) => {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="relative overflow-hidden rounded-2xl bg-white border border-slate-200 p-5 shadow-sm hover:shadow-lg hover:border-azul-light/50 transition-all duration-300 cursor-pointer"
    >
      <div className="absolute top-0 left-0 h-1 w-full rounded-t-2xl" style={{ background: color }} />
      <div className="flex items-start justify-between mb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${color}15` }}>
          <Icon size={18} style={{ color }} />
        </div>
      </div>
      <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">{label}</p>
      <p className="text-3xl font-black text-slate-800">{value}</p>
      {sub && <p className="mt-1 text-[10px] text-zinc-400">{sub}</p>}
    </motion.div>
  );

  if (href) return <Link href={href}>{content}</Link>;
  return content;
};

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cotizaciones, setCotizaciones] = useState([]);
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [pSnap, cSnap, qSnap, fSnap] = await Promise.all([
          getDocs(query(collection(db, COLLECTIONS.PRODUCTS), orderBy("createdAt", "desc"))),
          getDocs(query(collection(db, COLLECTIONS.CATEGORIES), orderBy("orden", "asc"))),
          getDocs(query(collection(db, COLLECTIONS.QUOTES), orderBy("createdAt", "desc"))),
          getDocs(query(collection(db, COLLECTIONS.FAQS), orderBy("createdAt", "desc"))),
        ]);
        setProductos(pSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setCategorias(cSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setCotizaciones(qSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setFaqs(fSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
      } catch (e) {
        console.error("Error fetching dashboard:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const sinStock = productos.filter((p) => (p.stock ?? 0) === 0).length;
  const stockBajo = productos.filter((p) => (p.stock ?? 0) > 0 && (p.stock ?? 0) <= 5).length;
  const activos = productos.filter((p) => p.active !== false).length;
  const cotizacionesNuevas = cotizaciones.filter((q) => q.status === "nuevo" || !q.status).length;

  const fechaActual = new Date().toLocaleDateString("es-PE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.4 },
  });

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA]">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-azul border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl space-y-8">
        <motion.div {...fade(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <div className="h-8 w-1 bg-azul-light rounded-full" />
              <h1 className="text-3xl font-black uppercase tracking-tight text-slate-800">
                Panel de Control
              </h1>
            </div>
            <p className="ml-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-400 capitalize">
              {fechaActual}
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500 bg-white rounded-xl px-4 py-2 border border-slate-200 shadow-sm">
            <FlaskConical size={16} className="text-azul-light" />
            <span className="font-semibold">Khemia Industrial</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard icon={Package} label="Productos activos" value={activos} sub={`${productos.length} en total`} color={C.azul} delay={0.05} href="/admin/productos" />
          <KpiCard icon={Layers} label="Categorías" value={categorias.length} sub="Registradas" color={C.azulLight} delay={0.1} href="/admin/categorias" />
          <KpiCard icon={ShoppingBag} label="Cotizaciones" value={cotizaciones.length} sub={`${cotizacionesNuevas} nuevas`} color={C.gold} delay={0.15} href="/admin/cotizaciones" />
          <KpiCard icon={HelpCircle} label="FAQs" value={faqs.length} sub="Preguntas frecuentes" color={C.green} delay={0.2} href="/admin/faqs" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard icon={AlertTriangle} label="Sin stock" value={sinStock} sub="Productos agotados" color={C.red} delay={0.25} href="/admin/productos" />
          <KpiCard icon={Clock} label="Stock bajo" value={stockBajo} sub="≤5 unidades" color={C.gold} delay={0.3} href="/admin/productos" />
          <KpiCard icon={CheckCircle} label="Cotizaciones nuevas" value={cotizacionesNuevas} sub="Requieren atención" color={C.gold} delay={0.35} href="/admin/cotizaciones" />
          <KpiCard icon={TrendingUp} label="Productos activos" value={`${productos.length > 0 ? Math.round((activos / productos.length) * 100) : 0}%`} sub="del catálogo" color={C.green} delay={0.4} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div {...fade(0.45)} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">Productos</p>
                <p className="text-lg font-black text-slate-800">Stock disponible</p>
              </div>
            </div>
            {productos.length > 0 ? (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={productos.slice(0, 10)} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#94a3b8", fontWeight: 700 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 10, fill: "#94a3b8", fontWeight: 700 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<TooltipKhemia prefix="" />} />
                  <Bar dataKey="stock" name="Stock" fill={C.azul} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-[220px] items-center justify-center">
                <p className="text-sm font-bold text-slate-400">Sin productos registrados</p>
              </div>
            )}
          </motion.div>

          <motion.div {...fade(0.5)} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400">Cotizaciones</p>
                <p className="text-lg font-black text-slate-800">Últimas solicitudes</p>
              </div>
              <Link href="/admin/cotizaciones" className="flex items-center gap-1 text-xs font-bold text-azul-light hover:underline">
                Ver todas <ArrowUpRight size={12} />
              </Link>
            </div>
            {cotizaciones.length === 0 ? (
              <div className="flex h-[220px] items-center justify-center">
                <p className="text-sm font-bold text-slate-400">Sin cotizaciones aún</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {cotizaciones.slice(0, 5).map((q, i) => (
                  <motion.div key={q.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 + i * 0.05 }}
                    className="flex items-center gap-4 py-3"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-azul/10">
                      <ShoppingBag size={15} className="text-azul" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-800 truncate">{q.fullName || "Sin nombre"}</p>
                      <p className="text-[10px] text-slate-400 truncate">{q.email || "Sin email"}</p>
                    </div>
                    <span className={`text-[9px] font-black uppercase px-2 py-1 rounded-full ${
                      q.status === "contactado" ? "bg-blue-100 text-blue-700" :
                      q.status === "cotizado" ? "bg-green-100 text-green-700" :
                      q.status === "cerrado" ? "bg-slate-100 text-slate-500" :
                      "bg-amber-100 text-amber-700"
                    }`}>
                      {q.status || "nuevo"}
                    </span>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {(sinStock > 0 || stockBajo > 0 || cotizacionesNuevas > 0) && (
          <motion.div {...fade(0.55)} className="rounded-2xl border border-orange-200 bg-orange-50 p-5">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={16} className="text-orange-600" />
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-700">
                Alertas que requieren atención
              </p>
            </div>
            <div className="space-y-2">
              {cotizacionesNuevas > 0 && (
                <div className="flex items-center justify-between rounded-xl bg-white border border-orange-100 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <ShoppingBag size={13} className="text-amber-600" />
                    <span className="text-sm font-bold text-slate-800">{cotizacionesNuevas} cotización(es) nueva(s) sin revisar</span>
                  </div>
                  <Link href="/admin/cotizaciones" className="text-[10px] font-black uppercase text-azul-light hover:underline">Ver &rarr;</Link>
                </div>
              )}
              {sinStock > 0 && (
                <div className="flex items-center justify-between rounded-xl bg-white border border-orange-100 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Package size={13} className="text-red-600" />
                    <span className="text-sm font-bold text-slate-800">{sinStock} producto(s) sin stock</span>
                  </div>
                  <Link href="/admin/productos" className="text-[10px] font-black uppercase text-azul-light hover:underline">Ver &rarr;</Link>
                </div>
              )}
              {stockBajo > 0 && (
                <div className="flex items-center justify-between rounded-xl bg-white border border-orange-100 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={13} className="text-orange-600" />
                    <span className="text-sm font-bold text-slate-800">{stockBajo} producto(s) con stock bajo (&le;5 unidades)</span>
                  </div>
                  <Link href="/admin/productos" className="text-[10px] font-black uppercase text-azul-light hover:underline">Ver &rarr;</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
