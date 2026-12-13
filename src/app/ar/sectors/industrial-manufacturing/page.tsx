import { pageSeo } from "@/data/aySeo";
import ArabicContent from "@/components/localized/ArabicContent";
import { arPages } from "@/data/ayArabic";
export const metadata = pageSeo("/sectors/industrial-manufacturing", true);
export default function Page(){return <ArabicContent page={arPages[12]}/>;}
