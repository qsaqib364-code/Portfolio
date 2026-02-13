import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Muhammad Saqib Qureshi| Generative AI & Backend Developer",
  description: "Portfolio of Muhammad Saqib Qureshi - A passionate Generative AI Developer and Backend Engineer specializing in LLMs, RAG systems, and scalable backend architecture.",
  keywords: ["Generative AI", "Backend Developer", "LLM", "RAG", "Machine Learning", "Python", "TypeScript", "Node.js", "AI Developer", "Full Stack"],
  authors: [{ name: "Muhammad Saqib Qureshi" }],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "Muhammad Saqib Qureshi | Generative AI & Backend Developer",
    description: "Portfolio showcasing AI-powered solutions and scalable backend systems",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Saqib Qureshi | Generative AI & Backend Developer",
    description: "Portfolio showcasing AI-powered solutions and scalable backend systems",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
