import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function Testimonials() {
    const testimonials = [
        {
            name: "Maria J.",
            age: "58 anos",
            role: "Aposentadoria por Invalidez",
            content: "Eu já tinha perdido as esperanças depois de duas negativas. O relatório da ClinSS explicou minha artrose de um jeito que o perito finalmente entendeu. Foi um alívio imenso.",
            stars: 5
        },
        {
            name: "Carlos A.",
            age: "45 anos",
            role: "Auxílio Doença",
            content: "A agilidade da plataforma me surpreendeu. Enviei os exames pelo celular e em 3 dias estava com o relatório na mão. Profissionalismo puro.",
            stars: 5
        },
        {
            name: "Fernanda S.",
            age: "52 anos",
            role: "Recurso Administrativo",
            content: "O laudo de contestação foi perfeito. Rebateu ponto por ponto o que o primeiro perito tinha dito errado. Consegui reverter a decisão.",
            stars: 5
        }
    ];

    return (
        <section className="bg-white-ice py-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tighter text-navy sm:text-4xl md:text-5xl">
                        Histórias de Quem Confiou
                    </h2>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {testimonials.map((t, i) => (
                        <Card key={i} className="bg-white border-navy/5 shadow-sm hover:shadow-md transition-shadow">
                            <CardContent className="pt-6 space-y-4">
                                <div className="flex gap-1">
                                    {[...Array(t.stars)].map((_, i) => (
                                        <Star key={i} className="h-5 w-5 fill-yellow-tech text-yellow-tech" />
                                    ))}
                                </div>
                                <p className="text-navy/70 italic leading-relaxed">
                                    "{t.content}"
                                </p>
                                <div className="pt-4 border-t border-navy/5">
                                    <p className="font-bold text-navy">{t.name}, <span className="text-sm font-normal text-navy/60">{t.age}</span></p>
                                    <p className="text-xs text-green-tech font-medium uppercase tracking-wide">{t.role}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
