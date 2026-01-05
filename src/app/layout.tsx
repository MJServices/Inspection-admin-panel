import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Real Estate Inspection Admin Panel",
  description: "Comprehensive admin dashboard for real estate inspection management",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning
        className={`${inter.variable} font-inter antialiased bg-gray-50`}
      >
        {children}
      </body>
    </html>
  );
}