const {randomUUID} = require('node:crypto');
const {validate,template} = require('../lib/enquiry.cjs');
module.exports = async function handler(req,res) {
 res.setHeader('Cache-Control','no-store');
 if(req.method !== 'POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed.'});}
 if(!/^application\/json(?:;|$)/i.test(req.headers['content-type']||'')) return res.status(415).json({error:'JSON required.'});
 if(req.headers.origin){try{if(new URL(req.headers.origin).host !== req.headers.host) return res.status(403).json({error:'Invalid origin.'});}catch{return res.status(403).json({error:'Invalid origin.'});}}
 let body=req.body,v;
 try{if(typeof body==='string') body=JSON.parse(body); if(Buffer.byteLength(JSON.stringify(body)||'')>24000) return res.status(413).json({error:'Enquiry too large.'}); v=validate(body); if(body.website) return res.status(400).json({error:'Invalid enquiry.'});}catch(e){return res.status(400).json({error:e instanceof SyntaxError?'Invalid JSON.':e.message});}
 const {RESEND_API_KEY,ENQUIRY_FROM_EMAIL,ENQUIRY_TO_EMAIL}=process.env;
 if(!RESEND_API_KEY||!ENQUIRY_FROM_EMAIL||!ENQUIRY_TO_EMAIL) return res.status(503).json({error:'Email service is not configured. Please contact us by WhatsApp.'});
 const reference='CT-'+randomUUID();
 const date=new Intl.DateTimeFormat('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'}).format(new Date())+' IST';
 const content=template(v,reference,date);
 try{
 const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:ENQUIRY_FROM_EMAIL,to:[ENQUIRY_TO_EMAIL],reply_to:v.email,subject:`New website enquiry | ${v.product}`, ...content}),signal:AbortSignal.timeout(12000)});
 if(!response.ok){console.error('Resend rejected enquiry',response.status);return res.status(response.status===429?429:502).json({error:'Unable to send enquiry right now. Please try later or contact us by WhatsApp.'});}
 const result=await response.json(); if(!result.id) throw Error('Missing provider ID');
 return res.status(200).json({ok:true,reference});
 }catch{console.error('Enquiry provider request failed');return res.status(502).json({error:'Email delivery could not be confirmed. Please contact us by WhatsApp if needed.'});}
};
