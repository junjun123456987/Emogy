import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emogy — Moodex | Empower Your Emotion",
  description: "Moodex is an AI-powered emotional blind box platform connecting technology, personalized gifts, and everyday emotional well-being.",
  keywords: ["Emogy", "Moodex", "Conrad Challenge", "emotional blind box", "student innovation"],
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/favicon.svg` },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1633",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
