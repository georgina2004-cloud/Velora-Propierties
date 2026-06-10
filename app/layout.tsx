import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Rommel Gutiérrez | Asesor Inmobiliario Premium",
  description: "Propiedades exclusivas seleccionadas por Rommel Gutiérrez, asesor inmobiliario. Descubre villas, casas y terrenos de primer nivel en las ubicaciones más codiciadas de Nicaragua.",
  keywords: ["rommel gutierrez", "asesor inmobiliario", "luxury real estate nicaragua", "premium properties nicaragua", "exclusividad", "bienes raices"],
  authors: [{ name: "Rommel Gutiérrez" }],
  openGraph: {
    title: "Rommel Gutiérrez | Asesor Inmobiliario Premium",
    description: "Propiedades exclusivas seleccionadas por Rommel Gutiérrez, asesor inmobiliario. Descubre villas, casas y terrenos de primer nivel en las ubicaciones más codiciadas de Nicaragua.",
    type: "website",
    locale: "es_NI",
    siteName: "Rommel Gutiérrez Real Estate",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${plusJakartaSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-black font-sans">{children}</body>
    </html>
  );
}
