import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "./provider";

export const metadata: Metadata = {
  title: "Harsh Pathak | Portfolio",
  description: "Modern & sleek portfolio website showcasing Harsh's projects and skills.",
  icons: {
    icon: "/logo1-modified.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&family=Gloria+Hallelujah&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=Kaushan+Script&family=Satisfy&display=swap"
        />
      </head>
      <body className="min-h-[100svh] bg-[#F4EEE5] text-[#352A28] font-sans antialiased selection:bg-[#702C43] selection:text-[#F4EEE5] overflow-x-hidden">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
