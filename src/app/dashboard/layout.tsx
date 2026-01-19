import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
    Home,
    FileText,
    UploadCloud,
    User,
    LogOut,
    Bell
} from "lucide-react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-white-ice">
            {/* Sidebar */}
            <aside className="hidden w-64 bg-navy flex-col md:flex">
                <div className="flex h-20 items-center justify-center px-6 border-b border-white/10">
                    <img src="/logo.png" alt="ClinSS Logo" className="h-10 w-auto brightness-0 invert opacity-90" />
                </div>
                <div className="flex-1 py-6 px-4 space-y-2">
                    <nav className="space-y-1">
                        <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-white bg-white/10 rounded-md transition-colors">
                            <Home className="h-5 w-5 text-green-tech" />
                            <span className="font-medium">Início</span>
                        </Link>
                        <Link href="/dashboard/documents" className="flex items-center gap-3 px-3 py-2 text-white/70 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                            <FileText className="h-5 w-5" />
                            <span className="font-medium">Meus Relatórios</span>
                        </Link>
                        <Link href="/dashboard/upload" className="flex items-center gap-3 px-3 py-2 text-white/70 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                            <UploadCloud className="h-5 w-5" />
                            <span className="font-medium">Enviar Documentos</span>
                        </Link>
                        <Link href="/dashboard/profile" className="flex items-center gap-3 px-3 py-2 text-white/70 hover:text-white hover:bg-white/5 rounded-md transition-colors">
                            <User className="h-5 w-5" />
                            <span className="font-medium">Meu Perfil</span>
                        </Link>
                    </nav>
                </div>
                <div className="p-4 border-t border-white/10">
                    <Button variant="ghost" className="w-full justify-start text-white/70 hover:text-white hover:bg-white/5 gap-3">
                        <LogOut className="h-5 w-5" />
                        Sair
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white border-b border-navy/5 flex items-center justify-between px-6">
                    <div className="md:hidden">
                        {/* Mobile menu toggle would go here */}
                        <span className="font-bold text-navy">ClinSS</span>
                    </div>
                    <div className="ml-auto flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="relative text-navy/70">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full animate-pulse" />
                        </Button>
                        <div className="flex items-center gap-3 pl-4 border-l border-navy/10">
                            <div className="h-8 w-8 bg-navy rounded-full flex items-center justify-center text-white text-xs font-bold">
                                MJ
                            </div>
                            <div className="hidden md:block">
                                <p className="text-sm font-medium text-navy">Maria J.</p>
                                <p className="text-xs text-navy/50">CPF: ***.456.***-**</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-auto p-6 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
