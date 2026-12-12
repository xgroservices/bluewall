import EnquiryForm from "@/components/contact/EnquiryForm";
import AYFaq from "@/components/ui/AYFaq";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { innerPages, type InnerPage } from "@/data/ayInnerPages";
import styles from "./AYInnerPage.module.css";
export default function AYInnerPage({data}: {data: InnerPage}) {
 const related = innerPages.filter(p => p.path !== data.path && p.category === data.category && p.path !== "/contact").slice(0,3);
 return <main className={styles.page}>
 <div className={styles.hero}><Image src={data.image} alt="Illustrative industry photography" fill unoptimized sizes="100vw" className={styles.photo}/><div className={styles.shade}/><div className={styles.heroContent}><span>{data.category}</span><h1>{data.title}</h1></div></div>
 <section className={styles.intro}><div className={styles.wrap}><nav aria-label="Breadcrumb" className={styles.crumb}><Link href="/">Home</Link> / {data.category} / {data.title}</nav><div className={styles.split}><h2>Integrated expertise.<br/><em>Focused solutions.</em></h2><p>{data.intro}</p></div></div></section>
 <section className={styles.grey}><div className={`${styles.wrap} ${styles.split}`}><div><span className={styles.label}>{data.path === "/contact" ? "Enquiry preparation" : "Areas of focus"}</span><h2>{data.title}</h2><p>Requirements are assessed against the agreed scope, specifications and commercial conditions.</p></div><div>{data.capabilities.map((item,i)=><div className={styles.line} key={item}><small>0{i+1}</small><span>{item}</span></div>)}</div></div></section>
 {data.path.startsWith("/solutions/") && <section className={styles.intro}><div className={`${styles.wrap} ${styles.split}`}><h2>Our approach</h2><div><p>Define the requirement, review technical and commercial considerations, and coordinate the agreed scope of supply or support.</p><p>Specific availability, standards and delivery commitments are subject to project confirmation.</p></div></div></section>}
 {related.length>0 && <section className={styles.grey}><div className={styles.wrap}><h2>Explore related capabilities</h2><div className={styles.cards}>{related.map(p=><Link href={p.path} key={p.path}><Image src={p.image} alt="Illustrative industry photography" width={600} height={350} unoptimized/><span>{p.title}<ArrowUpRight size={18}/></span></Link>)}</div></div></section>}
 {data.path === "/contact" && <EnquiryForm />}
 <AYFaq path={data.path} />
 {data.path!=="/contact" && <section className={styles.cta}><div className={`${styles.wrap} ${styles.split}`}><h2>Let’s discuss your requirements.</h2><Link href="/contact">Connect with AYDINIX <ArrowUpRight size={20}/></Link></div></section>}
 </main>;
}
