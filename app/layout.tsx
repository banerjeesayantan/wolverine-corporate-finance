import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wolverine | Corporate Finance",
  description: "Corporate finance and budget management workspace."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
