import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Footer() {
    return (
        <footer className="bg-navy text-white pt-16 pb-8 border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid gap-12 md:grid-cols-4 mb-12">

                    <div className="col-span-1 md:col-span-2 space-y-4">
                        <div className="flex items-baseline font-bold text-2xl tracking-tighter">
                            <img src="/logo.png" alt="ClinSS Logo" className="h-10 w-auto brightness-0 invert opacity-90" />
                        </div>
                        <p className="text-white/60 max-w-sm leading-relaxed">
                            Tecnologia e Medicina ética unidas para garantir o respeito ao seu histórico de saúde na hora da perícia.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-bold text-white">Navegação</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="#inicio" className="hover:text-green-tech transition-colors">Início</Link></li>
                            <li><Link href="#como-funciona" className="hover:text-green-tech transition-colors">Como Funciona</Link></li>
                            <li><Link href="#planos" className="hover:text-green-tech transition-colors">Planos e Preços</Link></li>
                            <li><Link href="#" className="hover:text-green-tech transition-colors">Área do Cliente</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-bold text-white">Legal</h4>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li><Link href="#" className="hover:text-white transition-colors">Política de Privacidade</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Termos de Uso</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Código de Ética Médica</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-white/40 text-center md:text-left">
                        © 2026 ClinSS. Todos os direitos reservados. Responsável Técnico: Dr. [Nome] CRM/UF [00000].
                    </p>
                    <p className="text-xs text-white/20">
                        Desenvolvido com Tecnologia Antigravity.
                    </p>
                </div>
            </div>
        </footer>
    );
}
