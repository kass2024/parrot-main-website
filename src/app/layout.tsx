import type { Metadata } from "next";
import { DM_Sans, Nunito_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const fontDisplay = DM_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const fontBody = Nunito_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Parrot Canada Visa Consultant | Study Abroad & Visa Applications",
  description:
    "Parrot Canada Visa Consultant helps students and travelers with study abroad and visa application guidance. Your trusted partner for international education and immigration services.",
  keywords: "visa consultant, study abroad, canada visa, immigration, scholarship, e-learning",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontBody.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900 font-body">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

