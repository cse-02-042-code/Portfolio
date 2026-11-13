import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sudipto Biswas | Software Developer",
  description: "Portfolio of Sudipto Biswas, Computer Science and Engineering graduate and aspiring software developer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}