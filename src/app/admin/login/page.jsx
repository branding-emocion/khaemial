"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, AlertCircle, Loader2, ChevronRight, FlaskConical } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";

export default function AdminLogin() {
  const router = useRouter();
  const { user, loading: authLoading, login, error: authError, isAdmin, userData } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!authLoading && user && userData) {
      router.replace(isAdmin ? "/admin" : "/admin");
    }
  }, [user, userData, isAdmin, authLoading, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    if (!email || !password) {
      setFormError("Por favor completa todos los campos.");
      return;
    }
    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);
    if (result.success) {
      router.replace("/admin");
    } else {
      setFormError(result.error);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 via-blue-100 to-blue-200">
        <Loader2 className="h-8 w-8 animate-spin text-azul" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-azul via-azul-dark to-blue-950 relative overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-azul-light/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'40\' height=\'40\' viewBox=\'0 0 40 40\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23FFFFFF\' fill-opacity=\'0.03\' fill-rule=\'evenodd\'%3E%3Ccircle cx=\'20\' cy=\'20\' r=\'3\'/%3E%3C/g%3E%3C/svg%3E")',
          backgroundSize: "40px 40px",
        }} />

        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <div className="flex items-center gap-3">
            <FlaskConical className="h-8 w-8 text-azul-light" />
            <span className="text-lg font-bold tracking-tight">Khemia Industrial</span>
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl font-bold leading-tight">
              Gestiona tu catálogo de productos químicos <span className="text-azul-light">desde un solo lugar</span>.
            </h2>
            <p className="text-blue-200 text-lg leading-relaxed">
              Administra productos, categorías, banners y cotizaciones de manera centralizada.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              <div>
                <p className="text-3xl font-bold text-azul-light">100%</p>
                <p className="text-xs text-blue-200 mt-1">Control</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-azul-light">24/7</p>
                <p className="text-xs text-blue-200 mt-1">Acceso</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-azul-light">0</p>
                <p className="text-xs text-blue-200 mt-1">Complicación</p>
              </div>
            </div>
          </div>

          <p className="text-xs text-blue-300">
            &copy; {new Date().getFullYear()} Khemia Industrial S.A.C. Todos los derechos reservados.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-white">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex justify-center mb-8">
            <div className="bg-azul px-6 py-4 rounded-2xl shadow-lg flex items-center gap-3">
              <FlaskConical className="h-6 w-6 text-azul-light" />
              <span className="text-white font-bold">Khemia Industrial</span>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-slate-900">Inicia sesión</h2>
          <p className="mt-2 text-sm text-slate-500">
            Accede al panel de administración de Khemia Industrial.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Correo electrónico
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@khemia.pe"
                  autoComplete="email"
                  className="w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-azul focus:border-transparent transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-1.5">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full pl-10 pr-10 py-2.5 border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-azul focus:border-transparent transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {(formError || authError) && (
              <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-700">{formError || authError}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full group relative flex items-center justify-center bg-azul py-3 px-6 rounded-lg text-sm font-bold text-white transition-all hover:bg-azul-dark shadow-lg shadow-azul/20 active:scale-[0.98] disabled:opacity-50"
            >
              {submitting ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <>
                  INGRESAR AL SISTEMA
                  <ChevronRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
