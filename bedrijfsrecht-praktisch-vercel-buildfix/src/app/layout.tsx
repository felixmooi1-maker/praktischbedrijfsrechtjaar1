import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bedrijfsrecht Praktisch – Quiz",
  description: "Quiz app met hoofdstukselectie, rondes en resultaten (localStorage).",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body>{children}</body>
    </html>
  );
}
