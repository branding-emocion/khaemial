"use client";

import { FaShoppingCart } from "react-icons/fa";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { useCart } from "@/hooks/use-cart";
import { phoneNumber } from "@/utils/consts";
import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { useSession } from "next-auth/react";
import { useExchangeRate } from "@/hooks/use-exchange-rate";
import { type fromValues } from "@/types/quoteFrom";
import { signIn } from "next-auth/react";
import CartList from "./CartList";
import FromModal from "./FormModal";
type Data = {
  tipo: string;
  message: string;
};
export default function Cart({ inverted }: { inverted: boolean }) {
  const { toast } = useToast();
  const [data, setData] = useState<Data>();
  const { items, removeAll } = useCart();
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();

  const exchangeRate = useExchangeRate();

  const totalUSD = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalPEN = exchangeRate ? totalUSD * exchangeRate : null;
  const totalProducts = items.reduce((sum, item) => sum + item.quantity, 0);

  const messageWhatsApp = `¡Hola KhemiaBot! %0A%0A  Aquí está mi pedido  :%0A%0A${items
    .map(
      (item) =>
        `- ${item.name} - (x${item.quantity}) : $${(
          item.price * item.quantity
        ).toFixed(2)}`
    )
    .join(
      "%0A"
    )}%0A%0ACantidad de productos: ${totalProducts}%0A%0ATotal del Pedido: $${totalPEN?.toFixed(
    2
  )}`;

  const messageEmail = `¡Hola KhemiaBot!\n\nAquí está mi pedido:\n\n${items
    .map(
      (item) =>
        `- ${item.name} - (x${item.quantity}) : $${(
          item.price * item.quantity
        ).toFixed(2)}`
    )
    .join(
      "\n"
    )}\n\nCantidad de productos: ${totalProducts}\n\nTotal del Pedido: $${totalPEN?.toFixed(
    2
  )}`;

  const createMessage = (data: fromValues) => {
    let fullMessage = `${messageWhatsApp}%0A%0ADatos del comprador:%0A%0ANombre: ${data.fullName}%0ADNI/RUC: ${data.documentNumber}%0AEmail: ${data.email}%0ATeléfono: ${data.phone}`;

    data.details ? (fullMessage += `%0ADetalles: ${data.details}`) : null;
    return fullMessage;
  };

  const handleQuoteSubmitWhatsApp = (formData: fromValues) => {
    setData({ tipo: "success", message: "Pedido enviado" });
    const fullMessage = createMessage(formData);
    window.open(`https://wa.me/${phoneNumber}?text=${fullMessage}`, "_blank");
    setShowQuoteModal(false);
    setIsOpen(false);
  };

  const handleQuoteSubmitEmail = (formData: fromValues) => {
    if (!session) {
      console.log("No estás autenticado, inicia sesión para enviar correos");
      signIn("google");
      return;
    }

    // Crear tabla HTML con los productos
    const productsTable = items
      .map(
        (item) => `
      <tr>
        <td style="border: 1px solid #ddd; padding: 8px;">${item.name}</td>
        <td style="border: 1px solid #ddd; padding: 8px; text-align: center;">${
          item.quantity
        }</td>
        <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">$${item.price.toFixed(
          2
        )}</td>
        <td style="border: 1px solid #ddd; padding: 8px; text-align: right;">$${(
          item.price * item.quantity
        ).toFixed(2)}</td>
      </tr>
    `
      )
      .join("");

    // Template HTML para el correo
    const htmlContent = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Solicitud de Cotización - KHEMIA INDUSTRIAL</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f5f5f5;
            color: #333;
        }
        .container {
            max-width: 650px;
            margin: 0 auto;
            background-color: #FFFFFF;
            border: 1px solid #ddd;
        }
        .header {
            background-color: #0E2744;
            color: white;
            padding: 10px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .logo {
            width: 150px;
            height: 50px;
            background-color: #FFFFFF;
            border-radius: 4px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-weight: bold;
            color: #0E2744;
        }
        .title-section {
            text-align: center;
            border-bottom: 2px solid #1188E9;
            padding: 10px 0;
            margin: 0 20px;
        }
        .title {
            color: #0E2744;
            font-size: 20px;
            font-weight: bold;
            margin: 0;
        }
        .content {
            padding: 20px;
        }
        .section {
            margin-bottom: 20px;
        }
        .section-title {
            background-color: #1188E9;
            color: white;
            padding: 8px 15px;
            font-weight: bold;
            border-radius: 4px;
        }
        .section-content {
            padding: 10px 15px;
            background-color: #f9f9f9;
            border: 1px solid #eee;
        }
        .customer-data {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }
        .customer-data th, .customer-data td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
        }
        .customer-data th {
            background-color: #06426F;
            color: white;
        }
        .products-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }
        .products-table th, .products-table td {
            border: 1px solid #ddd;
            padding: 8px;
        }
        .products-table th {
            background-color: #06426F;
            color: white;
            text-align: left;
        }
        .products-table tr:nth-child(even) {
            background-color: #f2f2f2;
        }
        .footer {
            background-color: #0E2744;
            color: white;
            text-align: center;
            padding: 15px;
            font-size: 12px;
        }
        .contact {
            color: #1188E9;
            font-weight: bold;
        }
        .total-row {
            font-weight: bold;
            background-color: #e9f5ff !important;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">KHEMIA INDUSTRIAL</div>
            <div>Versión: 01</div>
        </div>
        
        <div class="title-section">
            <h1 class="title">SOLICITUD DE COTIZACIÓN</h1>
        </div>
        
        <div class="content">
            <div class="section">
                <div class="section-title">PRODUCTOS SOLICITADOS</div>
                <div class="section-content">
                    <table class="products-table">
                        <thead>
                            <tr>
                                <th>Producto</th>
                                <th style="text-align: center;">Cantidad</th>
                                <th style="text-align: right;">Precio Unit.</th>
                                <th style="text-align: right;">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${productsTable}
                            <tr class="total-row">
                                <td colspan="2" style="text-align: right; padding: 8px;">Total en USD:</td>
                                <td colspan="2" style="text-align: right; padding: 8px;">$${totalUSD.toFixed(
                                  2
                                )}</td>
                            </tr>
                            <tr class="total-row">
                                <td colspan="2" style="text-align: right; padding: 8px;">Total en Soles:</td>
                                <td colspan="2" style="text-align: right; padding: 8px;">S/. ${totalPEN?.toFixed(
                                  2
                                )}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div class="section">
                <div class="section-title">DATOS DEL CLIENTE</div>
                <div class="section-content">
                    <table class="customer-data">
                        <tr>
                            <th>Nombre Completo</th>
                            <td>${formData.fullName}</td>
                        </tr>
                        <tr>
                            <th>DNI/RUC</th>
                            <td>${formData.documentNumber}</td>
                        </tr>
                        <tr>
                            <th>Email</th>
                            <td>${formData.email}</td>
                        </tr>
                        <tr>
                            <th>Teléfono</th>
                            <td>${formData.phone}</td>
                        </tr>
                        <tr>
                            <th>Detalles Adicionales</th>
                            <td>${
                              formData.details ||
                              "No se proporcionaron detalles adicionales"
                            }</td>
                        </tr>
                    </table>
                </div>
            </div>
            
            <div class="section">
                <div class="section-title">INFORMACIÓN ADICIONAL</div>
                <div class="section-content">
                    <p>Los datos proporcionados en esta solicitud son responsabilidad del cliente. Esta cotización será procesada por nuestro equipo comercial a la brevedad posible.</p>
                    <p>KHEMIA INDUSTRIAL S.A.C. agradece su interés en nuestros productos y servicios.</p>
                </div>
            </div>
        </div>
        
        <div class="footer">
            <p>Dirección: AV.05 DE ABRIL MZA. Q LOTE 3 URB SANTA SOFIA LA LIBERTAD - TRUJILLO</p>
            <p>Central de Ventas: 977 158 411</p>
            <p>E-mail: <span class="contact">gerencia.logistica@khemiaindustrial.com</span></p>
            <p>TRUJILLO - PERÚ</p>
        </div>
    </div>
</body>
</html>`;

    // También creamos una versión de texto plano para clientes de correo que no soporten HTML
    let plainTextContent = `COTIZACIÓN DE COMPRA - KHEMIA INDUSTRIAL\n\n`;
    plainTextContent += `PRODUCTOS SOLICITADOS:\n`;
    items.forEach((item) => {
      plainTextContent += `- ${item.name} (x${item.quantity}): $${(
        item.price * item.quantity
      ).toFixed(2)}\n`;
    });
    plainTextContent += `\nTotal en USD: $${totalUSD.toFixed(2)}\n`;
    plainTextContent += `Total en Soles: S/. ${totalPEN?.toFixed(2)}\n\n`;
    plainTextContent += `DATOS DEL CLIENTE:\n`;
    plainTextContent += `Nombre: ${formData.fullName}\n`;
    plainTextContent += `DNI/RUC: ${formData.documentNumber}\n`;
    plainTextContent += `Email: ${formData.email}\n`;
    plainTextContent += `Teléfono: ${formData.phone}\n`;
    if (formData.details) {
      plainTextContent += `Detalles: ${formData.details}\n`;
    }

    // Enviar el correo con ambos formatos
    sendEmail(
      "comercial@khemiaindustrialperu.com",
      "Cotización de Compra - Khemia Industrial",
      htmlContent,
      plainTextContent
    );

    // Mostrar mensaje de éxito
    setData({ tipo: "success", message: "Cotización enviada por correo" });
    setShowQuoteModal(false);
    setIsOpen(false);
  };

  const sendEmail = async (
    to: String,
    subject: String,
    htmlMessage: String,
    textMessage: String
  ) => {
    try {
      const response = await fetch("/api/Gmail/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to,
          subject,
          message: textMessage,
          htmlMessage: htmlMessage,
          isHtml: true,
        }),
      });

      const data = await response.json();
      console.log("correo enviado (cliente)", data);
      setData(data);
      return data;
    } catch (error) {
      console.error("Error enviando correo en el componente sendEmail:", error);
      setData({ tipo: "error", message: "Error al enviar el correo" });
      throw error;
    }
  };

  useEffect(() => {
    if (totalProducts === 0) {
      setShowQuoteModal(false);
    }
  }, [totalProducts]);

  useEffect(() => {
    if (!data) return;
    toast({
      title: data.tipo === "success" ? "!Felicidades!" : "Error",
      description: data.message,
      className: data.tipo === "success" ? "bg-green-200" : "bg-red-200",
      action: <ToastAction altText="Cerrar Alerta">Hecho</ToastAction>,
    });
  }, [data]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="relative p-2 hover:shadow-lg rounded-full"
      >
        <FaShoppingCart
          className={`h-6 w-6 ${inverted ? "text-white" : "text-azul"}`}
        />
        {items.length > 0 && (
          <span
            className={`absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full  text-xs font-semibold text-white ${
              inverted ? "bg-azul-light " : "bg-azul-contrast "
            }`}
          >
            {totalProducts.toFixed(0)}
          </span>
        )}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full xl:w-[28%] lg:w-[30%] md:w-[40%] sm:w-[50%] w-[60%] bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Carrito de Productos</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <IoIosCloseCircleOutline className="h-10 w-10 text-azul-contrast" />
              </button>
            </div>
          </div>

          <CartList setIsOpenCart={setIsOpen} />

          {/* Footer */}
          <div className="border-t p-4 space-y-4">
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total en USD</span>
              <span>$ {totalUSD.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total en Soles</span>
              <span>
                {totalPEN !== null
                  ? `S/. ${totalPEN.toFixed(2)}`
                  : "Cargando..."}
              </span>
            </div>
            {totalProducts > 0 && (
              <div className="flex gap-4">
                <button
                  className="w-full py-2 px-4 bg-red-500 hover:bg-red-800 text-white rounded-md"
                  onClick={removeAll}
                >
                  Limpiar Todo
                </button>
                <button
                  onClick={() => {
                    setShowQuoteModal(true);
                  }}
                  className="w-full py-2 px-4 bg-azul-light hover:bg-azul-contrast text-white rounded-md"
                >
                  Cotizar Compra
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <FromModal
        isOpen={showQuoteModal}
        onClose={() => setShowQuoteModal(false)}
        onSubmitWhatsApp={handleQuoteSubmitWhatsApp}
        onSubmitEmail={handleQuoteSubmitEmail}
        total={totalPEN ?? 0}
      />
    </>
  );
}
