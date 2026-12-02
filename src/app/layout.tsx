import "./globals.css";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { AppProvider } from "@/context/AppContext";

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Nguyễn Thị Hồng Ngọc | Web, Android & AI Portfolio",
  description: "Portfolio cá nhân của Nguyễn Thị Hồng Ngọc – Sinh viên năm cuối CNTT & Công nghệ Đa phương tiện (HOU), phát triển Web (Next.js/TypeScript), Android (Java/Kotlin/SQLite) và hướng tới AI Engineering.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${sansFont.variable}`} suppressHydrationWarning>
      <body className={`${sansFont.className} min-h-screen transition-colors duration-300 antialiased`}>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
