import { z } from "zod";

export const fromSchema = z.object({
  fullName: z.string().min(3, "Ingrese un nombre válido"),
  documentNumber: z
    .string()
    .regex(/^\d+$/, "Solo se permiten números")
    .nonempty("Ingrese su DNI o RUC"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(9, "El teléfono debe tener al menos 9 dígitos"),
  details: z.string().optional(),
});

export type fromValues = z.infer<typeof fromSchema>;
