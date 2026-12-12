import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "AYDINIX | Integrated Marine, Industrial & Engineering Solutions",
  description: "AYDINIX provides integrated marine, industrial, engineering, inspection, procurement and international trading solutions.",
  metadataBase: new URL("https://aydinix.com"),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}