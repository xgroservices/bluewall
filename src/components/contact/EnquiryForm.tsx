"use client";
import { translate } from "@/data/ayLocale";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "./EnquiryForm.module.css";
const services = ["Marine & Maritime Solutions","Industrial Solutions & Manufacturing","Engineering Inspection & Quality Control","Marine & Industrial Inspection","Engineering & Technical Services","Global Procurement & Sourcing","Marine Equipment & Ship Supplies","Industrial Materials","Project Management","International Trading & Distribution","Other Enquiry"];
export default function EnquiryForm({ar=false}:{ar?:boolean} = {}) {
 const t=(value:string)=>translate(ar,value);
 const [status,setStatus]=useState(""); const [busy,setBusy]=useState(false); const [success,setSuccess]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>){
 e.preventDefault(); if(busy)return; const form=e.currentTarget; const fields=Object.fromEntries(new FormData(form)); setBusy(true);setStatus("");setSuccess(false);
 try { const res=await fetch("/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(fields)}); const result=await res.json(); if(!res.ok)throw new Error(result.error || "Unable to submit enquiry.");setSuccess(true);setStatus(result.mode==="live"?(ar?`تم استلام استفسارك. الرقم المرجعي: ${result.reference}`:`Enquiry received. Reference: ${result.reference}`):(ar?`تم حفظ الاستفسار في نظام الاختبار المحلي. الرقم المرجعي: ${result.reference}. لم يتم إرسال بريد إلكتروني.`:`Enquiry saved in the local test system. Reference: ${result.reference}. No email has been sent.`));form.reset(); } catch(error){setStatus(ar?"تعذر إرسال الاستفسار. يرجى مراجعة البيانات والمحاولة مرة أخرى.":error instanceof Error?error.message:"Unable to submit enquiry. Please try again.");} finally{setBusy(false);}
 }
 return <section id="enquiry" className={styles.section}><div className={styles.wrap}><aside className={styles.aside}><span className={styles.label}>{t("Business enquiries")}</span><h2>{t("Let’s discuss")}<br/><em>{t("your requirements.")}</em></h2><p>{t("Tell us what your business needs. Include technical specifications, quantities, project location and delivery expectations where relevant.")}</p><div className={styles.note}>{t("Marine · Industrial · Engineering · Global Trade")}</div></aside><form onSubmit={submit} className={styles.form}><input type="hidden" name="language" value={ar?"ar":"en"}/><div hidden aria-hidden="true"><input name="website" tabIndex={-1} autoComplete="off"/></div><h3>{t("Send us an enquiry")}</h3><p className={styles.help}>{ar?"الحقول المميزة بعلامة * مطلوبة.":"Fields marked * are required."}</p><div className={styles.grid}>
 <label>{t("Full name *")}<input name="name" autoComplete="name" required maxLength={120}/></label>
 <label>{t("Company name *")}<input name="company" autoComplete="organization" required maxLength={160}/></label>
 <label>{t("Business email *")}<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
 <label>{t("Contact number")}<input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label>
 <label>{t("Country *")}<input name="country" autoComplete="country-name" required maxLength={100}/></label>
 <label>{t("Designation")}<input name="designation" autoComplete="organization-title" maxLength={120}/></label>
 <label className={styles.full}>{t("Service interested in *")}<select name="service" required defaultValue=""><option value="" disabled>{t("Select a service")}</option>{services.map(s=><option key={s} value={s}>{t(s)}</option>)}</select></label>
 <label className={styles.full}>{t("Enquiry subject *")}<input name="subject" required maxLength={180}/></label>
 <label className={styles.full}>{t("Describe your requirements *")}<textarea name="message" required minLength={10} maxLength={4000} rows={6} placeholder={t("Project details, specifications, quantities and expected timeline")}/></label>
 </div><label className={styles.consent}><input name="consent" type="checkbox" value="yes" required/>{t("I consent to the use of my information to respond to this enquiry.")}</label><button type="submit" disabled={busy} className={styles.submit}>{t(busy?"Submitting…":"Submit Enquiry")}<ArrowUpRight size={19}/></button><p role="status" className={success?styles.success:styles.status}>{status}</p></form></div></section>;
}
