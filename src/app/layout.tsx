import type { Metadata } from "next";
import { Inter } from "next/font/google"; // [MODIFIED] Use Inter
import "./globals.css";
import { AIChatWidget } from "@/components/shared/AIChatWidget";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" }); // [MODIFIED] Configure Inter

export const metadata: Metadata = {
  title: "ByL Construcciones - Ingeniería Civil & Montaje Industrial", // [MODIFIED]
  description: "18 Años de Ingeniería Civil. Cero Fallas de Post-Venta.", // [MODIFIED]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased selection:bg-industrial-orange selection:text-white`} suppressHydrationWarning>
        {children}
        <AIChatWidget />
        <WhatsAppButton />
      </body>
    </html>
  );
}
