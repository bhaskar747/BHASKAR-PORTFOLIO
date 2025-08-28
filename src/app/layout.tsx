import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bhaskar Reddy | Full-Stack Developer",
  description:
    "Computer Science student and Full-Stack Developer specializing in MERN stack, Django, AI/NLP, and Solana blockchain. Building scalable, high-performance applications.",
  keywords: [
    "Full-Stack Developer",
    "MERN Stack",
    "React",
    "Django",
    "Solana",
    "Blockchain",
    "AI",
    "NLP",
    "Web Development",
  ],
  authors: [{ name: "Bhaskar Reddy", url: "https://linkedin.com/in/bhaskarreddychinthakunta" }],
  creator: "Bhaskar Reddy",
  metadataBase: new URL("https://bhaskar-reddy.vercel.app"),
  openGraph: {
    title: "Bhaskar Reddy | Full-Stack Developer",
    description:
      "Computer Science student and Full-Stack Developer specializing in MERN stack, Django, AI/NLP, and Solana blockchain.",
    url: "https://bhaskar-reddy.vercel.app",
    siteName: "Bhaskar Reddy Portfolio",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Bhaskar Reddy - Full-Stack Developer" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhaskar Reddy | Full-Stack Developer",
    description:
      "Computer Science student and Full-Stack Developer specializing in MERN stack, Django, AI/NLP, and Solana blockchain.",
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn(inter.className, "min-h-screen flex flex-col bg-background text-foreground")}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
