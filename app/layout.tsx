import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AIChat from "./components/AIChat";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ShopNova X — AI Commerce Operating System",
  description: "The next-generation AI-powered commerce platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {children}
        <AIChat />
      </body>
    </html>
  );
}