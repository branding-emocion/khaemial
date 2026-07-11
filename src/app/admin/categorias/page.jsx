"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  collection, getDocs, addDoc, updateDoc, deleteDoc,
  doc, serverTimestamp, query, orderBy,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS, CATEGORIAS } from "@/lib/constants";
import { alerts } from "@/lib/alerts";
import { Plus, Pencil, Trash2, Save, X, Layers } from "lucide-react";

const inputCls = "w-full rounded-xl border border-slate-200 bg-[#FAFAFA] px-4 py-3 text-sm font-bold text-slate-800 outline-none transition-all focus:border-azul focus:ring-2 focus:ring-azul/10 placeholder:text-slate-300 placeholder:font-normal";

export default function AdminCategoriasPage() {
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", slug: "", image: "", orden: 0 });

  useEffect(() => { fetchCategorias(); }, []);

  const fetchCategorias = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, COLLECTIONS.CATEGORIES), orderBy("orden", "asc"));
      const snap = await getDocs(q);
      setCategorias(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const generateSlug = (name) =>
    name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");

  const seedCategories = async () => {
    const confirmed = await alerts.confirm("¿SEMBRAR CATEGORÍAS?", "Se crearán las 4 categorías por defecto si no existen.");
    if (!confirmed) return;
    try {
      for (const cat of CATEGORIAS) {
        const exists = categorias.some(c => c.name === cat.name);
        if (!exists) {
          await addDoc(collection(db, COLLECTIONS.CATEGORIES), {
            ...cat, orden: CATEGORIAS.indexOf(cat), createdAt: serverTimestamp(), updatedAt: serverTimestamp(),
          });
        }
      }
      alerts.toast("Categorías creadas");
      fetchCategorias();
    } catch (e) { alerts.error("ERROR", e.message); }
  };

  const openCreate = () => { setEditing(null); setForm({ name: "", slug: "", image: "", orden: categorias.length }); setShowModal(true); };

  const openEdit = (cat) => {
    setEditing(cat);
    setForm({ name: cat.name || "", slug: cat.slug || "", image: cat.image || "", orden: cat.orden ?? 0 });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.name.trim()) { alerts.warning("NOMBRE REQUERIDO"); return; }
    const payload = { name: form.name.trim(), slug: form.slug || generateSlug(form.name), image: form.image, orden: Number(form.orden) || 0 };
    try {
      if (editing) {
        await updateDoc(doc(db, COLLECTIONS.CATEGORIES, editing.id), { ...payload, updatedAt: serverTimestamp() });
        alerts.toast("Categoría actualizada");
      } else {
        await addDoc(collection(db, COLLECTIONS.CATEGORIES), { ...payload, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
        alerts.toast("Categoría creada");
      }
      setShowModal(false);
      fetchCategorias();
    } catch (e) { alerts.error("ERROR", e.message); }
  };

  const handleDelete = async (cat) => {
    const confirmed = await alerts.confirm("¿ELIMINAR CATEGORÍA?", `Se eliminará "${cat.name}"`, "SÍ, ELIMINAR");
    if (!confirmed) return;
    try {
      await deleteDoc(doc(db, COLLECTIONS.CATEGORIES, cat.id));
      alerts.toast("Categoría eliminada");
      fetchCategorias();
    } catch (e) { alerts.error("ERROR", e.message); }
  };

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="h-8 w-1 bg-azul-light rounded-full" />
                <h1 className="text-3xl font-black uppercase tracking-tight text-slate-800">Categorías</h1>
              </div>
              <p className="mt-1 ml-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Gestiona las categorías del catálogo</p>
            </div>
            <div className="flex gap-3">
              <button onClick={seedCategories}
                className="rounded-xl border-2 border-slate-200 px-4 py-3 text-xs font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-colors">
              Sembrar por defecto
            </button>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={openCreate}
              className="flex items-center gap-2 rounded-xl bg-azul px-6 py-3 font-bold text-xs uppercase tracking-widest text-white shadow-lg shadow-azul/20 hover:bg-azul-dark transition-colors">
              <Plus size={16} /> Nueva Categoría
            </motion.button>
          </div>
        </div>
      </motion.div>

      {loading ? (
        <div className="flex items-center justify-center py-32">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-azul border-t-transparent" />
        </div>
      ) : categorias.length === 0 ? (
        <div className="rounded-2xl bg-white p-16 text-center border border-slate-200 shadow-sm">
          <Layers size={64} className="mx-auto mb-4 text-slate-200" />
          <p className="text-sm font-black uppercase tracking-widest text-slate-400">No hay categorías</p>
          <button onClick={seedCategories} className="mt-4 text-xs font-bold text-azul-light hover:underline">
            + Crear categorías por defecto
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categorias.map((cat, i) => (
            <motion.div key={cat.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="h-32 bg-gradient-to-br from-azul/5 to-azul-light/5 flex items-center justify-center">
                {cat.image ? (
                  <img src={cat.image} alt={cat.name} className="h-full w-full object-cover opacity-60" />
                ) : (
                  <Layers size={40} className="text-slate-300" />
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-bold text-sm text-slate-800">{cat.name}</h3>
                  <span className="text-[9px] font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">Ord. {cat.orden ?? i}</span>
                </div>
                {cat.slug && <p className="text-[10px] text-slate-400 mb-3">/{cat.slug}</p>}
                <div className="flex gap-1">
                  <button onClick={() => openEdit(cat)}
                    className="flex-1 flex items-center justify-center gap-1 rounded-lg bg-azul/5 px-2 py-2 text-[9px] font-black uppercase text-azul hover:bg-azul/10 transition-colors">
                    <Pencil size={11} /> Editar
                  </button>
                  <button onClick={() => handleDelete(cat)}
                    className="flex-1 flex items-center justify-center gap-1 rounded-lg bg-red-100 px-2 py-2 text-[9px] font-black uppercase text-red-700 hover:bg-red-200 transition-colors">
                    <Trash2 size={11} /> Eliminar
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {showModal && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)} className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" />
          <motion.div initial={{ opacity: 0, scale: 0.95, x: "-50%", y: "-50%" }} animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }} exit={{ opacity: 0, scale: 0.95, x: "-50%", y: "-50%" }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg rounded-2xl bg-white p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-black uppercase text-slate-800">{editing ? "Editar Categoría" : "Nueva Categoría"}</h3>
              <button onClick={() => setShowModal(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Nombre *</label>
                <input type="text" value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value, slug: p.slug || generateSlug(e.target.value) }))}
                  placeholder="Ej: Fertilizantes" className={inputCls} autoFocus />
              </div>
              <div>
                <label className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Slug (URL)</label>
                <input type="text" value={form.slug} onChange={e => setForm(p => ({ ...p, slug: e.target.value }))}
                  placeholder="fertilizantes" className={inputCls} />
              </div>
              <div>
                <label className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">URL de imagen</label>
                <input type="text" value={form.image} onChange={e => setForm(p => ({ ...p, image: e.target.value }))}
                  placeholder="/categoria.jpg" className={inputCls} />
              </div>
              <div>
                <label className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Orden</label>
                <input type="number" min="0" value={form.orden} onChange={e => setForm(p => ({ ...p, orden: e.target.value }))} className={inputCls} />
              </div>
            </div>

            <div className="mt-8 flex gap-4">
              <button onClick={() => setShowModal(false)}
                className="flex-1 rounded-xl border-2 border-slate-200 bg-white px-6 py-3 font-bold text-sm text-slate-700 transition-all hover:bg-slate-50">
                Cancelar
              </button>
              <button onClick={handleSave}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-azul px-6 py-3 font-bold text-sm text-white shadow-lg shadow-azul/20 hover:bg-azul-dark transition-all">
                <Save size={16} /> {editing ? "Actualizar" : "Crear"}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </div>
    </div>
  );
}
