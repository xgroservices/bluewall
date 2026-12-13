import type { Metadata } from "next";
import { innerPages } from "./ayInnerPages";
import { arPages } from "./ayArabic";
import { offices } from "./ayCompany";
export const origin = "https://aydinix.com";
export const localPath = (path:string, ar:boolean) => ar ? (path === "/" ? "/ar" : "/ar"+path) : path;
export function alternatives(path:string){return {en:origin+path,ar:origin+localPath(path,true),"x-default":origin+path};}
export function pageSeo(path:string, ar=false): Metadata {
 const p=innerPages.find(x=>x.path===path); const a=arPages.find(x=>x.path===path);
 const title=path==="/" ? (ar?"AYDINIX | حلول بحرية وصناعية وهندسية في مصر":"AYDINIX | Marine, Industrial & Engineering Solutions in Egypt") : `${ar?a?.title:p?.title}${path.startsWith("/solutions/")?(ar?" في مصر":" in Egypt"):""} | AYDINIX`;
 const description=path==="/" ? (ar?"حلول بحرية وصناعية وهندسية ومشتريات وتجارة دولية في مصر، مع مكاتب في القاهرة والسويس والإسكندرية.":"Marine, industrial and engineering solutions, inspection, procurement and international trading in Egypt, with offices in Cairo, Suez and Alexandria.") : (ar?a?.intro:p?.intro) || "AYDINIX";
 const url=origin+localPath(path,ar); const image=origin+(p?.image||"/branding/aydinix.webp");
 return {title,description,alternates:{canonical:url,languages:alternatives(path)},openGraph:{title,description,url,siteName:"AYDINIX Integrated Solutions",type:"website",locale:ar?"ar_EG":"en_US",alternateLocale:[ar?"en_US":"ar_EG"],images:[{url:image,alt:ar?"AYDINIX للحلول المتكاملة":"AYDINIX Integrated Solutions"}]},twitter:{card:"summary_large_image",title,description,images:[image]}};
}
export const organization={"@context":"https://schema.org","@type":"Organization","@id":origin+"/#organization",name:"AYDINIX Integrated Solutions",url:origin,logo:origin+"/branding/aydinix.webp",address:{"@type":"PostalAddress",streetAddress:"11 Emarat El Shabab, El Mohandessin III, Nasr City",addressLocality:"Cairo",addressCountry:"EG"},location:offices.map(o=>({"@type":"Place",name:o.name+" — "+o.city,address:{"@type":"PostalAddress",streetAddress:o.address,addressLocality:o.city,addressCountry:"EG"}}))};
export function pageSchema(path:string,ar:boolean){const p=innerPages.find(x=>x.path===path);const a=arPages.find(x=>x.path===path);const name=(ar?a?.title:p?.title)||"AYDINIX";const url=origin+localPath(path,ar);const breadcrumb={"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:[{"@type":"ListItem",position:1,name:ar?"الرئيسية":"Home",item:origin+localPath("/",ar)},{"@type":"ListItem",position:2,name,item:url}]};return path.startsWith("/solutions/")?[breadcrumb,{"@context":"https://schema.org","@type":"Service",name,description:ar?a?.intro:p?.intro,url,provider:{"@id":origin+"/#organization"}}]:[breadcrumb];}
