import Link from "next/link";
import { faqByPath } from "@/data/ayFaq";
import styles from "./AYFaq.module.css";
export default function AYFaq({path}: {path: string}) {
 const items=faqByPath[path];
 if (!items?.length) return null;
 return <section className={styles.section} aria-labelledby="ay-faq-heading"><div className={styles.wrap}><div><span className={styles.label}>Useful information</span><h2 id="ay-faq-heading">Frequently asked<br/>questions.</h2><p>Find answers to common enquiries.</p>{path!=="/contact" && <Link className={styles.link} href="/contact">Contact AYDINIX ↗</Link>}</div><div className={styles.list}>{items.map(([q,a])=><details key={q} className={styles.item}><summary>{q}<span aria-hidden="true" className={styles.plus}/></summary><p>{a}</p></details>)}</div></div></section>;
}
