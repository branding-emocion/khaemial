"use client"; 

import { useEffect } from "react";

export default function IubendaScripts() {
  useEffect(() => {
    // Agregar la configuración de Iubenda dinámicamente en el cliente
    const scriptConfig: HTMLScriptElement = document.createElement("script");
    scriptConfig.innerHTML = `
      var _iub = _iub || [];
      _iub.csConfiguration = {"siteId":3971171,"cookiePolicyId":43565732,"lang":"es","storage":{"useSiteId":true}};
    `;
    document.head.appendChild(scriptConfig);

    // Agregar los otros scripts dinámicamente
    const scriptUrls: string[] = [
      "https://cs.iubenda.com/autoblocking/3971171.js",
      "//cdn.iubenda.com/cs/gpp/stub.js",
      "//cdn.iubenda.com/cs/iubenda_cs.js",
    ];

    const scriptElements: HTMLScriptElement[] = scriptUrls.map((src) => {
      const script: HTMLScriptElement = document.createElement("script");
      script.src = src;
      script.async = true;
      document.head.appendChild(script);
      return script;
    });

    return () => {
      // Limpiar scripts al desmontar el componente
      document.head.removeChild(scriptConfig);
      scriptElements.forEach((script) => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      });
    };
  }, []);

  return null; // No renderiza nada
}
