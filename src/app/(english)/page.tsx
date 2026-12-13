import { pageSeo } from "@/data/aySeo";
import SharedHome from "@/components/home/SharedHome";
export default function Home(){return <SharedHome/>;}
export const metadata = pageSeo("/", false);
