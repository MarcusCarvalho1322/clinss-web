import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Activity, Clock, FileCheck, ArrowRight, FileText } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-navy">Bom dia, Maria J.</h1>
                    <p className="text-navy/60">Aqui está o resumo do seu processo hoje.</p>
                </div>
                <Button variant="tech-primary" className="shadow-tech">
                    Nova Solicitação
                </Button>
            </div>

            {/* Status Cards */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card className="border-l-4 border-l-yellow-tech">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-navy">Status Atual</CardTitle>
                        <Activity className="h-4 w-4 text-yellow-tech" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-navy">Em Análise</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Atualizado há 2 horas
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-navy">Documentos</CardTitle>
                        <FileCheck className="h-4 w-4 text-green-tech" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-navy">4 Enviados</div>
                        <p className="text-xs text-muted-foreground mt-1 text-green-600">
                            Todos validados
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-navy">Previsão</CardTitle>
                        <Clock className="h-4 w-4 text-navy/50" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-navy">2 Dias Úteis</div>
                        <p className="text-xs text-muted-foreground mt-1">
                            Para entrega do relatório
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Progress Section */}
            <Card className="border border-navy/5 shadow-sm">
                <CardHeader>
                    <CardTitle className="text-lg text-navy">Progresso da Solicitação #4092</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8 relative">
                    {/* Simple Timeline */}
                    <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-navy/10"></div>

                    <div className="relative flex items-start gap-4">
                        <div className="h-3 w-3 mt-1.5 rounded-full bg-green-tech ring-4 ring-white z-10"></div>
                        <div>
                            <h4 className="font-semibold text-navy">Pagamento Confirmado</h4>
                            <p className="text-sm text-navy/50">18 Jan, 10:30</p>
                        </div>
                    </div>

                    <div className="relative flex items-start gap-4">
                        <div className="h-3 w-3 mt-1.5 rounded-full bg-green-tech ring-4 ring-white z-10"></div>
                        <div>
                            <h4 className="font-semibold text-navy">Documentos Recebidos</h4>
                            <p className="text-sm text-navy/50">18 Jan, 14:00</p>
                        </div>
                    </div>

                    <div className="relative flex items-start gap-4">
                        <div className="h-4 w-4 mt-1 rounded-full bg-yellow-tech ring-4 ring-white shadow-lg z-10 animate-pulse"></div>
                        <div>
                            <h4 className="font-semibold text-navy">Análise Médica em Andamento</h4>
                            <p className="text-sm text-yellow-600 font-medium">Equipe está avaliando seus exames neste momento.</p>
                        </div>
                    </div>

                    <div className="relative flex items-start gap-4 opacity-50">
                        <div className="h-3 w-3 mt-1.5 rounded-full bg-gray-300 ring-4 ring-white z-10"></div>
                        <div>
                            <h4 className="font-semibold text-navy">Relatório Disponível</h4>
                            <p className="text-sm text-navy/50">Aguardando</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Documents Teaser */}
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-navy">Arquivos Recentes</h3>
                <Button variant="ghost" className="text-navy hover:text-green-tech">
                    Ver todos <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
                {['Ressonância_Lombar.pdf', 'Atestado_Médico_01.jpg'].map((file, i) => (
                    <div key={i} className="flex items-center p-4 bg-white rounded-lg border border-navy/5 hover:border-navy/20 transition-colors cursor-pointer">
                        <div className="h-10 w-10 bg-navy/5 rounded flex items-center justify-center mr-4 text-navy">
                            <FileText className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="font-medium text-navy text-sm">{file}</p>
                            <p className="text-xs text-navy/50">Enviado em 18 Jan</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
