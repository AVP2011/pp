import "./globals.css";
import type { Metadata } from "next";
import ClientProviders from "@/components/ClientProviders";

export const metadata: Metadata = {
  title: "Aryan Pandey | Frontend Developer",
  description:
    "Frontend Developer crafting modern, performant, and visually polished web experiences.",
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
        {children}
      </body>
    </html>
  );
}
