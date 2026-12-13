import { arabicFaq } from "@/data/ayArabicFaq";
import { translate,localHref } from "@/data/ayLocale";
import Link from "next/link";
import { faqByPath } from "@/data/ayFaq";
import styles from "./AYFaq.module.css";
export default function AYFaq({path,ar=false}: {path: string;ar?:boolean}) {
 const t=(value:string)=>translate(ar,value);
 const items=(ar?arabicFaq:faqByPath)[path];
 if (!items?.length) return null;
 return <section className={styles.section} aria-labelledby="ay-faq-heading"><div className={styles.wrap}><div><span className={styles.label}>{t("Useful information")}</span><h2 id="ay-faq-heading">{t("Frequently asked")}<br/>{t("questions.")}</h2><p>{t("Find answers to common enquiries.")}</p>{path!=="/contact" && <Link className={styles.link} href={localHref(ar,"/contact")}>{t("Contact AYDINIX ↗")}</Link>}</div><div className={styles.list}>{items.map(([q,a])=><details key={q} className={styles.item}><summary>{q}<span aria-hidden="true" className={styles.plus}/></summary><p>{a}</p></details>)}</div></div></section>;
}
