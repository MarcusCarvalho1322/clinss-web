import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, ArrowLeft } from "lucide-react";

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-navy flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full bg-[url('/grid.svg')] opacity-10 pointer-events-none"></div>
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-tech/10 rounded-full blur-3xl pointer-events-none"></div>

            <Card className="w-full max-w-md bg-white shadow-2xl border-navy/10 relative z-10">
                <CardHeader className="space-y-1 text-center items-center">
                    <div className="mb-4">
                        <img src="/logo.png" alt="ClinSS Logo" className="h-12 w-auto mx-auto" />
                    </div>
                    <CardTitle className="text-2xl font-bold text-navy">Área do Cliente</CardTitle>
                    <CardDescription>
                        Acesse seus laudos e acompanhe seu processo com segurança.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <label htmlFor="cpf" className="text-sm font-medium text-navy/70">CPF</label>
                        <Input id="cpf" placeholder="000.000.000-00" />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium text-navy/70">Senha</label>
                        <Input id="password" type="password" placeholder="••••••••" />
                    </div>
                    <div className="flex items-center justify-between">
                        <Link href="#" className="text-xs text-navy/60 hover:text-green-tech hover:underline">
                            Esqueci minha senha
                        </Link>
                    </div>
                </CardContent>
                <CardFooter className="flex flex-col gap-4">
                    <Button variant="tech-primary" className="w-full">
                        Entrar no Sistema Seguro
                    </Button>
                    <Link href="/" className="inline-flex items-center text-sm text-navy/50 hover:text-navy transition-colors">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Voltar para o site
                    </Link>
                </CardFooter>
            </Card>

            <p className="absolute bottom-4 text-xs text-white/30 text-center w-full">
                Ambiente Criptografado de Alta Segurança. © 2026 ClinSS.
            </p>
        </div>
    );
}
