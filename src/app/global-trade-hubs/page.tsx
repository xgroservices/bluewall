import AYInnerPage from "@/components/pages/AYInnerPage";
import { innerPages } from "@/data/ayInnerPages";
const data=innerPages.find(p=>p.path==="/global-trade-hubs")!;
export const metadata={title:data.title+" | AYDINIX",description:data.intro,alternates:{canonical:data.path}};
export default function Page(){return <AYInnerPage data={data}/>;}
