import type { Metadata } from "next";
import { Geist, Geist_Mono, Sacramento } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const sacramento = Sacramento({
  variable: "--font-sacramento",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Balram Savita | Software Engineer",
  description: "Full-Stack Software Engineer specializing in backend development, enterprise systems, and data-driven solutions. Node.js · NestJS · PostgreSQL · React.",
  keywords: ["Balram Savita", "Software Engineer", "Full Stack", "Node.js", "NestJS", "React", "Portfolio"],
  authors: [{ name: "Balram Savita" }],
  openGraph: {
    title: "Balram Savita | Software Engineer",
    description: "Full-Stack Software Engineer specializing in backend development, enterprise systems, and data-driven solutions.",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} ${sacramento.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
