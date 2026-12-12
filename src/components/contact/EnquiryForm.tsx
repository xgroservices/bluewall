"use client";
import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "./EnquiryForm.module.css";
const services = ["Marine & Maritime Solutions","Industrial Solutions & Manufacturing","Engineering Inspection & Quality Control","Marine & Industrial Inspection","Engineering & Technical Services","Global Procurement & Sourcing","Marine Equipment & Ship Supplies","Industrial Materials","Project Management","International Trading & Distribution","Other Enquiry"];
export default function EnquiryForm(){
 const [status,setStatus]=useState(""); const [busy,setBusy]=useState(false); const [success,setSuccess]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>){
 e.preventDefault(); if(busy)return; const form=e.currentTarget; const fields=Object.fromEntries(new FormData(form)); setBusy(true);setStatus("");setSuccess(false);
 try { const res=await fetch("/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(fields)}); const result=await res.json(); if(!res.ok)throw new Error(result.error || "Unable to submit enquiry.");setSuccess(true);setStatus(`Enquiry saved in the local test system. Reference: ${result.reference}. No email has been sent.`);form.reset(); } catch(error){setStatus(error instanceof Error?error.message:"Unable to submit enquiry. Please try again.");} finally{setBusy(false);}
 }
 return <section id="enquiry" className={styles.section}><div className={styles.wrap}><aside className={styles.aside}><span className={styles.label}>Business enquiries</span><h2>Let’s discuss<br/><em>your requirements.</em></h2><p>Tell us what your business needs. Include technical specifications, quantities, project location and delivery expectations where relevant.</p><div className={styles.note}>Marine · Industrial · Engineering · Global Trade</div></aside><form onSubmit={submit} className={styles.form}><h3>Send us an enquiry</h3><p className={styles.help}>Fields marked * are required. Local testing only; enquiries are not yet sent to the company.</p><div className={styles.grid}>
 <label>Full name *<input name="name" autoComplete="name" required maxLength={120}/></label>
 <label>Company name *<input name="company" autoComplete="organization" required maxLength={160}/></label>
 <label>Business email *<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
 <label>Contact number<input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label>
 <label>Country *<input name="country" autoComplete="country-name" required maxLength={100}/></label>
 <label>Designation<input name="designation" autoComplete="organization-title" maxLength={120}/></label>
 <label className={styles.full}>Service interested in *<select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{services.map(s=><option key={s}>{s}</option>)}</select></label>
 <label className={styles.full}>Enquiry subject *<input name="subject" required maxLength={180}/></label>
 <label className={styles.full}>Describe your requirements *<textarea name="message" required minLength={10} maxLength={4000} rows={6} placeholder="Project details, specifications, quantities and expected timeline"/></label>
 </div><label className={styles.consent}><input name="consent" type="checkbox" value="yes" required/> I consent to the use of my information to respond to this enquiry.</label><button type="submit" disabled={busy} className={styles.submit}>{busy?"Submitting…":"Submit Enquiry"}<ArrowUpRight size={19}/></button><p role="status" className={success?styles.success:styles.status}>{status}</p></form></div></section>;
}
