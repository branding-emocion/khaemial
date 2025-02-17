import { z } from "zod";

export const fromSchema = z.object({
  fullName: z
    .string()
    .nonempty("Ingrese su nombre o Razón Social")
    .min(3, "Ingrese un nombre válido"),
  documentNumber: z
    .string()
    .nonempty("Ingrese su DNI o RUC")
    .regex(/^\d+$/, "Solo se permiten números"),
  email: z
    .string()
    .nonempty("Ingrese su Correo Electronico")
    .email("Email inválido"),
  phone: z
    .string()
    .nonempty("Ingrese su número de teléfono")
    .min(9, "El teléfono debe tener al menos 9 dígitos"),
  details: z.string().optional(),
});

export type fromValues = z.infer<typeof fromSchema>;
