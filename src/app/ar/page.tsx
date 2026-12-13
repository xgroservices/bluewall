import { pageSeo } from "@/data/aySeo";
import ArabicContent from "@/components/localized/ArabicContent";
export const metadata = pageSeo("/", true);
export default function Page(){return <ArabicContent />;}
