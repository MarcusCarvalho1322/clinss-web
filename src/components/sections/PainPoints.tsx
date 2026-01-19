import { AlertCircle } from "lucide-react";

export function PainPoints() {
    return (
        <section className="bg-white-ice py-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-12 lg:grid-cols-2 items-center">

                    <div className="space-y-6">
                        <div className="inline-flex items-center justify-center p-3 rounded-xl bg-navy/5 text-navy w-fit">
                            <AlertCircle className="h-8 w-8" />
                        </div>
                        <h2 className="text-3xl font-bold tracking-tighter text-navy sm:text-4xl md:text-5xl">
                            Você Sente que Seu Direito Está Distante?
                        </h2>
                        <p className="text-lg text-navy/70 leading-relaxed">
                            Sabemos o quanto é angustiante esperar por uma resposta que define seu sustento.
                            Milhões de brasileiros trabalhadores têm seus benefícios negados todos os dias.
                        </p>
                        <div className="border-l-4 border-yellow-tech pl-6 py-2 bg-yellow-tech/5 rounded-r-lg">
                            <p className="font-medium text-navy">
                                Mas atenção: na maioria das vezes, a negativa <strong>não é culpa do perito do INSS</strong>,
                                nem significa que você não tem o direito.
                            </p>
                        </div>
                        <p className="text-navy/70">
                            O problema real é a <strong>falta de documentos médicos claros</strong>,
                            organizados e escritos na linguagem técnica que a perícia exige.
                        </p>
                    </div>

                    <div className="relative">
                        {/* Abstract visual representation of confusion/documents */}
                        <div className="relative z-10 bg-white p-8 rounded-2xl shadow-card border border-navy/5">
                            <div className="space-y-4">
                                <div className="h-4 bg-gray-100 rounded w-3/4"></div>
                                <div className="h-4 bg-gray-100 rounded w-full"></div>
                                <div className="h-4 bg-gray-100 rounded w-5/6"></div>
                                <div className="h-20 bg-red-50 rounded w-full border border-red-100 flex items-center justify-center text-red-800 font-medium">
                                    Benefício Indeferido: Falta de Elementos Técnicos
                                </div>
                            </div>

                            {/* Decorative elements */}
                            <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-tech/20 rounded-full blur-2xl"></div>
                            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-navy/10 rounded-full blur-2xl"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
