import "./globals.css";
import type { Metadata } from "next";
import ClientProviders from "@/components/ClientProviders";
import { AppStateProvider } from "@/components/lib/app-state";  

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
    <html lang="en">
      <body className="bg-black text-white antialiased">
        <ClientProviders />
        <AppStateProvider>
          {children}
        </AppStateProvider>
      </body>
    </html>
  );
}
