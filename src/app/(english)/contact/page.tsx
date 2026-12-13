import { pageSeo } from "@/data/aySeo";
import AYInnerPage from "@/components/pages/AYInnerPage";
import { innerPages } from "@/data/ayInnerPages";
const data=innerPages.find(p=>p.path==="/contact")!;
export const metadata = pageSeo("/contact", false);
export default function Page(){return <AYInnerPage data={data}/>;}
