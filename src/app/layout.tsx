import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.suchonalabs.tech"),
  title: {
    default: "Suchona Labs — Building AI-Powered Digital Products",
    template: "%s | Suchona Labs",
  },
  description:
    "Suchona Labs is a software development agency helping startups and enterprises build modern AI-powered web and mobile applications.",
  keywords: [
    "AI Development",
    "Software Agency",
    "SaaS Development",
    "Web Development",
    "Mobile App Development",
    "MVP Development",
    "Suchona Labs",
  ],
  authors: [{ name: "Suchona Labs" }],
  creator: "Suchona Labs",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.suchonalabs.tech",
    siteName: "Suchona Labs",
    title: "Suchona Labs — Building AI-Powered Digital Products",
    description:
      "Premium software agency helping startups and enterprises build AI-powered digital products.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suchona Labs — Building AI-Powered Digital Products",
    description:
      "Premium software agency helping startups and enterprises build AI-powered digital products.",
    creator: "@suchonalabs",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="bg-background text-foreground font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
