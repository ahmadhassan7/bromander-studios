import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Bromander Studios | Transforming Ideas into Digital Excellence",
  description: "Bromander Studios crafts innovative digital solutions including Smart Bookkeeping and AI Reliance Tracking apps. Where innovation meets pixel-perfect execution.",
  keywords: "Bromander Studios, digital solutions, bookkeeping app, AI tracking, web development, mobile apps",
  openGraph: {
    title: "Bromander Studios",
    description: "Transforming ideas into extraordinary digital realities",
    type: "website",
    locale: "en_US",
    siteName: "Bromander Studios",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bromander Studios",
    description: "Transforming ideas into extraordinary digital realities",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
