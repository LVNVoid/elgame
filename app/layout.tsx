import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
  metadataBase: new URL('https://el-game.vercel.app'),
  title: {
    default: "ElGame - Retro Game Downloads",
    template: "%s | ElGame"
  },
  description: "Discover and download thousands of retro games from the golden age of gaming.",
  openGraph: {
    title: "ElGame - Retro Game Downloads",
    description: "Discover and download thousands of retro games from the golden age of gaming.",
    url: 'https://el-game.vercel.app',
    siteName: 'ElGame',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "ElGame - Retro Game Downloads",
    description: "Discover and download thousands of retro games from the golden age of gaming.",
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
