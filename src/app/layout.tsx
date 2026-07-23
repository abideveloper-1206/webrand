import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import CustomCursor from "@/components/CustomCursor";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "WeBrand — Digital Agency",
  description: "A premium digital agency focused on design and performance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${onest.variable} antialiased`}>
        {children}
        <WhatsAppWidget />
        <CustomCursor />
      </body>
    </html>
  );
}
