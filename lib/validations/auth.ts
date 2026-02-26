import * as z from "zod";

export const authSchema = z.object({
  nom: z.string().min(2, "Le nom doit contenir au moins 2 caractères").optional(),
  email: z.string().email("Format d'email invalide"),
  motDePasse: z.string().min(8, "Le mot de passe nécessite 8 caractères minimum"),
});

export type AuthInput = z.infer<typeof authSchema>;


export const registerSchema = z.object({
  nom: z.string().min(2, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  motDePasse: z.string().min(8, "8 caractères minimum"),
  confirmMdp: z.string()
}).refine((data) => data.motDePasse === data.confirmMdp, {
  message: "Les mots de passe ne correspondent pas",
  path: ["confirmMdp"],
});

export type RegisterInput = z.infer<typeof registerSchema>;