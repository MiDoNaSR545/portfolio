import type { Metadata } from "next";
import { Outfit, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Mohamed Ahmed Nasr — Software Developer",
  description:
    "Software Developer specializing in Automation, AI, Android & Desktop Applications. Building intelligent systems that solve real operational problems.",
  keywords: ["software developer", "automation", "AI", "Python", "Flutter", "Computer Vision", "Android", "Desktop Apps"],
  authors: [{ name: "Mohamed Ahmed Nasr" }],
  openGraph: {
    title: "Mohamed Ahmed Nasr — Software Developer",
    description: "Building intelligent and practical software solutions across platforms.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="font-body antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
