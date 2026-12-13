import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Devi Akbar — Full-Stack & Mobile Developer",
  description:
    "Interactive VS Code IDE Portfolio & CV of Devi Akbar — Full-Stack Web, Flutter/Kotlin/Java Android (3 live Play Store apps), Linux VPS DevOps, and Bot Automation.",
  keywords: [
    "Devi Akbar",
    "Full-Stack Developer",
    "Mobile Developer",
    "Flutter",
    "Kotlin",
    "Next.js",
    "Android Developer",
    "Bot Automation",
    "Portfolio",
  ],
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#1e1e1e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-full overflow-hidden font-sans">{children}</body>
    </html>
  );
}
