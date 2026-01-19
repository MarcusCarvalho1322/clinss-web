import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function Hero() {
    return (
        <section id="inicio" className="relative w-full overflow-hidden bg-navy pt-24 pb-32 md:pt-32 md:pb-48">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-hero-gradient opacity-95" />
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

            <div className="container relative mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">

                    {/* Badge */}
                    <div className="inline-flex items-center rounded-full border border-green-tech/30 bg-green-tech/10 px-3 py-1 text-sm font-medium text-green-tech backdrop-blur-sm">
                        <CheckCircle2 className="mr-2 h-4 w-4" />
                        Especialistas em Perícias Médicas do INSS
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                        Conquiste Seu Benefício com a{' '}
                        <span className="text-yellow-tech relative inline-block">
                            Precisão
                            {/* Underline decorative */}
                            <svg className="absolute w-full h-3 -bottom-1 left-0 text-yellow-tech opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                            </svg>
                        </span>{' '}
                        de um Relatório Especializado
                    </h1>

                    {/* Subheadline */}
                    <p className="max-w-[700px] text-lg text-white/80 md:text-xl leading-relaxed">
                        A ponte entre sua condição de saúde e a decisão justa do perito.
                        Combinamos <strong>expertise médica</strong> com <strong>tecnologia</strong> para embasar seu direito de forma irrefutável.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <Button variant="tech-primary" size="lg" className="text-lg px-8 py-6 h-auto">
                            Quero Meu Relatório Especializado
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </div>

                    {/* Trust Indicators */}
                    <p className="text-sm text-white/50 pt-4">
                        Análise técnica seguindo rigorosamente as normas do INSS
                    </p>
                </div>
            </div>
        </section>
    );
}
