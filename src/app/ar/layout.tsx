import type { Metadata } from "next";
import "../globals.css";
import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AYJsonLd from "@/components/ui/AYJsonLd";
import { organization, origin } from "@/data/aySeo";
export const metadata: Metadata = {metadataBase:new URL(origin)};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}> ){return <html lang="ar" dir="rtl"><body><AYJsonLd data={organization}/><Suspense fallback={null}><Header ar={true}/></Suspense>{children}<Footer ar={true}/></body></html>;}
