import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { configuration, appendSheet, sendMail } from "./delivery";
import { randomUUID } from "node:crypto";

const serviceNames = ["Marine & Maritime Solutions","Industrial Solutions & Manufacturing","Engineering Inspection & Quality Control","Marine & Industrial Inspection","Engineering & Technical Services","Global Procurement & Sourcing","Marine Equipment & Ship Supplies","Industrial Materials","Project Management","International Trading & Distribution","Other Enquiry"];
const limits = {name:120,company:160,email:254,phone:40,country:100,designation:120,service:120,subject:180,message:4000,consent:3} as const;
function fail(error:string,status=400){return NextResponse.json({error},{status});}
let windowStart=0; let attempts=0;
export async function POST(request:Request){
 const live=process.env.AY_ENQUIRY_LIVE==="true";
 if(!live&&process.env.NODE_ENV!=="development")return fail("Online enquiry delivery is not configured yet.",503);
 const url=new URL(request.url);const origin=request.headers.get("origin");
 const allowed=live?["https://aydinix.com","https://www.aydinix.com"]:[url.origin];
 if(!origin||!allowed.includes(origin)||(!live&&!['localhost','127.0.0.1','[::1]'].includes(url.hostname)))return fail("Origin not allowed.",403);
 const now=Date.now();if(now-windowStart>60000){windowStart=now;attempts=0;}if(++attempts>30)return fail("Please try again later.",429);
 if(Number(request.headers.get("content-length"))>24000)return fail("Enquiry too large.",413);
 if(!request.headers.get("content-type")?.includes("application/json"))return fail("Invalid request format.");
 try{
 const reader=request.body?.getReader(); if(!reader)return fail("Missing body."); const chunks:Uint8Array[]=[];let size=0;while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>24000){await reader.cancel();return fail("Enquiry too large.",413);}chunks.push(value);}const raw=Buffer.concat(chunks).toString("utf8"); if(raw.length>12000)return fail("Enquiry too large.",413);
 const body:unknown=JSON.parse(raw); if(!body||typeof body!=="object"||Array.isArray(body))return fail("Invalid enquiry.");
 const input=body as Record<string,unknown>; if(input.website)return fail("Invalid enquiry."); const fields:Record<string,string>={};
 for(const [key,max] of Object.entries(limits)){const value=input[key];if(typeof value!=="string"||value.length>max)return fail(`Invalid field: ${key}`);fields[key]=value.trim();}
 if(!fields.name||!fields.company||!fields.country||!fields.subject||fields.message.length<10||!/^[A-Za-z0-9.!#$%&\x27*+/=?^_`{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(fields.email)||!serviceNames.includes(fields.service)||fields.consent!=="yes")return fail("Please complete all required fields correctly.");
 const c=live?configuration():null;const reference=randomUUID();const dir=c?c.dir:path.resolve(process.cwd(),"..","AYDINIX-Enquiries");
 if(!path.isAbsolute(dir)||path.relative(process.cwd(),dir)===""||(!path.relative(process.cwd(),dir).startsWith(".."+path.sep)&&!path.isAbsolute(path.relative(process.cwd(),dir))))return fail("Storage configuration invalid.",503);
 const record={reference,receivedAt:new Date().toISOString(),language:input.language==="ar"?"ar":"en",...fields};
 await mkdir(dir,{recursive:true,mode:0o700});await writeFile(path.join(dir,reference+".json"),JSON.stringify(record,null,2),{flag:"wx",mode:0o600});
 if(!c)return NextResponse.json({reference,mode:"local"},{status:201});
 const outcomes=await Promise.allSettled([appendSheet(c,record),sendMail(c,record)]);const sheet=outcomes[0].status==="fulfilled",email=outcomes[1].status==="fulfilled";
 let acknowledgement=false;if(c.ack&&sheet&&email){try{await sendMail(c,record,true);acknowledgement=true;}catch{/* separate optional delivery */}}
 await writeFile(path.join(dir,reference+".delivery.json"),JSON.stringify({sheet,email,acknowledgement,ackRequested:c.ack},null,2),{flag:"wx",mode:0o600}).catch(()=>console.error("AYDINIX delivery status write failed",reference));
 if(!sheet||!email)console.error("AYDINIX enquiry needs manual reconciliation",reference);
 return NextResponse.json({reference,mode:"live",sheet,email,acknowledgement},{status:201});
 }catch(error){if(error instanceof SyntaxError)return fail("Invalid request.");return fail("Unable to save enquiry. Please try again.",500);}
}
