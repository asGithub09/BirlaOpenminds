import type { Metadata } from "next";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "./globals.css";
import "@/styles/mega-menu.css";

export const metadata: Metadata = {
  title: "Birla Open Minds International School",
  description: "Birla Open Minds International School, BKT Campus, Lucknow. Explore curriculum, campus facilities and admissions.",
  robots: {
    index: false,
    follow: false
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

