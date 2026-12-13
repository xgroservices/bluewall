import { pageSeo } from "@/data/aySeo";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AYInnerPage from "@/components/pages/AYInnerPage";
import { innerPages } from "@/data/ayInnerPages";
const pages = innerPages.filter(p => p.path.startsWith("/solutions/"));
export function generateStaticParams() { return pages.map(p => ({slug:p.path.split("/").pop()!})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=pages.find(p=>p.path===`/solutions/${slug}`);return p?pageSeo(p.path):{title:"Page not found",robots:{index:false,follow:false}};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=pages.find(p=>p.path===`/solutions/${slug}`);if(!p)notFound();return <AYInnerPage data={p}/>;}
