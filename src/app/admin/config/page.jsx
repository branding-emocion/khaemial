"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  collection, getDocs, addDoc, updateDoc, deleteDoc,
  doc, serverTimestamp, query, orderBy,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { COLLECTIONS } from "@/lib/constants";
import { alerts } from "@/lib/alerts";
import {
  Save, Plus, Trash2, X, Globe, Mail, Phone, MapPin, Clock, Facebook, Instagram, Linkedin,
} from "lucide-react";

const inputCls = "w-full rounded-xl border border-slate-200 bg-[#FAFAFA] px-4 py-3 text-sm font-bold text-slate-800 outline-none transition-all focus:border-azul focus:ring-2 focus:ring-azul/10 placeholder:text-slate-300 placeholder:font-normal";
const Label = ({ children }) => (
  <label className="mb-1.5 block text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{children}</label>
);

export default function AdminConfigPage() {
  const [configs, setConfigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [form, setForm] = useState({
    companyName: "", email: "", phone: "", whatsapp: "",
    address: "", city: "", country: "", schedule: "",
    social: { facebook: "", instagram: "", linkedin: "" },
    mapEmbed: "",
  });

  useEffect(() => { fetchConfigs(); }, []);

  const fetchConfigs = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(query(collection(db, COLLECTIONS.SETTINGS), orderBy("createdAt", "desc")));
      const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      setConfigs(data);
      if (data.length > 0) {
        const c = data[0];
        setSelectedId(c.id);
        setForm({
          companyName: c.companyName || "",
          email: c.email || "",
          phone: c.phone || "",
          whatsapp: c.whatsapp || "",
          address: c.address || "",
          city: c.city || "",
          country: c.country || "",
          schedule: c.schedule || "",
          social: {
            facebook: c.social?.facebook || "",
            instagram: c.social?.instagram || "",
            linkedin: c.social?.linkedin || "",
          },
          mapEmbed: c.mapEmbed || "",
        });
      }
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const handleSave = async () => {
    if (!form.companyName.trim()) { alerts.warning("NOMBRE DE EMPRESA REQUERIDO"); return; }
    try {
      alerts.loading("Guardando...");
      const payload = {
        ...form,
        companyName: form.companyName.trim(),
        updatedAt: serverTimestamp(),
      };
      if (selectedId) {
        await updateDoc(doc(db, COLLECTIONS.SETTINGS, selectedId), payload);
      } else {
        await addDoc(collection(db, COLLECTIONS.SETTINGS), { ...payload, createdAt: serverTimestamp() });
      }
      alerts.close();
      alerts.toast("Configuración guardada");
      fetchConfigs();
    } catch (e) {
      alerts.close();
      alerts.error("ERROR", e.message);
    }
  };

  const socialFields = [
    { key: "facebook", label: "Facebook", icon: Facebook, placeholder: "https://facebook.com/..." },
    { key: "instagram", label: "Instagram", icon: Instagram, placeholder: "https://instagram.com/..." },
    { key: "linkedin", label: "LinkedIn", icon: Linkedin, placeholder: "https://linkedin.com/..." },
  ];

  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="h-8 w-1 bg-azul-light rounded-full" />
                <h1 className="text-3xl font-black uppercase tracking-tight text-slate-800">Configuración</h1>
              </div>
              <p className="mt-1 ml-4 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
                Datos de contacto, redes sociales y configuración general
              </p>
            </div>
            <button onClick={handleSave}
              className="flex items-center gap-2 rounded-xl bg-azul px-6 py-3 font-bold text-xs uppercase tracking-widest text-white shadow-lg shadow-azul/20 hover:bg-azul-dark transition-colors">
              <Save size={16} /> Guardar
            </button>
          </div>
        </motion.div>

        {loading ? (
          <div className="flex items-center justify-center py-32">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-azul border-t-transparent" />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <h2 className="font-black text-sm uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                <Globe size={16} /> Información de la Empresa
              </h2>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label>Nombre de la empresa</Label>
                  <input type="text" value={form.companyName} onChange={e => setForm(p => ({ ...p, companyName: e.target.value }))} className={inputCls} />
                </div>
                <div>
                  <Label>Email de contacto</Label>
                  <div className="relative">
                    <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300" />
                    <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} className={`${inputCls} pl-10`} />
                  </div>
                </div>
                <div>
                  <Label>Teléfono</Label>
                  <div className="relative">
                    <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300" />
                    <input type="text" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} className={`${inputCls} pl-10`} />
                  </div>
                </div>
                <div>
                  <Label>WhatsApp (solo números)</Label>
                  <div className="relative">
                    <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300" />
                    <input type="text" value={form.whatsapp} onChange={e => setForm(p => ({ ...p, whatsapp: e.target.value }))} className={`${inputCls} pl-10`} placeholder="51977158411" />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <h2 className="font-black text-sm uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                <MapPin size={16} /> Dirección y Ubicación
              </h2>
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <Label>Dirección</Label>
                  <input type="text" value={form.address} onChange={e => setForm(p => ({ ...p, address: e.target.value }))} className={inputCls} />
                </div>
                <div>
                  <Label>Ciudad / Región</Label>
                  <input type="text" value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))} className={inputCls} />
                </div>
                <div>
                  <Label>País</Label>
                  <input type="text" value={form.country} onChange={e => setForm(p => ({ ...p, country: e.target.value }))} className={inputCls} />
                </div>
                <div className="col-span-2">
                  <Label>Horario de atención</Label>
                  <div className="relative">
                    <Clock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300" />
                    <input type="text" value={form.schedule} onChange={e => setForm(p => ({ ...p, schedule: e.target.value }))}
                      className={`${inputCls} pl-10`} placeholder="Lun - Vie: 9am - 6pm | Sáb: 9am - 1pm" />
                  </div>
                </div>
                <div className="col-span-2">
                  <Label>Google Maps Embed URL</Label>
                  <input type="text" value={form.mapEmbed} onChange={e => setForm(p => ({ ...p, mapEmbed: e.target.value }))}
                    className={inputCls} placeholder="<iframe src=... o URL del embed" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <h2 className="font-black text-sm uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                <Globe size={16} /> Redes Sociales
              </h2>
              <div className="grid grid-cols-1 gap-4">
                {socialFields.map(sf => {
                  const Icon = sf.icon;
                  return (
                    <div key={sf.key}>
                      <Label>{sf.label}</Label>
                      <div className="relative">
                        <Icon size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-300" />
                        <input type="text" value={form.social[sf.key]} onChange={e => setForm(p => ({ ...p, social: { ...p.social, [sf.key]: e.target.value } }))}
                          className={`${inputCls} pl-10`} placeholder={sf.placeholder} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <h2 className="font-black text-sm uppercase tracking-widest text-slate-500 mb-2">Vista previa de datos</h2>
              <p className="text-xs text-slate-400 mb-4">Estos datos se usan en el sitio web (contacto, footer, etc.)</p>
              <div className="bg-slate-50 rounded-xl p-4 text-sm space-y-2">
                <p><span className="font-bold text-slate-600">Empresa:</span> {form.companyName || "—"}</p>
                <p><span className="font-bold text-slate-600">Email:</span> {form.email || "—"}</p>
                <p><span className="font-bold text-slate-600">Teléfono:</span> {form.phone || "—"}</p>
                <p><span className="font-bold text-slate-600">WhatsApp:</span> {form.whatsapp || "—"}</p>
                <p><span className="font-bold text-slate-600">Dirección:</span> {form.address || "—"}</p>
                <p><span className="font-bold text-slate-600">Horario:</span> {form.schedule || "—"}</p>
                <p><span className="font-bold text-slate-600">Redes:</span> {
                  Object.values(form.social).filter(Boolean).length || "0"} configurada(s)</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
