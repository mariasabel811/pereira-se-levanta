import type { Metadata } from "next";
import { Nunito, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pereira se levanta",
  description:
    "Transparencia y esperanza para reconstruir el taller automotriz de Nelson en Pereira: latonería, pintura y movilidad eléctrica.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${nunito.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="relative min-h-full font-sans text-tinta">{children}</body>
    </html>
  );
}
