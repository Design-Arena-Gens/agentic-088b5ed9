import type { Metadata } from "next";
import "./globals.css";
import { Special_Elite } from "next/font/google";

const typewriter = Special_Elite({
  weight: "400",
  subsets: ["latin"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Punpun Exegesis",
  description:
    "A stark, exhaustive dissection of Goodnight Punpun told in a typewriter whisper."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="no-scrollbar">
      <body className={typewriter.className}>{children}</body>
    </html>
  );
}
