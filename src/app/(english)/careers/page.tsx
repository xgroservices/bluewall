import { pageSeo } from "@/data/aySeo";
import AYInnerPage from "@/components/pages/AYInnerPage";
import { innerPages } from "@/data/ayInnerPages";
const data=innerPages.find(p=>p.path==="/careers")!;
export const metadata = pageSeo("/careers", false);
export default function Page(){return <AYInnerPage data={data}/>;}
