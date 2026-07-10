"use client";

import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import {
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from "firebase/auth";
import { useAuthStore } from "@/store/authStore";
import { COLLECTIONS } from "@/lib/constants";

export function useAuth() {
  const store = useAuthStore();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if (useAuthStore.persist?.hasHydrated?.()) {
      setHydrated(true);
    } else {
      const unsub = useAuthStore.persist?.onFinishHydration?.(() => setHydrated(true));
      return unsub;
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        store.setUser(firebaseUser);
        if (!store.userData || store.userData.email !== firebaseUser.email) {
          try {
            const docRef = doc(db, COLLECTIONS.USERS, firebaseUser.uid);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
              store.setUserData(docSnap.data());
            } else {
              const isAdminEmail =
                firebaseUser.email === "gerencia@khemiaindustrialperu.com" ||
                firebaseUser.email?.endsWith("@khemia.pe");
              store.setUserData({
                email: firebaseUser.email,
                name: firebaseUser.displayName || "Admin",
                role: isAdminEmail ? "admin" : "viewer",
              });
            }
          } catch {
            store.setUserData({
              email: firebaseUser.email,
              name: firebaseUser.displayName || "Admin",
              role: "admin",
            });
          }
        }
      } else {
        store.clearAuth();
      }
    });

    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    try {
      store.setLoading(true);
      const result = await signInWithEmailAndPassword(auth, email, password);
      return { success: true, user: result.user };
    } catch (err) {
      const message =
        err.code === "auth/user-not-found" || err.code === "auth/wrong-password"
          ? "Credenciales inválidas"
          : err.code === "auth/invalid-credential"
          ? "Credenciales inválidas"
          : "Error al iniciar sesión";
      store.setError(message);
      return { success: false, error: message };
    } finally {
      store.setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await firebaseSignOut(auth);
      store.clearAuth();
    } catch {
      console.error("Error al cerrar sesión");
    }
  };

  const isAdmin = store.userData?.role === "admin";
  const showLoading = !hydrated || (store.loading && !store.userData);

  return {
    user: store.user,
    userData: store.userData,
    loading: showLoading,
    error: store.error,
    isAdmin,
    login,
    logout,
  };
}
