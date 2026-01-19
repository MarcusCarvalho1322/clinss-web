import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "ClinSS - Relatórios Médicos Especializados para INSS",
  description: "Conquiste seu benefício do INSS com a precisão de um relatório médico especializado. ClinSS: Tecnologia e ética a serviço da sua justiça.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased bg-white-ice text-navy font-sans`}>
        {children}
      </body>
    </html>
  );
}
