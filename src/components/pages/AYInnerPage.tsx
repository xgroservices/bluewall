import AYJsonLd from "@/components/ui/AYJsonLd";
import { pageSchema } from "@/data/aySeo";
import { translate, localHref, pageArabic } from "@/data/ayLocale";
import { OfficeLocations, MarketList } from "@/components/home/CompanyLocations";
import EnquiryForm from "@/components/contact/EnquiryForm";
import AYFaq from "@/components/ui/AYFaq";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { innerPages, type InnerPage } from "@/data/ayInnerPages";
import styles from "./AYInnerPage.module.css";
export default function AYInnerPage({data,ar=false}: {data: InnerPage;ar?:boolean}) {
 const t=(value:string)=>translate(ar,value);
 const localized=ar?pageArabic(data.path):undefined;
 const display=localized?{...data,...localized,image:data.image}:data;
 const related = innerPages.filter(p => p.path !== data.path && p.category === data.category && p.path !== "/contact").slice(0,3);
 return <main className={styles.page} lang={ar?"ar":"en"} dir={ar?"rtl":"ltr"}>
 <AYJsonLd data={pageSchema(data.path,ar)}/><div className={styles.hero}><Image src={data.image} alt={display.title} fill unoptimized sizes="100vw" className={styles.photo}/><div className={styles.shade}/><div className={styles.heroContent}><span>{display.category}</span><h1>{display.title}</h1></div></div>
 <section className={styles.intro}><div className={styles.wrap}><nav aria-label={t("Breadcrumb")} className={styles.crumb}><Link href={localHref(ar,"/")}>{t("Home")}</Link> / {display.category} / {display.title}</nav><div className={styles.split}><h2>{t("Integrated expertise.")}<br/><em>{t("Focused solutions.")}</em></h2><p>{display.intro}</p></div></div></section>
 <section className={styles.grey}><div className={`${styles.wrap} ${styles.split}`}><div><span className={styles.label}>{t(data.path === "/contact" ? "Enquiry preparation" : "Areas of focus")}</span><h2>{display.title}</h2><p>{t("Requirements are assessed against the agreed scope, specifications and commercial conditions.")}</p></div><div>{display.capabilities.map((item,i)=><div className={styles.line} key={item}><small>0{i+1}</small><span>{item}</span></div>)}</div></div></section>
 {data.path.startsWith("/solutions/") && <section className={styles.intro}><div className={`${styles.wrap} ${styles.split}`}><h2>{t("Our approach")}</h2><div><p>{t("Define the requirement, review technical and commercial considerations, and coordinate the agreed scope of supply or support.")}</p><p>{t("Specific availability, standards and delivery commitments are subject to project confirmation.")}</p></div></div></section>}
 {related.length>0 && <section className={styles.grey}><div className={styles.wrap}><h2>{t("Explore related capabilities")}</h2><div className={styles.cards}>{related.map(p=><Link href={localHref(ar,p.path)} key={p.path}><Image src={p.image} alt={ar?(pageArabic(p.path)?.title??t(p.title)):p.title} width={600} height={350} unoptimized/><span>{ar?(pageArabic(p.path)?.title??t(p.title)):p.title}<ArrowUpRight size={18}/></span></Link>)}</div></div></section>}
 {data.path === "/contact" && <><OfficeLocations ar={ar} /><EnquiryForm ar={ar} /></>}
 {data.path === "/global-trade-hubs" && <MarketList ar={ar} />}
 <AYFaq path={data.path} ar={ar} />
 {data.path!=="/contact" && <section className={styles.cta}><div className={`${styles.wrap} ${styles.split}`}><h2>{t("Let’s discuss your requirements.")}</h2><Link href={localHref(ar,"/contact")}>{t("Connect with AYDINIX")}<ArrowUpRight size={20}/></Link></div></section>}
 </main>;
}
