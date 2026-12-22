const escape = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const limits = {name:100,company:150,email:254,product:150,message:3000};
function validate(body) {
 if (!body || typeof body !== 'object' || Array.isArray(body)) throw Error('Invalid enquiry.');
 const v = {};
 for (const [k,max] of Object.entries(limits)) {
  if(typeof body[k] !== 'string' || !body[k].trim() || body[k].length > max) throw Error(`Please enter a valid ${k}.`);
  v[k]=body[k].trim();
  if(k !== 'message' && /[\r\n\x00-\x1f]/.test(v[k])) throw Error(`Invalid ${k}.`);
 }
 if(!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(v.email)) throw Error('Please enter a valid email address.');
 return v;
}
function template(v, reference, date) {
 const fields = [['Name',v.name],['Company',v.company],['Email',v.email],['Product / service',v.product]];
 const rows=fields.map(([k,x])=>`<tr><td style="padding:12px;border-bottom:1px solid #e2e8eb;color:#52616b;width:32%;vertical-align:top">${k}</td><td style="padding:12px;border-bottom:1px solid #e2e8eb;overflow-wrap:anywhere;font-weight:600">${escape(x)}</td></tr>`).join('');
 return {html:`<!doctype html><html lang="en"><body style="margin:0;background:#eef2f4;font-family:Arial,sans-serif;color:#26343d"><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:24px 10px"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;background:#fff;border-radius:12px;overflow:hidden"><tr><td style="background:#26343d;color:white;padding:28px;border-bottom:5px solid #00849d"><div style="font-size:26px;font-weight:bold">ClimaTherm</div><div style="font-size:13px;color:#c4dce2;margin-top:6px">Environmental testing solutions</div></td></tr><tr><td style="padding:26px"><div style="color:#00849d;font-size:12px;font-weight:bold;letter-spacing:1px">WEBSITE ENQUIRY</div><h1 style="font-size:24px;margin:10px 0">New customer enquiry</h1><p style="font-size:13px;color:#52616b">Reference: ${escape(reference)}<br>${escape(date)}</p><p>A customer has submitted the following requirement through the ClimaTherm website.</p><table width="100%" cellspacing="0" cellpadding="0" style="background:#f5f8f9;font-size:14px">${rows}</table><h2 style="font-size:17px;margin-top:26px">Requirements</h2><div style="padding:16px;background:#f5f8f9;border-left:4px solid #00849d;line-height:1.6;overflow-wrap:anywhere">${escape(v.message).replace(/\r\n|\r|\n/g,'<br>')}</div><p style="margin:26px 0"><a href="mailto:${escape(v.email)}" style="display:inline-block;background:#00849d;color:#fff;text-decoration:none;padding:13px 20px;border-radius:6px;font-weight:bold">Reply to customer</a></p><p style="font-size:13px;color:#52616b">You can also use your email client's Reply button.</p></td></tr><tr><td style="background:#e9eff1;padding:20px 26px;font-size:12px;color:#52616b">ClimaTherm · Website enquiry notification<br>climathermtech.com · +91 89510 48701</td></tr></table></td></tr></table></body></html>`,text:`New ClimaTherm website enquiry\nReference: ${reference}\n${date}\n\n${fields.map(([k,x])=>`${k}: ${x}`).join('\n')}\n\nRequirements:\n${v.message}`};
}
module.exports={validate,template};
