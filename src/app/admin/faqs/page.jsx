"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  collection, getDocs, addDoc, updateDoc, deleteDoc,
  doc, serverTimestamp, query, orderBy,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";
import { alerts } from "@/lib/alerts";
import { Plus, Pencil, Trash2, HelpCircle, X, ChevronDown, ChevronUp } from "lucide-react";

const inputCls = "w-full rounded-xl border border-slate-200 bg-[#FAFAFA] px-4 py-3 text-sm font-bold text-slate-800 outline-none transition-all focus:border-azul focus:ring-2 focus:ring-azul/10 placeholder:text-slate-300 placeholder:font-normal";

export default function AdminFaqsPage() {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ question: "", answer: "", orden: 0 });
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => { fetchFaqs(); }, []);

  const fetchFaqs = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, COLLECTIONS.FAQS), orderBy("orden", "asc"));
      const snap = await getDocs(q);
      setFaqs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const openCreate = () => { setEditing(null); setForm({ question: "", answer: "", orden: faqs.length }); setShowModal(true); };
  const openEdit = (f) => { setEditing(f); setForm({ question: f.question || "", answer: f.answer || "", orden: f.orden ?? 0 }); setShowModal(true); };

  const handleSave = async () => {
    if (!form.question.trim() || !form.answer.trim()) { alerts.warning("COMPLETA TODOS LOS CAMPOS"); return; }
    try {
      if (editing) {
        await updateDoc(doc(db, COLLECTIONS.FAQS, editing.id), { ...form, updatedAt: serverTimestamp() });
        alerts.toast("FAQ actualizada");
      } else {
        await addDoc(collection(db, COLLECTIONS.FAQS), { ...form, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
        alerts.toast("FAQ creada");
      }
      setShowModal(false);
      fetchFaqs();
    } catch (e) { alerts.error("ERROR", e.message); }
  };

  const handleDelete = async (f) => {
    if (!await alerts.confirm("¿ELIMINAR FAQ?", `Se eliminará esta pregunta`, "SÍ, ELIMINAR")) return;
    try { await deleteDoc(doc(db, COLLECTIONS.FAQS, f.id)); alerts.toast("FAQ eliminada"); fetchFaqs(); }
    catch (e) { alerts.error("ERROR", e.message); }
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="h-8 w-1 bg-azul-light rounded-full" />
                <h1 className="text-3xl font-black uppercase tracking-tight text-slate-800">FAQs</h1>
              </div>
              <p className="mt-1 ml-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Preguntas frecuentes</p>
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={openCreate}
              className="flex items-center gap-2 rounded-xl bg-azul px-6 py-3 font-bold text-xs uppercase tracking-widest text-white shadow-lg shadow-azul/20 hover:bg-azul-dark transition-colors">
              <Plus size={16} /> Nueva FAQ
            </motion.button>
          </div>
        </motion.div>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-azul border-t-transparent" />
          </div>
        ) : faqs.length === 0 ? (
          <div className="rounded-2xl bg-white p-16 text-center border border-slate-200 shadow-sm">
            <HelpCircle size={64} className="mx-auto mb-4 text-slate-200" />
            <p className="text-sm font-black uppercase tracking-widest text-slate-400">No hay FAQs</p>
          </div>
        ) : (
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <motion.div key={f.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden"
              >
                <div className="flex items-center gap-3 p-4">
                  <button onClick={() => setExpandedId(expandedId === f.id ? null : f.id)}
                    className="flex-1 flex items-center gap-3 text-left"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-azul/10 flex-shrink-0">
                      <HelpCircle size={14} className="text-azul" />
                    </div>
                    <span className="font-bold text-sm text-slate-800 flex-1">{f.question}</span>
                    <span className="text-[9px] text-slate-400">Ord. {f.orden ?? i}</span>
                    {expandedId === f.id ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
                  </button>
                  <button onClick={() => openEdit(f)} className="rounded-lg bg-azul/5 p-2 text-azul hover:bg-azul/10 transition-colors"><Pencil size={13} /></button>
                  <button onClick={() => handleDelete(f)} className="rounded-lg bg-red-100 p-2 text-red-700 hover:bg-red-200 transition-colors"><Trash2 size={13} /></button>
                </div>
                {expandedId === f.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                    className="border-t border-slate-100 px-4 py-4"
                  >
                    <p className="text-sm text-slate-600 leading-relaxed">{f.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, x: "-50%", y: "-50%" }} animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }} exit={{ opacity: 0, scale: 0.95, x: "-50%", y: "-50%" }}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-black uppercase text-slate-800">{editing ? "Editar FAQ" : "Nueva FAQ"}</h3>
                <button onClick={() => setShowModal(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={20} /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Pregunta *</label>
                  <input type="text" value={form.question} onChange={e => setForm(p => ({ ...p, question: e.target.value }))}
                    placeholder="¿Qué productos químicos ofrece Khemia Industrial?" className={inputCls} autoFocus />
                </div>
                <div>
                  <label className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Respuesta *</label>
                  <textarea value={form.answer} onChange={e => setForm(p => ({ ...p, answer: e.target.value }))}
                    placeholder="Ofrecemos una amplia gama..." className={`${inputCls} min-h-[120px] resize-none`} />
                </div>
                <div>
                  <label className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Orden</label>
                  <input type="number" min="0" value={form.orden} onChange={e => setForm(p => ({ ...p, orden: Number(e.target.value) }))} className={inputCls} />
                </div>
              </div>
              <div className="mt-8 flex gap-4">
                <button onClick={() => setShowModal(false)} className="flex-1 rounded-xl border-2 border-slate-200 bg-white px-6 py-3 font-bold text-sm text-slate-700 hover:bg-slate-50">Cancelar</button>
                <button onClick={handleSave} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-azul px-6 py-3 font-bold text-sm text-white shadow-lg shadow-azul/20 hover:bg-azul-dark">
                  {editing ? "Actualizar" : "Crear"} FAQ
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
