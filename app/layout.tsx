import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ClientProviders from "@/components/ClientProviders";
import { AppStateProvider } from "@/components/lib/app-state";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});


export const metadata: Metadata = {
  title: "Aryan Pandey | Full Stack & ML Developer",
  description:
    "Aryan Pandey — Full Stack and ML Developer specializing in React, Next.js, FastAPI, and scikit-learn. Hack4Delhi 2026 Finalist. Building real-world web and AI-powered products.",
  openGraph: {
    title: "Aryan Pandey | Full Stack & ML Developer",
  },
  twitter: {
    title: "Aryan Pandey | Full Stack & ML Developer",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-black text-white antialiased font-sans">
        <ClientProviders />
        <AppStateProvider>
          {children}
        </AppStateProvider>
      </body>
    </html>
  );
}
