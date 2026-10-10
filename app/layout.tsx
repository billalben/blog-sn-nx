import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/Navbar";
import { env } from "@/lib/env";

const inter = Inter({ subsets: ["latin"] });

const siteName = "Billal Benz Blog";
const siteDescription = "Billal Benz's blog";

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: {
    default: "Blog Billal Benz",
    template: "%s | Billal Benz Blog",
  },
  description: siteDescription,
  keywords: ["blog", "billal benz", "billal", "benz"],
  category: "blog",
  authors: [{ name: "Billal Benz" }],
  creator: "Billal Benz",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title: "Blog Billal Benz",
    description: siteDescription,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog Billal Benz",
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="container mx-auto max-w-4xl">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
