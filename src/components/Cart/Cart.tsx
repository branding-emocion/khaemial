"use client";

import { FaShoppingCart } from "react-icons/fa";
import { FaTrashCan, FaPlus, FaMinus } from "react-icons/fa6";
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
import { motion, AnimatePresence } from "framer-motion";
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

  const messageWhatsApp = `¡Hola! %0A%0A  Aquí está mi pedido  :%0A%0A${items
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

  const messageEmail = `¡Hola!\n\nAquí está mi pedido:\n\n${items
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
      // console.log("No estás autenticado, inicia sesión para enviar correos");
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
        /* Estilos base */
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f5f5f5;
            color: #333;
            line-height: 1.6;
        }
        
        /* Contenedor principal */
        .container {
            max-width: 650px;
            margin: 0 auto;
            background-color: #FFFFFF;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }
        
        /* Cabecera */
        .header {
            background: linear-gradient(135deg, #0E2744 0%, #0A3A6A 100%);
            color: white;
            padding: 15px 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .logo {
            padding: 10px 15px;
            background-color: #FFFFFF;
            border-radius: 6px;
            display: flex;
            justify-content: center;
            align-items: center;
            font-weight: bold;
            color: #0E2744;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
        }
        
        .logo img {
            max-height: 40px;
            width: auto;
        }
        
        /* Sección de título */
        .title-section {
            text-align: center;
            border-bottom: 3px solid #1188E9;
            padding: 15px 0;
            margin: 0 20px;
        }
        
        .title {
            color: #0E2744;
            font-size: 22px;
            font-weight: bold;
            margin: 0;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        
        /* Contenido */
        .content {
            padding: 25px;
        }
        
        .section {
            margin-bottom: 25px;
            border-radius: 6px;
            overflow: hidden;
            box-shadow: 0 1px 5px rgba(0, 0, 0, 0.05);
        }
        
        .section-title {
            background: linear-gradient(90deg, #1188E9 0%, #0E75C5 100%);
            color: white;
            padding: 10px 15px;
            font-weight: bold;
            border-radius: 6px 6px 0 0;
            letter-spacing: 0.5px;
        }
        
        .section-content {
            padding: 15px;
            background-color: #f9f9f9;
            border: 1px solid #eee;
            border-top: none;
            border-radius: 0 0 6px 6px;
        }
        
        /* Tablas */
        .customer-data, .products-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
            border-radius: 4px;
            overflow: hidden;
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        
        .customer-data th, 
        .customer-data td, 
        .products-table th, 
        .products-table td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
        }
        
        .customer-data th, 
        .products-table th {
            background: linear-gradient(90deg, #06426F 0%, #0A3A6A 100%);
            color: white;
            font-weight: 600;
        }
        
        .products-table tr:nth-child(even) {
            background-color: #f2f2f2;
        }
        
        .products-table td {
            vertical-align: middle;
        }
        
        /* Fila de totales */
        .total-row {
            font-weight: bold;
            background: linear-gradient(90deg, #e9f5ff 0%, #d5ebff 100%) !important;
        }
        
        /* Pie de página */
        .footer {
            background: linear-gradient(135deg, #0E2744 0%, #0A3A6A 100%);
            color: white;
            text-align: center;
            padding: 20px;
            font-size: 13px;
            border-top: 3px solid #1188E9;
        }
        
        .contact {
            color: #4DB8FF;
            font-weight: bold;
        }
        
        /* Información adicional */
        .info-box {
            background-color: #e9f5ff;
            border-left: 4px solid #1188E9;
            padding: 12px 15px;
            margin: 15px 0;
            border-radius: 0 4px 4px 0;
        }
        
        /* Responsive para dispositivos móviles */
        @media only screen and (max-width: 600px) {
            .container {
                width: 100%;
                border-radius: 0;
            }
            
            .header {
                flex-direction: column;
                text-align: center;
                padding: 15px 10px;
            }
            
            .logo {
                margin-bottom: 10px;
            }
            
            .content {
                padding: 15px;
            }
            
            .products-table, .customer-data {
                display: block;
                overflow-x: auto;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">
                <!-- Aquí va la imagen del logo -->
                <img src="https://khemia-industrial-landing.vercel.app/_next/image?url=%2Fkhemia_logotipo_dark.png&w=384&q=75" alt="KHEMIA INDUSTRIAL">
            </div>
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
                                <td colspan="2" style="text-align: right; padding: 12px;">Total en USD:</td>
                                <td colspan="2" style="text-align: right; padding: 12px;">$${totalUSD.toFixed(
                                  2
                                )}</td>
                            </tr>
                            <tr class="total-row">
                                <td colspan="2" style="text-align: right; padding: 12px;">Total en Soles:</td>
                                <td colspan="2" style="text-align: right; padding: 12px;">S/. ${totalPEN?.toFixed(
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
                            <th width="30%">Nombre Completo</th>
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
                    <div class="info-box">
                        <p>Los datos proporcionados en esta solicitud son responsabilidad del cliente. Esta cotización será procesada por nuestro equipo comercial a la brevedad posible.</p>
                    </div>
                    <p>KHEMIA INDUSTRIAL S.A.C. agradece su interés en nuestros productos y servicios.</p>
                </div>
            </div>
        </div>
        
        <div class="footer">
            <p><strong>KHEMIA INDUSTRIAL S.A.C.</strong></p>
            <p>Dirección: AV.05 DE ABRIL MZA. Q LOTE 3 URB SANTA SOFIA LA LIBERTAD - TRUJILLO</p>
            <p>Central de Ventas: <strong>977 158 411</strong></p>
            <p>E-mail: <span class="contact">gerencia.logistica@khemiaindustrial.com</span></p>
            <p>TRUJILLO - PERÚ</p>
        </div>
    </div>
</body>
</html>`;

    // También creamos una versión de texto plano para clientes de correo que no soporten HTML
    let plainTextContent = `COTIZACION DE COMPRA - KHEMIA INDUSTRIAL\n\n`;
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
      "Cotizacion de Compra - Khemia Industrial",
      htmlContent,
      plainTextContent
    );

    // Mostrar mensaje de éxito
    setData({
      tipo: "success",
      message: "Cotización enviada por correo, revisa tu bandeja de entrada.",
    });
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
      // console.log("correo enviado (cliente)", data);
      setData(data);
      return data;
    } catch (error) {
      console.error("Error enviando correo en el componente sendEmail:", error);
      setData({
        tipo: "error",
        message: "Error al enviar el correo, inténtalo más tarde.",
      });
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
      <motion.button
        onClick={() => setIsOpen(true)}
        className={`relative p-2 rounded-full transition-all duration-300 ${
          inverted
            ? "hover:bg-white/20 text-white"
            : "hover:bg-azul/10 text-azul"
        }`}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <FaShoppingCart className="h-5 w-5" />

        <AnimatePresence>
          {items.length > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className={`absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-xs font-semibold text-white ${
                inverted ? "bg-azul-light" : "bg-azul"
              }`}
            >
              {totalProducts.toFixed(0)}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Overlay con animación */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar con animación */}
      <motion.div
        className="fixed top-0 right-0 h-full xl:w-[30%] lg:w-[35%] md:w-[45%] sm:w-[50%] w-[90%] bg-white shadow-xl z-50 flex flex-col"
        initial={{ x: "100%" }}
        animate={{ x: isOpen ? 0 : "100%" }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 300,
          duration: 0.3,
        }}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-azul to-azul-dark text-white">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold flex items-center">
                <FaShoppingCart className="mr-2" />
                Mi Carrito
              </h2>
              <motion.button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-white/20 rounded-full transition-colors"
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
              >
                <IoIosCloseCircleOutline className="h-7 w-7 text-white" />
              </motion.button>
            </div>
          </div>

          {/* Lista de productos */}
          <CartList setIsOpenCart={setIsOpen} />

          {/* Footer */}
          <div className="border-t border-gray-200 p-5 space-y-4 bg-gray-50">
            <div className="flex items-center justify-between text-lg font-medium text-gray-800">
              <span>Total USD:</span>
              <span className="font-bold text-azul-dark">
                ${totalUSD.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center justify-between text-lg font-medium text-gray-800">
              <span>Total Soles:</span>
              <span className="font-bold text-azul-dark">
                {totalPEN !== null
                  ? `S/. ${totalPEN.toFixed(2)}`
                  : "Calculando..."}
              </span>
            </div>

            {totalProducts > 0 && (
              <div className="flex gap-3 pt-2">
                <motion.button
                  className="flex-1 py-2.5 px-4 bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center justify-center gap-2 font-medium text-sm"
                  onClick={removeAll}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FaTrashCan size={14} />
                  Vaciar Carrito
                </motion.button>

                <motion.button
                  onClick={() => setShowQuoteModal(true)}
                  className="flex-1 py-2.5 px-4 bg-azul hover:bg-azul-dark text-white rounded-lg flex items-center justify-center gap-2 font-medium text-sm shadow-sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>Solicitar Cotización</span>
                </motion.button>
              </div>
            )}
          </div>
        </div>
      </motion.div>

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
