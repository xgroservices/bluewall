"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
function useArabic(){ const p=usePathname()||"/"; return p==="/ar"||p.startsWith("/ar/"); }
export function LocalHeader(){const ar=useArabic();useEffect(()=>{document.documentElement.lang=ar?"ar":"en";document.documentElement.dir=ar?"rtl":"ltr";},[ar]);return <Header key={String(ar)} ar={ar}/>;}
export function LocalFooter(){return <Footer ar={useArabic()}/>;}
