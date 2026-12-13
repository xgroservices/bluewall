import { createSign } from 'node:crypto';
import nodemailer from 'nodemailer';
export function configuration(){
 const e=process.env; const port=Number(e.AY_SMTP_PORT);
 if(!e.AY_SMTP_HOST||![465,587].includes(port)||!e.AY_SMTP_USER||!e.AY_SMTP_PASSWORD||!e.AY_ENQUIRY_TO||!e.AY_SHEET_ID||!e.AY_GOOGLE_EMAIL||!e.AY_GOOGLE_KEY||!e.AY_ENQUIRY_DIR) throw new Error('Missing delivery configuration');
 return {host:e.AY_SMTP_HOST,port,user:e.AY_SMTP_USER,password:e.AY_SMTP_PASSWORD,to:e.AY_ENQUIRY_TO,sheet:e.AY_SHEET_ID,googleEmail:e.AY_GOOGLE_EMAIL,key:e.AY_GOOGLE_KEY.replace(/\\n/g,'\n'),dir:e.AY_ENQUIRY_DIR,tab:e.AY_SHEET_TAB||'Enquiries',ack:e.AY_ACKNOWLEDGEMENT==='true'};
}
type Config=ReturnType<typeof configuration>;
type RecordData=Record<string,string>;
export async function appendSheet(c:Config,r:RecordData){
 const encode=(x:object)=>Buffer.from(JSON.stringify(x)).toString('base64url'); const now=Math.floor(Date.now()/1000);
 const claim=encode({alg:'RS256',typ:'JWT'})+'.'+encode({iss:c.googleEmail,scope:'https://www.googleapis.com/auth/spreadsheets',aud:'https://oauth2.googleapis.com/token',iat:now,exp:now+3600});
 const assertion=claim+'.'+createSign('RSA-SHA256').update(claim).sign(c.key,'base64url');
 const token=await fetch('https://oauth2.googleapis.com/token',{method:'POST',body:new URLSearchParams({grant_type:'urn:ietf:params:oauth:grant-type:jwt-bearer',assertion}),signal:AbortSignal.timeout(12000)});
 if(!token.ok)throw new Error('Google authorization failed'); const {access_token}=await token.json(); if(typeof access_token!=='string')throw new Error('Missing token');
 const range=encodeURIComponent("'"+c.tab.replace(/'/g,"''")+"'!A:P");
 const response=await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(c.sheet)}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,{method:'POST',headers:{Authorization:`Bearer ${access_token}`,'Content-Type':'application/json'},body:JSON.stringify({values:[[r.reference,r.receivedAt,r.language,r.name,r.company,r.email,r.phone,r.country,r.designation,r.service,r.subject,r.message,r.consent,'New','','']]}),signal:AbortSignal.timeout(12000)});
 if(!response.ok)throw new Error('Sheet append failed');
}
export async function sendMail(c:Config,r:RecordData,ack=false){
 const transport=nodemailer.createTransport({host:c.host,port:c.port,secure:c.port===465,requireTLS:c.port===587,auth:{user:c.user,pass:c.password},connectionTimeout:10000,greetingTimeout:10000,socketTimeout:15000,disableFileAccess:true,disableUrlAccess:true});
 const ar=r.language==='ar';
 const result=await transport.sendMail({from:c.user,to:ack?r.email:c.to,replyTo:ack?c.to:r.email,subject:ack?(ar?'تأكيد استلام استفسارك':'AYDINIX enquiry acknowledgement'):`AYDINIX enquiry ${r.reference}`,text:ack?(ar?`تم استلام استفسارك. الرقم المرجعي: ${r.reference}`:`Thank you for contacting AYDINIX. Your enquiry reference: ${r.reference}`):Object.entries(r).map(([k,v])=>`${k}: ${v}`).join('\n')});
 if(!result.accepted.length)throw new Error('SMTP not accepted');
}
