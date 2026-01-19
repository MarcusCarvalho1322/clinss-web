import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

export function Pricing() {
    return (
        <section id="planos" className="bg-navy py-24 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 bg-green-tech/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-96 h-96 bg-yellow-tech/10 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl md:text-5xl">
                        Investimento na Sua Tranquilidade
                    </h2>
                    <p className="text-white/70 text-lg">
                        Escolha o plano ideal para o seu momento e garanta a melhor defesa técnica.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-3 max-w-6xl mx-auto items-start">

                    {/* Plan 1 */}
                    <Card className="bg-white/5 border-white/10 text-white-ice hover:bg-white/10 transition-colors">
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold text-white">Suporte Anual</CardTitle>
                            <CardDescription className="text-white/60">Para quem precisa de cuidado contínuo</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold text-white">R$ 200</span>
                                <span className="text-white/60">/mês</span>
                            </div>
                            <ul className="space-y-3 pt-4">
                                <li className="flex items-start gap-2 text-sm text-white/80">
                                    <Check className="h-4 w-4 text-green-tech mt-1" />
                                    3 Relatórios periciais/ano
                                </li>
                                <li className="flex items-start gap-2 text-sm text-white/80">
                                    <Check className="h-4 w-4 text-green-tech mt-1" />
                                    Gestão contínua de documentos
                                </li>
                                <li className="flex items-start gap-2 text-sm text-white/80">
                                    <Check className="h-4 w-4 text-green-tech mt-1" />
                                    Acesso total à Plataforma
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" className="w-full border-green-tech text-green-tech hover:bg-green-tech hover:text-white bg-transparent">
                                Quero Acompanhamento
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Plan 2 - Featured */}
                    <Card className="bg-white text-navy border-yellow-tech shadow-lg transform md:-translate-y-4 relative overflow-hidden">
                        <div className="absolute top-0 right-0 bg-yellow-tech text-navy text-xs font-bold px-3 py-1 rounded-bl-lg">
                            MAIS PROCURADO
                        </div>
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold text-navy">Recurso Forte</CardTitle>
                            <CardDescription className="text-navy/70">Recuperação de benefícios negados</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-baseline gap-1">
                                <span className="text-5xl font-bold text-navy">R$ 900</span>
                                <span className="text-navy/60 font-medium">(Único)</span>
                            </div>
                            <ul className="space-y-3 pt-4">
                                <li className="flex items-start gap-2 text-sm font-medium">
                                    <Check className="h-4 w-4 text-green-tech mt-1" />
                                    Análise profunda da negativa
                                </li>
                                <li className="flex items-start gap-2 text-sm font-medium">
                                    <Check className="h-4 w-4 text-green-tech mt-1" />
                                    Relatório de Contestação Técnica
                                </li>
                                <li className="flex items-start gap-2 text-sm font-medium">
                                    <Check className="h-4 w-4 text-green-tech mt-1" />
                                    Foco total na reversão
                                </li>
                                <li className="flex items-start gap-2 text-sm font-medium">
                                    <Check className="h-4 w-4 text-green-tech mt-1" />
                                    Embasamento jurídico-médico
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button variant="tech-primary" className="w-full text-lg h-12">
                                Contratar Agora
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Plan 3 */}
                    <Card className="bg-white/5 border-white/10 text-white-ice hover:bg-white/10 transition-colors">
                        <CardHeader>
                            <CardTitle className="text-2xl font-bold text-white">Jornada Completa</CardTitle>
                            <CardDescription className="text-white/60">Pacote Premium com suporte total</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold text-white">R$ 3.000</span>
                                <span className="text-white/60">(Único)</span>
                            </div>
                            <ul className="space-y-3 pt-4">
                                <li className="flex items-start gap-2 text-sm text-white/80">
                                    <Check className="h-4 w-4 text-green-tech mt-1" />
                                    Consulta Médica Online
                                </li>
                                <li className="flex items-start gap-2 text-sm text-white/80">
                                    <Check className="h-4 w-4 text-green-tech mt-1" />
                                    Análise de TODOS documentos
                                </li>
                                <li className="flex items-start gap-2 text-sm text-white/80">
                                    <Check className="h-4 w-4 text-green-tech mt-1" />
                                    Relatório Premium Personalizado
                                </li>
                                <li className="flex items-start gap-2 text-sm text-white/80">
                                    <Check className="h-4 w-4 text-green-tech mt-1" />
                                    Suporte até o dia da perícia
                                </li>
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button variant="outline" className="w-full border-green-tech text-green-tech hover:bg-green-tech hover:text-white bg-transparent">
                                Quero Segurança Total
                            </Button>
                        </CardFooter>
                    </Card>

                </div>
            </div>
        </section>
    );
}
