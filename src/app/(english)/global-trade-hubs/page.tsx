import { pageSeo } from "@/data/aySeo";
import AYInnerPage from "@/components/pages/AYInnerPage";
import { innerPages } from "@/data/ayInnerPages";
const data=innerPages.find(p=>p.path==="/global-trade-hubs")!;
export const metadata = pageSeo("/global-trade-hubs", false);
export default function Page(){return <AYInnerPage data={data}/>;}
