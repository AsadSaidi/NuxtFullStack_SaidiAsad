import { z } from "zod";

export const movieSchema = z.object({
  nombre: z.string().min(1, "El nom és obligatori"),
  year: z
    .coerce.number()
    .int()
    .min(1888, "Any massa antic")
    .max(new Date().getFullYear() + 1, "Any massa llunyà"),
  genero: z.string().min(1, "El gènere és obligatori"),
  director: z.string().min(1, "El director és obligatori"),
  presupuesto: z
    .coerce.number()
    .int()
    .nonnegative("El pressupost ha de ser positiu"),
  productora: z.string().min(1, "La productora és obligatòria"),
  portada: z.union([z.string().url("Ha de ser una URL vàlida"), z.literal("")]).optional(),
});

export type MovieInput = z.infer<typeof movieSchema>;

export type Movie = MovieInput & {
  id: number;
  userId: number;
};
