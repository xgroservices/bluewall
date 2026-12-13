import { pageSeo } from "@/data/aySeo";
import AYInnerPage from "@/components/pages/AYInnerPage";
import { innerPages } from "@/data/ayInnerPages";
const data=innerPages.find(p=>p.path==="/about")!;
export const metadata = pageSeo("/about", false);
export default function Page(){return <AYInnerPage data={data}/>;}
