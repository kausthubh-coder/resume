import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kausthubh | AI Engineer & Developer",
  description: "Portfolio of Kausthubh, an AI Engineer and Developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jetbrainsMono.variable} antialiased min-h-screen bg-[#0a0a0a] text-gray-200 font-mono selection:bg-gray-700 selection:text-white`}
      >
        <div className="max-w-3xl mx-auto px-6 py-12 md:py-20">
          {children}
        </div>
      </body>
    </html>
  );
}
