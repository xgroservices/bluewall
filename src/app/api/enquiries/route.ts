import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

const serviceNames = ["Marine & Maritime Solutions","Industrial Solutions & Manufacturing","Engineering Inspection & Quality Control","Marine & Industrial Inspection","Engineering & Technical Services","Global Procurement & Sourcing","Marine Equipment & Ship Supplies","Industrial Materials","Project Management","International Trading & Distribution","Other Enquiry"];
const limits = {name:120,company:160,email:254,phone:40,country:100,designation:120,service:120,subject:180,message:4000,consent:3} as const;
function fail(error:string,status=400){return NextResponse.json({error},{status});}
export async function POST(request:Request){
 if(process.env.NODE_ENV!=="development") return fail("Online enquiry delivery is not configured yet.",503);
 const url=new URL(request.url); const origin=request.headers.get("origin");
 if(!["localhost","127.0.0.1","[::1]"].includes(url.hostname)||!origin||origin!==url.origin) return fail("Local enquiries only.",403);
 if(!request.headers.get("content-type")?.includes("application/json"))return fail("Invalid request format.");
 try{
 const raw=await request.text(); if(raw.length>12000)return fail("Enquiry too large.",413);
 const body:unknown=JSON.parse(raw); if(!body||typeof body!=="object"||Array.isArray(body))return fail("Invalid enquiry.");
 const input=body as Record<string,unknown>; const fields:Record<string,string>={};
 for(const [key,max] of Object.entries(limits)){const value=input[key];if(typeof value!=="string"||value.length>max)return fail(`Invalid field: ${key}`);fields[key]=value.trim();}
 if(!fields.name||!fields.company||!fields.country||!fields.subject||fields.message.length<10||!/^\S+@\S+\.\S+$/.test(fields.email)||!serviceNames.includes(fields.service)||fields.consent!=="yes")return fail("Please complete all required fields correctly.");
 const reference=randomUUID();const dir=path.resolve(process.cwd(),"..","AYDINIX-Enquiries");await mkdir(dir,{recursive:true,mode:0o700});await writeFile(path.join(dir,reference+".json"),JSON.stringify({reference,receivedAt:new Date().toISOString(),...fields},null,2),{flag:"wx",mode:0o600});return NextResponse.json({reference},{status:201});
 }catch(error){if(error instanceof SyntaxError)return fail("Invalid request.");return fail("Unable to save enquiry. Please try again.",500);}
}
