import { pageSeo } from "@/data/aySeo";
import ArabicContent from "@/components/localized/ArabicContent";
import { arPages } from "@/data/ayArabic";
export const metadata = pageSeo("/global-trade-hubs", true);
export default function Page(){return <ArabicContent page={arPages[14]}/>;}
