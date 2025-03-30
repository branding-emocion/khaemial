"use client";

import { useState, useEffect } from "react";

const CookieConsentDrawer = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Comprobar si el usuario ya ha dado consentimiento
    const hasConsent = localStorage.getItem("cookieConsent");
    if (!hasConsent) {
      // Mostrar el drawer después de un pequeño retraso
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setIsVisible(false);
  };

  const handleReject = () => {
    localStorage.setItem("cookieConsent", "rejected");
    setIsVisible(false);
  };

  const handleOpenPreferences = () => {
    // Aquí podrías implementar la lógica para abrir un panel de preferencias
    // console.log("Abrir panel de preferencias");
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-lg z-50">
      <div className="container mx-auto p-4 max-w-6xl">
        <div className="iubenda-banner-content" role="document">
          <div className="mt-2">
            <p className="text-sm mb-2">
              Khemia Industrial Peru y 1 terceros seleccionados recogemos
              información personal según se especifica en la{" "}
              <a
                href="https://www.iubenda.com/privacy-policy/43565732/legal?an=no&s_ck=false&newmarkup=yes"
                className="text-blue-600 hover:underline font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                política de privacidad
              </a>{" "}
              y utilizamos cookies o tecnologías similares con fines técnicos y,
              con su consentimiento, para las finalidades de{" "}
              <strong>medición</strong> según se especifica en la{" "}
              <a
                href="https://www.iubenda.com/privacy-policy/43565732/cookie-policy?an=no&s_ck=false&newmarkup=yes"
                className="text-blue-600 hover:underline font-medium"
                target="_blank"
                rel="noopener noreferrer"
              >
                política de cookies
              </a>
              .
            </p>
            <p className="text-sm mb-2">
              Usted es libre de otorgar, denegar o revocar su consentimiento en
              cualquier momento{" "}
              <button
                onClick={handleOpenPreferences}
                className="text-blue-600 hover:underline font-medium"
              >
                accediendo al panel de preferencias
              </button>
              . Denegar el consentimiento puede provocar que las características
              relacionadas no estén disponibles.
            </p>
            <p className="text-sm mb-2">
              Utilice el botón "Aceptar" para dar su consentimiento. Utilice el
              botón "Rechazar" para continuar sin aceptar.
            </p>
          </div>
          <div className="flex justify-end space-x-4 mt-4">
            <button
              onClick={handleReject}
              className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300"
            >
              Rechazar
            </button>
            <button
              onClick={handleAccept}
              className="px-4 py-2 bg-blue-600 border border-blue-600 rounded-md text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              Aceptar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsentDrawer;
