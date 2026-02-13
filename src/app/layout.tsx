import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GradientGuard | Autonomous AI Security Agent",
  description: "Secure your codebase with DigitalOcean Gradient™ AI. Auto-detect and fix vulnerabilities with fine-tuned models.",
  keywords: ["DigitalOcean", "Gradient AI", "Security", "Hackathon", "Agentic AI"],
  openGraph: {
    title: "GradientGuard | Autonomous AI Security Agent",
    description: "Secure your codebase with DigitalOcean Gradient™ AI. Auto-detect and fix vulnerabilities with fine-tuned models.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black pointer-events-none" />
        <div className="fixed inset-0 -z-10 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

        {/* Navbar */}
        <Navbar />

        <main className="flex-1 flex flex-col pt-24">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
