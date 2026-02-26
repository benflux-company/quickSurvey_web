"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authSchema, AuthInput } from "@/lib/validations/auth";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { AuthCard } from "@/components/auth/auth-card"; 
import { InputAuth } from "@/components/ui/input-auth";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Loader2, ArrowRight, HelpCircle } from "lucide-react";
import Link from "next/link";

export default function ConnexionPage() {
  const router = useRouter();
  const form = useForm<AuthInput>({
    resolver: zodResolver(authSchema),
    defaultValues: { email: "", motDePasse: "" },
  });

  async function onSubmit(data: AuthInput) {
    const res = await signIn("credentials", {
      email: data.email,
      motDePasse: data.motDePasse,
      redirect: false,
    });

    if (res?.error) {
      toast.error("Accès refusé", { 
        description: "Email ou mot de passe incorrect.",
        className: "rounded-xl border-red-100 shadow-lg" 
      });
    } else {
      toast.success("Ravi de vous revoir !", { 
        description: "Connexion sécurisée établie.",
        className: "rounded-xl border-green-100 shadow-lg"
      });
      router.push("/dashboard");
    }
  }

  return (
    <AuthCard 
      titre="Connexion" 
      soustitre="Gérez vos sondages avec une interface intelligente."
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <FormLabel className="text-slate-600 font-medium ml-1">Email professionnel</FormLabel>
                <FormControl>
                  <InputAuth placeholder="nom@entreprise.com" {...field} />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="motDePasse"
            render={({ field }) => (
              <FormItem className="space-y-1.5">
                <div className="flex items-center justify-between px-1">
                  <FormLabel className="text-slate-600 font-medium">Mot de passe</FormLabel>
                  <Link 
                    href="/mot-de-passe-oublie" 
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                  >
                    Oublié ?
                  </Link>
                </div>
                <FormControl>
                  <InputAuth isPassword {...field} />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />

          <Button 
            type="submit" 
            disabled={form.formState.isSubmitting} 
            className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold shadow-xl shadow-slate-200 transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            {form.formState.isSubmitting ? (
              <Loader2 className="animate-spin mr-2" size={20} />
            ) : (
              <span className="flex items-center gap-2">
                Accéder au Dashboard <ArrowRight size={18} />
              </span>
            )}
          </Button>
        </form>
      </Form>

      {/* --- Footer de la carte : Séparateur & Inscription --- */}
      <div className="mt-8 space-y-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-3 text-slate-400 font-medium">Nouveau ici ?</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Button variant="outline" className="h-11 rounded-xl border-slate-200 hover:bg-slate-50 transition-colors" asChild>
            <Link href="/inscription">Créer un compte professionnel</Link>
          </Button>
          
          <p className="text-center lg:text-start text-[13px] text-slate-400">
            En continuant, vous acceptez nos <Link href="#" className="underline hover:text-slate-600">Conditions</Link>
          </p>
        </div>
      </div>

      {/* --- Aide contextuelle --- */}
      <div className="absolute bottom-6 right-6 hidden lg:block">
        <button className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 transition-colors text-sm font-medium">
          <HelpCircle size={18} /> Besoin aide ?
        </button>
      </div>
    </AuthCard>
  );
}