import type { Viewport } from "next";
import { Geist_Mono } from "next/font/google";

// Fica aqui para a página inicial não carregar uma fonte que não usa.
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#111111",
};

export default function VaultLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className={`${geistMono.variable} flex flex-1 flex-col bg-[#111111] text-[#f6f1e8]`}
    >
      {children}
    </div>
  );
}
