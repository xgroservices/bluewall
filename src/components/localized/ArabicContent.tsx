import SharedHome from "@/components/home/SharedHome";
import AYInnerPage from "@/components/pages/AYInnerPage";
import { innerPages } from "@/data/ayInnerPages";
import type { ArPage } from "@/data/ayArabic";
import { notFound } from "next/navigation";
export default function ArabicContent({page}:{page?:ArPage}){if(!page)return <SharedHome ar/>;const data=innerPages.find(p=>p.path===page.path);if(!data)notFound();return <AYInnerPage data={data} ar/>;}
