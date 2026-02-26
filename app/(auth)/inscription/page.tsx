"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterInput } from "@/lib/validations/auth";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { AuthCard } from "@/components/auth/auth-card"; 
import { InputAuth } from "@/components/ui/input-auth";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Loader2, Sparkles, UserPlus } from "lucide-react";
import Link from "next/link";

export default function InscriptionPage() {
  const router = useRouter();
  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: { nom: "", email: "", motDePasse: "", confirmMdp: "" },
  });

  async function onSubmit(data: RegisterInput) {
    try {
      // Simulation d'appel API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success("Compte créé avec succès", {
        description: "Bienvenue dans l'aventure !",
        icon: <Sparkles className="text-indigo-500" />
      });
      
      router.push("/connexion");
    } catch (error) {
      toast.error("Une erreur est survenue lors de l'inscription.");
    }
  }

  return (
    <AuthCard 
      titre="Rejoignez-nous" 
      soustitre="Créez votre espace de sondages en moins de 2 minutes."
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          
          {/* Section : Informations Personnelles */}
          <FormField
            control={form.control}
            name="nom"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-slate-600 font-medium text-sm">Nom complet</FormLabel>
                <FormControl>
                  <InputAuth placeholder="E.g. Muhire Buunda" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-slate-600 font-medium text-sm">Email </FormLabel>
                <FormControl>
                  <InputAuth type="email" placeholder="muhire@entreprise.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Section : Sécurité */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="motDePasse"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel className="text-slate-600 font-medium text-sm">Mot de passe</FormLabel>
                  <FormControl>
                    <InputAuth isPassword {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="confirmMdp"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel className="text-slate-600 font-medium text-sm">Confirmation</FormLabel>
                  <FormControl>
                    <InputAuth isPassword {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="pt-2">
            <Button 
              type="submit" 
              disabled={form.formState.isSubmitting} 
              className="w-full h-12 bg-indigo-700 hover:bg-indigo-800 text-white rounded-xl font-semibold shadow-lg shadow-indigo-100 transition-all"
            >
              {form.formState.isSubmitting ? (
                <Loader2 className="animate-spin" />
              ) : (
                <span className="flex items-center gap-2">
                  <UserPlus size={18} /> Créer mon compte
                </span>
              )}
            </Button>
          </div>
        </form>
      </Form>

      <div className="mt-8 text-center">
        <p className="text-sm text-slate-500">
          Vous avez déjà un compte ?{" "}
          <Link href="/connexion" className="text-indigo-600 font-bold hover:underline">
            Connectez-vous ici
          </Link>
        </p>
      </div>

      {/* Trust Badge - Élément intuitif pour rassurer l'utilisateur */}
      <div className="mt-8 flex items-center justify-center gap-6 opacity-40 grayscale">
        <div className="text-[10px] font-bold tracking-widest uppercase">Sécurisé par AES-256</div>
        <div className="text-[10px] font-bold tracking-widest uppercase">Conforme RGPD</div>
      </div>
    </AuthCard>
  );
}