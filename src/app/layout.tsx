import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://subnets-for-good-v3.vercel.app"
  ),
  title:
    "Subnets for Good — Finding what works anywhere, and helping it land where it's needed",
  description:
    "Subnets for Good is a platform for launching initiatives for good. We scout innovation around the world, translate it for new contexts, and help it take root in the communities, institutions and markets that need it.",
  openGraph: {
    title: "Subnets for Good",
    description:
      "Finding what works anywhere, and helping it land where it's needed.",
    siteName: "Subnets for Good",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Subnets for Good",
    description:
      "Finding what works anywhere, and helping it land where it's needed.",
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
      className={`${spaceGrotesk.variable} ${spaceMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
