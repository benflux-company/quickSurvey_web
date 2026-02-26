import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export function AuthCard({ children, titre, soustitre }: { children: React.ReactNode; titre: string; soustitre: string }) {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-md backdrop-blur-xl shadow-2xl">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl font-bold tracking-tight text-white text-center">
            {titre}
          </CardTitle>
          <CardDescription className="text-slate-400 text-center">
            {soustitre}
          </CardDescription>
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </div>
  );
}