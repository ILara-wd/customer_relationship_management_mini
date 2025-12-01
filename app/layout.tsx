import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CRMProvider } from "@/context/CRMContext";
import Sidebar from "@/components/layout/Sidebar";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mini CRM - Sistema de Gestión de Relaciones",
  description: "Herramienta completa para gestionar contactos, tratos y actividades",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} antialiased`}>
        <CRMProvider>
          <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <main className="flex-1 ml-64 p-8">
              {children}
            </main>
          </div>
        </CRMProvider>
      </body>
    </html>
  );
}
