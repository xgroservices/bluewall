import { pageSeo } from "@/data/aySeo";
import ArabicContent from "@/components/localized/ArabicContent";
import { arPages } from "@/data/ayArabic";
export const metadata = pageSeo("/our-capabilities", true);
export default function Page(){return <ArabicContent page={arPages[16]}/>;}
