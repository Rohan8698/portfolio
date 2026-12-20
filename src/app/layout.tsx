import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rohan Bachu | Full Stack Developer & Data Enthusiast",
  description: "Portfolio of Rohan Bachu - Computer Science graduate (B.Tech 2026) specializing in Full Stack Development, AI/ML, and Data Analytics. Built with Next.js, React, and modern web technologies.",
  keywords: ["Full Stack Developer", "React", "Next.js", "TypeScript", "Python", "AI/ML", "Data Analytics", "Portfolio"],
  authors: [{ name: "Rohan Bachu" }],
  creator: "Rohan Bachu",
  publisher: "Rohan Bachu",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rohanbachu.dev",
    title: "Rohan Bachu | Full Stack Developer",
    description: "Computer Science graduate specializing in Full Stack Development, AI/ML, and Data Analytics",
    siteName: "Rohan Bachu Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohan Bachu | Full Stack Developer",
    description: "Computer Science graduate specializing in Full Stack Development, AI/ML, and Data Analytics",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col"><ThemeProvider>{children}</ThemeProvider></body>
    </html>
  );
}