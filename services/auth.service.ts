import { AuthInput } from "@/lib/validations/auth";

export interface AuthResponse {
  id: string;
  nom: string;
  email: string;
  accessToken: string;
}

export const authService = {
  async connexion(data: AuthInput): Promise<AuthResponse> {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (data.email === "muhirevictor2020@gmail.com" && data.motDePasse === "@Muhire2020") {
      return {
        id: "usr_789",
        nom: "Développeur Senior",
        email: data.email,
        accessToken: "sim_jwt_token_2026_premium",
      };
    }
    throw new Error("Identifiants invalides");
  }
};