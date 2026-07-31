import type { Metadata } from "next";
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
  title: "How a 19-Year-Old Student Earns ₹3–4 Lakh/Month Building Android Apps",
  description:
    "The full journey of Amit Kumar Verma — a 19-year-old BCA student from Lucknow who learned Android development, built 15+ apps, founded Ranker On Developing Pvt. Ltd. and earns ₹3–4 lakh per month. Interview at Satish K Videos.",
  keywords: [
    "Amit Kumar Verma",
    "Android developer",
    "app developer journey",
    "Satish K Videos interview",
    "student earning online",
    "AdMob income",
    "startup story",
  ],
  openGraph: {
    title: "How a 19-Year-Old Student Earns ₹3–4 Lakh/Month Building Android Apps",
    description:
      "The full journey of Amit Kumar Verma — app developer, company founder, BCA student.",
    type: "article",
    url: "https://amit-verma-interview.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "How a 19-Year-Old Student Earns ₹3–4 Lakh/Month Building Android Apps",
    description:
      "The full journey of Amit Kumar Verma — app developer, company founder, BCA student.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
