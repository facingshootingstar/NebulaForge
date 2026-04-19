import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NebulaForge | AI Automation Engineer Portfolio",
  description:
    "Premium portfolio of a Python engineer specializing in AI automation, data scraping, and intelligent systems. Building the future with code.",
  keywords: [
    "AI Automation",
    "Python Engineer",
    "Data Scraping",
    "Machine Learning",
    "Portfolio",
    "NebulaForge",
  ],
  openGraph: {
    title: "NebulaForge | AI Automation Engineer",
    description:
      "Building intelligent systems that automate the impossible.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
