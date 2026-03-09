import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import { dmSans, dmMono } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Memora — AI-Powered Personal Life OS",
  description: "Organize your life with conversational AI scheduling",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${dmMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "var(--bg-surface)",
                border: "1px solid var(--border-subtle)",
                color: "var(--text-primary)",
                fontFamily: "var(--font-dm-sans)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
