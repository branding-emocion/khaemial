"use client";

import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import NavBar from "@/components/nav/NavBar";
import Footer from "@/components/Footer";
import { SessionProvider } from "next-auth/react";
import CookieConsentDrawer from "@/components/page/KhemiaCookie";
import Providers from "./ProgressBarProvider";

export default function PublicShell({ children }) {
  const pathname = usePathname();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    setIsAdmin(pathname?.startsWith("/admin") ?? false);
  }, [pathname]);

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <SessionProvider>
      <NavBar />
      <Providers>
        <main>{children}</main>
      </Providers>
      <CookieConsentDrawer />
      <Footer />
    </SessionProvider>
  );
}
