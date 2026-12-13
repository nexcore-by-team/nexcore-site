import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ 
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Nexcore | Сайты и веб-сервисы",
  description: "Разработка сайтов и веб-сервисов в Минске.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru"> {}
      <body className={`${inter.variable} antialiased`}>
        {children}
        <Toaster position="top-center" richColors /> {}
      </body>
    </html>
  );
}