import { ClipboardList, UploadCloud, FileText, Smile } from "lucide-react";

export function Process() {
    const steps = [
        {
            icon: ClipboardList,
            title: "1. Análise Humanizada",
            description: "Você nos conta sua história e entendemos seu caso com atenção e empatia."
        },
        {
            icon: UploadCloud,
            title: "2. Plataforma Segura",
            description: "Você envia seus exames pelo nosso sistema simplificado (ajudamos você!)."
        },
        {
            icon: FileText,
            title: "3. Elaboração Técnica",
            description: "Nossa equipe de médicos especialistas redige o Relatório ClinSS com rigor."
        },
        {
            icon: Smile,
            title: "4. Entrega e Suporte",
            description: "Você recebe o documento pronto e blindado para levar à sua perícia."
        }
    ];

    return (
        <section id="como-funciona" className="bg-white-ice py-20 border-b border-navy/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter text-navy sm:text-4xl md:text-5xl">
                        O Caminho Mais Claro para Seu Benefício
                    </h2>
                </div>

                <div className="grid gap-8 md:grid-cols-4 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-navy/10 via-navy/20 to-navy/10 transform -translate-y-1/2 z-0"></div>

                    {steps.map((step, index) => (
                        <div key={index} className="relative z-10 flex flex-col items-center text-center space-y-4">
                            <div className="h-24 w-24 bg-white rounded-full border-4 border-white shadow-tech flex items-center justify-center text-navy mb-4">
                                <step.icon className="h-10 w-10 text-green-tech" />
                            </div>
                            <h3 className="text-xl font-bold text-navy">{step.title}</h3>
                            <p className="text-navy/70 text-sm leading-relaxed px-4">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
