import NextAuth, { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { authService } from "@/services/auth.service";


export const authOptions: NextAuthOptions = {
  pages: {
    signIn: "/connexion",
    error: "/connexion", 
  },
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, 
  },
  providers: [
    CredentialsProvider({
      name: "Identifiants",
      credentials: {
        email: { label: "Email", type: "email" },
        motDePasse: { label: "Mot de passe", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.motDePasse) {
          return null;
        }

        try {
          // Appel au service métier typé
          const user = await authService.connexion({
            email: credentials.email,
            motDePasse: credentials.motDePasse,
          });

          return user; // Retourne l'objet User conforme à l'interface déclarée
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    // Transfert des données du User vers le Token JWT
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.accessToken = user.accessToken;
        token.nom = user.nom;
      }
      return token;
    },
    // Transfert des données du Token vers la Session (accessible côté client)
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id;
        session.accessToken = token.accessToken;
        // On peut aussi ajouter le nom à la session si besoin
      }
      return session;
    },
  },
  // Sécurité renforcée
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };