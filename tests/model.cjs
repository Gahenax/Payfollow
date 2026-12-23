const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');let c=vm.createContext({});vm.runInContext(fs.readFileSync('src/core.js','utf8')+'\n'+fs.readFileSync('src/model.js','utf8'),c);const cases=[
"seed('2026-12-23').invoices.length===3",
"offsetDay('2026-12-23',-8)==='2026-12-15'",
"(()=>{let s=seed('2026-12-23');return eligible(s,s.invoices[0],'2026-12-23')})()",
"(()=>{let s=seed('2026-12-23');return !eligible(s,s.invoices[2],'2026-12-23')})()",
"(()=>{let s=seed('2026-12-23');let r=prepareReminder(s,'FAC-001','2026-12-23','es','r1');return r.body.includes('450.00')&&r.recipient==='norte@example.com'&&s.reminders.length===1})()",
"(()=>{let s=seed('2026-12-23');let r=prepareReminder(s,'FAC-001','2026-12-23','es','r1');return prepareReminder(s,'FAC-001','2026-12-23','es','r2').id==='r1'&&s.reminders.length===1})()",
"(()=>{let s=seed('2026-12-23');prepareReminder(s,'FAC-001','2026-12-23','en','r1');resolveReminder(s,'r1','simulated','test','2026-12-23');return s.invoices[0].last_reminder==='2026-12-23'&&!eligible(s,s.invoices[0],'2026-12-24')&&eligible(s,s.invoices[0],'2026-12-26')})()",
"(()=>{let s=seed('2026-12-23');prepareReminder(s,'FAC-001','2026-12-23','es','r1');markPaid(s,'FAC-001');return s.reminders[0].state==='cancelled'&&!eligible(s,s.invoices[0],'2026-12-23')})()",
"(()=>{let s=seed('2026-12-23');let r=prepareReminder(s,'FAC-001','2026-12-23','es','r1');resolveReminder(s,'r1','cancelled','','2026-12-23');return eligible(s,s.invoices[0],'2026-12-23')})()",
"(()=>{let s=seed('2026-12-23');try{saveInvoice(s,{...s.invoices[0]},null);return false}catch(e){return e.message==='duplicate'}})()",
"(()=>{let s=seed('2026-12-23');try{saveInvoice(s,{...s.invoices[0],id:'new',amount:'-4'},null);return false}catch{return true}})()",
"(()=>{let s=seed('2026-12-23');prepareReminder(s,'FAC-001','2026-12-23','es','r1');saveInvoice(s,{...s.invoices[0],amount:'500'},'FAC-001');return s.reminders[0].state==='cancelled'&&s.invoices[0].amount==='500'})()",
"(()=>{let s=seed('2026-12-23');try{prepareReminder(s,'FAC-003','2026-12-23','es','r1');return false}catch{return true}})()",
"(()=>{let s=seed('2026-12-23');let i=saveInvoice(s,{...s.invoices[0],id:'FAC-004'},null);return s.invoices.length===4&&i.id==='FAC-004'})()"
];cases.forEach((s,i)=>assert.equal(vm.runInContext(s,c),true,'case '+(i+1)));console.log(cases.length+' model checks passed');
