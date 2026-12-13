import type { MetadataRoute } from "next";
import { innerPages } from "@/data/ayInnerPages";
import { origin, localPath, alternatives } from "@/data/aySeo";
export default function sitemap(): MetadataRoute.Sitemap {return ["/",...innerPages.map(p=>p.path)].flatMap(path=>[false,true].map(ar=>({url:origin+localPath(path,ar),alternates:{languages:alternatives(path)}})));}
