"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  collection, getDocs, addDoc, updateDoc, deleteDoc,
  doc, serverTimestamp, query, orderBy,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { COLLECTIONS, PRESENTACIONES, APLICACIONES } from "@/lib/constants";
import { alerts } from "@/lib/alerts";
import {
  Plus, Pencil, Trash2, Eye, EyeOff, Search, Package, X,
  Upload, Tag, FlaskConical, Star, StarOff,
} from "lucide-react";

const inputCls =
  "w-full rounded-xl border border-slate-200 bg-[#FAFAFA] px-4 py-3 text-sm font-bold text-slate-800 outline-none transition-all focus:border-azul focus:ring-2 focus:ring-azul/10 placeholder:text-slate-300 placeholder:font-normal";

const Label = ({ children }) => (
  <label className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{children}</label>
);

const EMPTY_PROD = {
  name: "", description: "", category: "Todas", presentacion: "", aplicacion: "",
  image: "", stock: 0, price: "", subcategory: "", usos: "", almacenamiento: "",
  active: true, destacado: false,
};

export default function AdminProductosPage() {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_PROD);
  const [uploading, setUploading] = useState(false);

  useEffect(() => { fetchProductos(); }, []);

  const fetchProductos = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, COLLECTIONS.PRODUCTS), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      setProductos(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alerts.warning("ARCHIVO INVÁLIDO", "Solo se permiten imágenes.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alerts.warning("IMAGEN MUY GRANDE", "El máximo es 5 MB.");
      return;
    }
    try {
      setUploading(true);
      const storageRef = ref(storage, `khemia/productos/${Date.now()}_${file.name}`);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);
      setForm(p => ({ ...p, image: url }));
      alerts.toast("Imagen subida");
    } catch {
      alerts.error("ERROR AL SUBIR");
    } finally { setUploading(false); }
  };

  const openCreate = () => { setEditing(null); setForm(EMPTY_PROD); setShowModal(true); };

  const openEdit = (prod) => {
    setEditing(prod);
    setForm({
      name: prod.name || "", description: prod.description || "",
      category: prod.category || "Todas", presentacion: prod.presentacion || "",
      aplicacion: prod.aplicacion || "", image: prod.image || "",
      stock: prod.stock ?? 0, price: prod.price ?? "",
      subcategory: prod.subcategory || "", usos: prod.usos || "",
      almacenamiento: prod.almacenamiento || "",
      active: prod.active !== false, destacado: prod.destacado || false,
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.name.trim()) { alerts.warning("NOMBRE REQUERIDO"); return; }
    const payload = {
      ...form, name: form.name.trim(),
      price: form.price ? Number(form.price) : null,
      stock: Number(form.stock) || 0,
    };
    try {
      alerts.loading("Guardando...");
      if (editing) {
        await updateDoc(doc(db, COLLECTIONS.PRODUCTS, editing.id), { ...payload, updatedAt: serverTimestamp() });
      } else {
        await addDoc(collection(db, COLLECTIONS.PRODUCTS), { ...payload, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
      }
      alerts.close();
      alerts.toast(editing ? "Producto actualizado" : "Producto creado");
      setShowModal(false);
      fetchProductos();
    } catch (e) {
      alerts.close();
      alerts.error("ERROR AL GUARDAR", e.message);
    }
  };

  const handleDelete = async (prod) => {
    const confirmed = await alerts.confirm("¿ELIMINAR PRODUCTO?", `Se eliminará "${prod.name}"`, "SÍ, ELIMINAR");
    if (!confirmed) return;
    try {
      await deleteDoc(doc(db, COLLECTIONS.PRODUCTS, prod.id));
      alerts.toast("Producto eliminado");
      fetchProductos();
    } catch (e) { alerts.error("ERROR", e.message); }
  };

  const toggleActive = async (prod) => {
    await updateDoc(doc(db, COLLECTIONS.PRODUCTS, prod.id), { active: !prod.active, updatedAt: serverTimestamp() });
    fetchProductos();
  };

  const toggleDestacado = async (prod) => {
    await updateDoc(doc(db, COLLECTIONS.PRODUCTS, prod.id), { destacado: !prod.destacado, updatedAt: serverTimestamp() });
    fetchProductos();
  };

  const filtered = productos.filter(p =>
    p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="h-8 w-1 bg-azul-light rounded-full" />
                <h1 className="text-3xl font-black uppercase tracking-tight text-slate-800">Productos</h1>
              </div>
              <p className="mt-1 ml-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                Gestiona el catálogo de productos químicos
              </p>
            </div>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={openCreate}
              className="flex items-center gap-2 rounded-xl bg-azul px-6 py-3 font-bold text-xs uppercase tracking-widest text-white shadow-lg shadow-azul/20 hover:bg-azul-dark transition-colors"
            >
              <Plus size={16} /> Nuevo Producto
            </motion.button>
          </div>
        </motion.div>

        <div className="mb-6 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
            <input type="text" placeholder="Buscar productos..." value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-12 pr-4 text-sm font-bold text-slate-800 outline-none transition-all focus:border-azul focus:ring-2 focus:ring-azul/10 placeholder:text-slate-300 placeholder:font-normal shadow-sm"
            />
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-azul border-t-transparent" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl bg-white p-16 text-center border border-slate-200 shadow-sm">
            <Package size={64} className="mx-auto mb-4 text-slate-200" />
            <p className="text-sm font-black uppercase tracking-widest text-slate-400">No hay productos</p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((prod, i) => (
              <motion.div key={prod.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:border-azul-light/50 transition-all duration-300"
              >
                <div className="absolute right-3 top-3 z-10 flex flex-col gap-1">
                  <span className={`rounded-full px-2 py-0.5 text-[9px] font-black uppercase ${prod.active !== false ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                    {prod.active !== false ? "Activo" : "Inactivo"}
                  </span>
                  {prod.destacado && (
                    <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-[9px] font-black uppercase text-yellow-700">★ Dest.</span>
                  )}
                </div>

                <div className="relative h-44 overflow-hidden bg-[#FAFAFA]">
                  {prod.image
                    ? <img src={prod.image} alt={prod.name} className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105" />
                    : <div className="flex h-full items-center justify-center"><FlaskConical size={40} className="text-slate-200" /></div>
                  }
                  <div className="absolute bottom-2 left-2 rounded-lg bg-azul px-3 py-1">
                    <span className="text-xs font-black text-white">{prod.stock || 0} uds</span>
                  </div>
                  {prod.presentacion && (
                    <div className="absolute bottom-2 right-2 rounded-lg bg-white/90 px-2 py-1 border border-slate-200">
                      <span className="text-[9px] font-bold text-slate-600">{prod.presentacion}</span>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  {prod.category && (
                    <div className="mb-1 flex items-center gap-1">
                      <Tag size={9} className="text-azul-light" />
                      <span className="text-[9px] font-black uppercase tracking-[0.2em] text-azul-light">{prod.category}</span>
                    </div>
                  )}
                  <h3 className="mb-2 line-clamp-2 text-sm font-black uppercase tracking-wide text-slate-800 leading-tight">
                    {prod.name}
                  </h3>
                  {prod.description && (
                    <p className="text-[11px] text-slate-500 line-clamp-2 mb-3">{prod.description}</p>
                  )}
                  <div className="grid grid-cols-2 gap-1">
                    <button onClick={() => openEdit(prod)}
                      className="flex items-center justify-center gap-1 rounded-lg bg-azul/5 px-2 py-2 text-[9px] font-black uppercase text-azul hover:bg-azul/10 transition-colors">
                      <Pencil size={11} /> Editar
                    </button>
                    <button onClick={() => toggleActive(prod)}
                      className={`flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-[9px] font-black uppercase transition-colors ${prod.active !== false ? "bg-orange-100 text-orange-700 hover:bg-orange-200" : "bg-green-100 text-green-700 hover:bg-green-200"}`}>
                      {prod.active !== false ? <EyeOff size={11} /> : <Eye size={11} />}
                      {prod.active !== false ? "Ocultar" : "Activar"}
                    </button>
                    <button onClick={() => toggleDestacado(prod)}
                      className={`flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-[9px] font-black uppercase transition-colors ${prod.destacado ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200" : "bg-[#FAFAFA] text-slate-500 hover:bg-slate-100"}`}>
                      {prod.destacado ? <Star size={11} /> : <StarOff size={11} />}
                      {prod.destacado ? "Quitar" : "Destacar"}
                    </button>
                    <button onClick={() => handleDelete(prod)}
                      className="flex items-center justify-center gap-1 rounded-lg bg-red-100 px-2 py-2 text-[9px] font-black uppercase text-red-700 hover:bg-red-200 transition-colors">
                      <Trash2 size={11} /> Eliminar
                    </button>
                  </div>
                </div>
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
              className="fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-black uppercase text-slate-800">{editing ? "Editar Producto" : "Nuevo Producto"}</h3>
                <button onClick={() => setShowModal(false)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 transition-colors">
                  <X size={20} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label>Nombre del producto *</Label>
                    <input type="text" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                      placeholder="Ej: Ácido Sulfúrico" className={inputCls} />
                  </div>
                  <div>
                    <Label>Descripción</Label>
                    <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                      placeholder="Descripción del producto..." className={`${inputCls} min-h-[100px] resize-none`} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Categoría</Label>
                      <select value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))} className={inputCls}>
                        <option value="Todas">Todas</option>
                        <option value="Avicolas y Agropecuarios">Avícolas y Agropecuarios</option>
                        <option value="Productos de Limpieza">Productos de Limpieza</option>
                        <option value="Agroindustria y Agroquimico">Agroindustria y Agroquímico</option>
                        <option value="Fertilizantes">Fertilizantes</option>
                      </select>
                    </div>
                    <div>
                      <Label>Presentación</Label>
                      <select value={form.presentacion} onChange={e => setForm(p => ({ ...p, presentacion: e.target.value }))} className={inputCls}>
                        <option value="">Seleccionar</option>
                        {PRESENTACIONES.map(p => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Aplicación</Label>
                      <select value={form.aplicacion} onChange={e => setForm(p => ({ ...p, aplicacion: e.target.value }))} className={inputCls}>
                        <option value="">Seleccionar</option>
                        {APLICACIONES.map(a => <option key={a} value={a}>{a}</option>)}
                      </select>
                    </div>
                    <div>
                      <Label>Stock</Label>
                      <input type="number" min="0" value={form.stock} onChange={e => setForm(p => ({ ...p, stock: e.target.value }))} className={inputCls} />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Imagen del producto</Label>
                    <div className="flex items-center gap-4">
                      {form.image ? (
                        <div className="relative h-24 w-24 rounded-xl overflow-hidden border border-slate-200">
                          <img src={form.image} alt="" className="h-full w-full object-cover" />
                          <button onClick={() => setForm(p => ({ ...p, image: "" }))}
                            className="absolute -right-2 -top-2 rounded-full bg-red-500 p-0.5 text-white">
                            <X size={12} />
                          </button>
                        </div>
                      ) : (
                        <label className={`flex h-24 w-24 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-[#FAFAFA] hover:border-azul transition-all ${uploading ? "pointer-events-none" : ""}`}>
                          {uploading
                            ? <div className="h-5 w-5 animate-spin rounded-full border-2 border-azul border-t-transparent" />
                            : <><Upload size={20} className="text-slate-300" /><span className="text-[8px] font-bold text-slate-300 mt-1">SUBIR</span></>
                          }
                          <input type="file" accept="image/*" onChange={handleImage} className="hidden" disabled={uploading} />
                        </label>
                      )}
                    </div>
                  </div>
                  <div>
                    <Label>Usos</Label>
                    <textarea value={form.usos} onChange={e => setForm(p => ({ ...p, usos: e.target.value }))}
                      placeholder="Descripción de usos..." className={`${inputCls} min-h-[80px] resize-none`} />
                  </div>
                  <div>
                    <Label>Almacenamiento</Label>
                    <textarea value={form.almacenamiento} onChange={e => setForm(p => ({ ...p, almacenamiento: e.target.value }))}
                      placeholder="Instrucciones de almacenamiento..." className={`${inputCls} min-h-[80px] resize-none`} />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4 justify-end">
                <button onClick={() => setShowModal(false)}
                  className="rounded-xl border-2 border-slate-200 bg-white px-6 py-3 font-bold text-sm text-slate-700 transition-all hover:bg-slate-50">
                  Cancelar
                </button>
                <button onClick={handleSave}
                  className="flex items-center gap-2 rounded-xl bg-azul px-6 py-3 font-bold text-sm text-white shadow-lg shadow-azul/20 hover:bg-azul-dark transition-all">
                  {editing ? "Actualizar" : "Crear"} Producto
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
