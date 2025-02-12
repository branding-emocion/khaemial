import { z } from "zod";

export const quoteFormSchema = z.object({
  fullName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  documentNumber: z.string().regex(/^\d+$/, "Solo se permiten números"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(9, "El teléfono debe tener al menos 9 dígitos"),
  volume: z.string().min(1, "El volumen es requerido"),
  details: z.string().optional(),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;
