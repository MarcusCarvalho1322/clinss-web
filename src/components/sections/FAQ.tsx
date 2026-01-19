"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
    {
        question: "Meu benefício é 100% garantido com o relatório?",
        answer: "Ninguém pode garantir o benefício além do INSS. Nós garantimos o melhor documento médico possível, técnico e ético, para que seu direito seja reconhecido com clareza. Isso aumenta significativamente suas chances."
    },
    {
        question: "O relatório substitui a perícia do INSS?",
        answer: "Não. O relatório é um documento de suporte vital que você LEVA para a perícia. Ele serve para municiar o perito do INSS com informações técnicas precisas que ele precisa para decidir a seu favor."
    },
    {
        question: "A plataforma de membros é segura?",
        answer: "Sim! Utilizamos tecnologia de ponta com criptografia para garantir que seus dados médicos e pessoais estejam protegidos. É como um cofre digital de saúde."
    },
    {
        question: "Quanto tempo leva a elaboração do relatório?",
        answer: "Depende do plano escolhido e da complexidade. No geral, trabalhamos com prazos ágeis de 3 a 7 dias úteis após o recebimento de toda a documentação completa."
    }
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section className="bg-navy py-20 border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl">
                        Dúvidas Frequentes
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border border-white/10 rounded-lg overflow-hidden">
                            <button
                                className="flex items-center justify-between w-full p-4 text-left bg-white/5 hover:bg-white/10 transition-colors"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                            >
                                <span className="font-semibold text-white pr-4">{faq.question}</span>
                                {openIndex === index ? (
                                    <ChevronUp className="h-5 w-5 text-white/60 flex-shrink-0" />
                                ) : (
                                    <ChevronDown className="h-5 w-5 text-white/60 flex-shrink-0" />
                                )}
                            </button>
                            <div
                                className={cn(
                                    "overflow-hidden transition-all duration-300 ease-in-out bg-black/20",
                                    openIndex === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                                )}
                            >
                                <p className="p-4 text-white/70 text-sm leading-relaxed border-t border-white/5">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
