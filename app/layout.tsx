import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TypeVelocity - Professional Typing Speed Test",
  description: "Master your typing speed with TypeVelocity. Real-time WPM tracking, accuracy metrics, and performance analytics in a minimalist black & white interface.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
