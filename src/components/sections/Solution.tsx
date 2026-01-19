import { Stethoscope, Scale, Smartphone, Check } from "lucide-react";

export function Solution() {
    return (
        <section className="bg-navy-light py-20 text-white-ice">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                        Nossa Expertise: Transformando Sua Condição em Evidências Claras
                    </h2>
                    <p className="text-white-ice/70 text-lg">
                        Não fazemos apenas laudos. Criamos o documento técnico-científico que munícia o perito, facilitando a comprovação do seu direito.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {/* Feature 1 */}
                    <div className="bg-navy p-8 rounded-2xl border border-white/5 space-y-4 hover:border-green-tech/50 transition-colors">
                        <div className="h-12 w-12 bg-green-tech/20 rounded-lg flex items-center justify-center text-green-tech">
                            <Stethoscope className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold">Medicina de Precisão</h3>
                        <p className="text-white/60 leading-relaxed">
                            Não fazemos apenas um laudo genérico. Criamos um dossiê técnico-científico detalhado e focado na sua patologia específica.
                        </p>
                    </div>

                    {/* Feature 2 */}
                    <div className="bg-navy p-8 rounded-2xl border border-white/5 space-y-4 hover:border-yellow-tech/50 transition-colors">
                        <div className="h-12 w-12 bg-yellow-tech/20 rounded-lg flex items-center justify-center text-yellow-tech">
                            <Scale className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold">Ética e Transparência</h3>
                        <p className="text-white/60 leading-relaxed">
                            Respeitamos o INSS. Nosso documento facilita o trabalho do perito, mostrando a verdade com a clareza que a lei exige.
                        </p>
                    </div>

                    {/* Feature 3 */}
                    <div className="bg-navy p-8 rounded-2xl border border-white/5 space-y-4 hover:border-green-tech/50 transition-colors">
                        <div className="h-12 w-12 bg-green-tech/20 rounded-lg flex items-center justify-center text-green-tech">
                            <Smartphone className="h-6 w-6" />
                        </div>
                        <h3 className="text-xl font-bold">Tecnologia ClinSS</h3>
                        <p className="text-white/60 leading-relaxed">
                            Sua vida médica organizada em nossa plataforma segura. Nunca mais perca um exame importante ou um prazo.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
