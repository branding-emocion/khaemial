import { useEffect, useState } from "react";

const API_URL = "https://api.apis.net.pe/v2/sunat/tipo-cambio";
const API_TOKEN = "apis-token-13775.cEpyCA5LizNCefRzZuBnWDuJsVM3MOYd";

export function useExchangeRate() {
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);

  useEffect(() => {
    // Only run this code on the client side
    if (typeof window === "undefined") return;

    const fetchExchangeRate = async () => {
      const storedRate = localStorage.getItem("exchangeRate");
      const lastUpdated = localStorage.getItem("exchangeRateTimestamp");

      // Check if we have a valid stored rate
      if (storedRate && lastUpdated) {
        const now = Date.now();
        const hoursPassed = (now - parseInt(lastUpdated)) / (1000 * 60 * 60);
        if (hoursPassed < 24) {
          setExchangeRate(parseFloat(storedRate));
          return;
        }
      }

      // Format date on client side to avoid mismatch
      const today = new Date().toISOString().split("T")[0];

      try {
        const res = await fetch(`/api/exchange-rate?date=${today}`);
        const data = await res.json();

        if (data?.precioVenta) {
          setExchangeRate(data.precioVenta);
          localStorage.setItem("exchangeRate", data.precioVenta.toString());
          localStorage.setItem("exchangeRateTimestamp", Date.now().toString());
        }
      } catch (err) {
        console.error("Error obteniendo tipo de cambio: " + today, err);
      }
    };

    fetchExchangeRate();
  }, []);

  return exchangeRate;
}
