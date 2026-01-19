"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Menu } from "lucide-react";
import { useState } from "react";

export function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-navy backdrop-blur-md">
            <div className="container mx-auto flex h-24 items-center justify-between px-4 md:px-6">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <img
                        src="/logo.png"
                        alt="ClinSS Logo"
                        className="h-20 w-auto object-contain transition-all hover:scale-105"
                    />
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="#inicio" className="text-sm font-medium text-white hover:text-green-tech transition-colors">
                        Início
                    </Link>
                    <Link href="#como-funciona" className="text-sm font-medium text-white hover:text-green-tech transition-colors">
                        Como Funciona
                    </Link>
                    <Link href="#planos" className="text-sm font-medium text-white hover:text-green-tech transition-colors">
                        Planos
                    </Link>
                    <Button variant="tech-primary" size="sm" className="gap-2">
                        <ShieldCheck className="h-4 w-4" />
                        Área do Cliente
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-white"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    <Menu className="h-6 w-6" />
                </button>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t border-white/10 bg-navy px-4 py-4 space-y-4">
                    <Link href="#inicio" className="block text-sm font-medium text-white" onClick={() => setIsMenuOpen(false)}>
                        Início
                    </Link>
                    <Link href="#como-funciona" className="block text-sm font-medium text-white" onClick={() => setIsMenuOpen(false)}>
                        Como Funciona
                    </Link>
                    <Link href="#planos" className="block text-sm font-medium text-white" onClick={() => setIsMenuOpen(false)}>
                        Planos
                    </Link>
                    <Button variant="tech-primary" size="sm" className="w-full gap-2">
                        <ShieldCheck className="h-4 w-4" />
                        Área do Cliente
                    </Button>
                </div>
            )}
        </nav>
    );
}
