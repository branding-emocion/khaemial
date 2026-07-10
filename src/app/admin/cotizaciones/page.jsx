"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { collection, getDocs, updateDoc, doc, serverTimestamp, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";
import { alerts } from "@/lib/alerts";
import { MessageSquare, Mail, Phone, ChevronDown, Search, ExternalLink } from "lucide-react";
import Link from "next/link";

const STATUS_CONFIG = {
  nuevo: { label: "Nuevo", cls: "bg-amber-100 text-amber-700" },
  contactado: { label: "Contactado", cls: "bg-blue-100 text-blue-700" },
  cotizado: { label: "Cotizado", cls: "bg-green-100 text-green-700" },
  cerrado: { label: "Cerrado", cls: "bg-slate-100 text-slate-500" },
};

export default function AdminCotizacionesPage() {
  const [cotizaciones, setCotizaciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => { fetchCotizaciones(); }, []);

  const fetchCotizaciones = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, COLLECTIONS.QUOTES), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      setCotizaciones(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const updateStatus = async (id, status) => {
    try {
      await updateDoc(doc(db, COLLECTIONS.QUOTES, id), { status, updatedAt: serverTimestamp() });
      alerts.toast(`Estado actualizado a "${status}"`);
      fetchCotizaciones();
    } catch (e) { alerts.error("ERROR", e.message); }
  };

  const filtered = cotizaciones.filter(q =>
    q.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    q.phone?.includes(searchTerm)
  );

  const handleWhatsApp = (phone, message = "") => {
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message || "Hola, te contactamos de Khemia Industrial")}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="h-8 w-1 bg-azul-light rounded-full" />
                <h1 className="text-3xl font-black uppercase tracking-tight text-slate-800">Cotizaciones</h1>
              </div>
              <p className="mt-1 ml-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                Solicitudes de cotización de clientes
              </p>
            </div>
            <div className="flex items-center gap-2 bg-white rounded-xl px-4 py-2 border border-slate-200 shadow-sm">
              <MessageSquare size={16} className="text-azul-light" />
              <span className="text-sm font-bold text-slate-800">{cotizaciones.length} total</span>
            </div>
          </div>
        </motion.div>

        <div className="mb-6 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
          <input type="text" placeholder="Buscar por nombre, email o teléfono..." value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm font-bold text-slate-800 outline-none transition-all focus:border-azul focus:ring-2 focus:ring-azul/10 placeholder:text-slate-300 placeholder:font-normal shadow-sm"
          />
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-azul border-t-transparent" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl bg-white p-16 text-center border border-slate-200 shadow-sm">
            <MessageSquare size={64} className="mx-auto mb-4 text-slate-200" />
            <p className="text-sm font-black uppercase tracking-widest text-slate-400">No hay cotizaciones</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((q, i) => (
              <motion.div key={q.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
                  className="w-full flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors text-left"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-azul/10 flex-shrink-0">
                    <MessageSquare size={18} className="text-azul" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-800">{q.fullName || "Sin nombre"}</span>
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${STATUS_CONFIG[q.status]?.cls || STATUS_CONFIG.nuevo.cls}`}>
                        {STATUS_CONFIG[q.status]?.label || "Nuevo"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{q.email} {q.phone ? `· ${q.phone}` : ""}</p>
                  </div>
                  <ChevronDown size={16} className={`text-slate-400 transition-transform ${expandedId === q.id ? "rotate-180" : ""}`} />
                </button>

                {expandedId === q.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                    className="border-t border-slate-100 px-4 py-4 space-y-4"
                  >
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Nombre / Razón Social</p>
                        <p className="font-bold text-slate-800">{q.fullName || "—"}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">DNI / RUC</p>
                        <p className="font-bold text-slate-800">{q.documentNumber || "—"}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Email</p>
                        <div className="flex items-center gap-1">
                          <Mail size={12} className="text-slate-400" />
                          <a href={`mailto:${q.email}`} className="font-bold text-azul-light hover:underline">{q.email || "—"}</a>
                        </div>
                      </div>
                      <div>
                        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Teléfono</p>
                        <div className="flex items-center gap-1">
                          <Phone size={12} className="text-slate-400" />
                          <span className="font-bold text-slate-800">{q.phone || "—"}</span>
                        </div>
                      </div>
                    </div>

                    {q.details && (
                      <div>
                        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Detalles</p>
                        <p className="text-sm text-slate-600 bg-slate-50 rounded-xl p-3">{q.details}</p>
                      </div>
                    )}

                    {q.items && q.items.length > 0 && (
                      <div>
                        <p className="text-[9px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Productos en cotización</p>
                        <div className="bg-slate-50 rounded-xl p-3">
                          {q.items.map((item, idx) => (
                            <div key={idx} className="flex items-center justify-between text-sm py-1">
                              <span className="font-bold text-slate-800">{item.name}</span>
                              <span className="text-slate-500">x{item.quantity || 1}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex flex-wrap gap-2 pt-2">
                      {q.phone && (
                        <button onClick={() => handleWhatsApp(q.phone, q.details)}
                          className="flex items-center gap-1.5 rounded-lg bg-green-100 px-4 py-2 text-xs font-black uppercase text-green-700 hover:bg-green-200 transition-colors">
                          <ExternalLink size={12} /> WhatsApp
                        </button>
                      )}
                      {q.email && (
                        <Link href={`mailto:${q.email}`}
                          className="flex items-center gap-1.5 rounded-lg bg-blue-100 px-4 py-2 text-xs font-black uppercase text-blue-700 hover:bg-blue-200 transition-colors">
                          <Mail size={12} /> Email
                        </Link>
                      )}
                      <div className="flex gap-1 ml-auto">
                        {Object.entries(STATUS_CONFIG).map(([key, config]) => (
                          <button key={key} onClick={() => updateStatus(q.id, key)}
                            className={`rounded-lg px-3 py-2 text-[9px] font-black uppercase transition-colors ${q.status === key ? `${config.cls} ring-2 ring-offset-1` : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>
                            {config.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
