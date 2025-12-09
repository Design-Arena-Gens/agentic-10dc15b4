import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Adcraze | Performance-Driven Digital Advertising Agency",
  description:
    "Adcraze drives profitable growth for SMBs, eCommerce founders, and marketing leaders with accountable, performance-based advertising.",
  openGraph: {
    title: "Adcraze | Performance-Driven Digital Advertising Agency",
    description:
      "Performance-based advertising that scales your revenue—not your costs. We only win when you win.",
    url: "https://agentic-10dc15b4.vercel.app",
    siteName: "Adcraze",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adcraze | Performance-Driven Digital Advertising Agency",
    description:
      "Performance-based advertising that scales your revenue—not your costs. We only win when you win.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
