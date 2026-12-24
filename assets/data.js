/* NISHLAB CRM v2 - data layer. Demo mode: localStorage. Swap Store.load/save for Firebase later. */
(function(){
const KEY='nlcrm2.v1';
const DAY=86400000;
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const R=rng(2612);
const pick=a=>a[Math.floor(R()*a.length)];
const wpick=(items)=>{let s=items.reduce((a,b)=>a+b[1],0),x=R()*s;for(const[i,w]of items){if((x-=w)<0)return i}return items[0][0]};
function at(daysFromToday,h,m){const d=new Date();d.setHours(h,m||0,0,0);return new Date(d.getTime()+daysFromToday*DAY).toISOString()}

const COURSES=[
 {name:'SolidWorks – SPM',fee:15000,code:'SPM',hours:40,classes:14},
 {name:'SolidWorks Essentials',fee:8000,code:'SWE',hours:48,classes:24},
 {name:'AutoCAD 2D',fee:6000,code:'AC',hours:36,classes:18},
 {name:'AutoCAD 3D',fee:7000,code:'AC3D',hours:30,classes:15},
 {name:'ANSYS Workbench',fee:12000,code:'ANS',hours:48,classes:24},
 {name:'ANSYS CFD',fee:12000,code:'CFD',hours:48,classes:24},
 {name:'CATIA V5',fee:10000,code:'CAT',hours:48,classes:24},
 {name:'Fusion 360',fee:5999,code:'F360',hours:40,classes:20},
 {name:'KeyShot',fee:3999,code:'KS',hours:20,classes:10},
 {name:'Python',fee:3999,code:'PY',hours:24,classes:12}
];
const SOURCES=['WhatsApp Ads','Instagram Ads','YouTube','Google Ads','Website Form','Referral','College Workshop'];
const SRCW=[['WhatsApp Ads',32],['Instagram Ads',24],['YouTube',14],['Google Ads',12],['Website Form',10],['Referral',4],['College Workshop',4]];
const STAFF=['Nishad','Tanvi','Srushti'];
const FIRST=['Rohit','Ayesha','Imran','Karan','Faizan','Yusuf','Sohrab','Aman','Priya','Sneha','Rahul','Aditya','Neha','Vikram','Pooja','Sagar','Mohit','Zoya','Arjun','Kunal','Divya','Harsh','Sana','Omkar','Tejas','Riya','Nikhil','Shreya','Amit','Anjali','Farhan','Mayur','Komal','Rutuja','Ganesh','Saif','Nida','Suraj','Pranav','Meera'];
const LAST=['Pawar','Shaikh','Khan','Mehta','Ali','Raj','Patil','Sharma','Deshmukh','Jadhav','Kamble','Ansari','Gupta','More','Naik','Kulkarni','Chavan','Sawant','Qureshi','Singh','Yadav','Shinde','Joshi','Mishra'];
const CITIES=['Mumbai','Thane','Navi Mumbai','Pune','Nashik','Nagpur','Aurangabad','Kolhapur'];
const NOTES=['Asked for syllabus and fees.','Price discussed, will confirm tomorrow.','Enquired about duration & batches.','Working professional, needs weekend batch.','Shared brochure, will decide in 1–2 days.','Needs EMI option, shared payment plan.','Wants a demo class first.','Compared with another institute.','Parents to be consulted.','Student, final-year mechanical.'];
const STATUS_W=[['New',140],['Contacted',128],['Interested',55],['Follow-up',25],['Converted',18],['Not Interested',34]];
const phone=()=>'+91 '+pick(['98','99','97','90','88','70','93','86','81'])+Math.floor(10000000+R()*89999999).toString().slice(0,8);
function mail(n){return n.toLowerCase().replace(/[^a-z]+/g,'.')+(R()<.4?Math.floor(R()*99):'')+'@gmail.com'}
const ini=n=>n.split(/\s+/).map(s=>s[0]).slice(0,2).join('').toUpperCase();

function seed(){
 const first8=[
  ['Rohit Pawar','+91 98765 43210','SolidWorks – SPM','Interested',0,11],['Ayesha Shaikh','+91 98201 44567','AutoCAD 2D','Follow-up',0,15],
  ['Imran Khan','+91 97690 33445','ANSYS Workbench','New',null],['Karan Mehta','+91 90045 22331','CATIA V5','Contacted',1,10],
  ['Faizan Shaikh','+91 88550 11223','SolidWorks – SPM','Interested',1,16],['Yusuf Khan','+91 99876 55432','Fusion 360','Follow-up',2,11],
  ['Sohrab Ali','+91 90987 66778','ANSYS CFD','Contacted',2,15],['Aman Raj','+91 93240 99876','AutoCAD 3D','New',null]];
 const leads=[];let id=1;
 const used=new Set();
 for(let i=0;i<400;i++){
  let l;
  if(i<8){const f=first8[i];l={name:f[0],phone:f[1],course:f[2],status:f[3],next:f[4]==null?null:at(f[4],f[5])}}
  else{let nm;do{nm=pick(FIRST)+' '+pick(LAST)}while(used.has(nm));used.add(nm);
   const st=wpick(STATUS_W);l={name:nm,phone:phone(),course:wpick([['SolidWorks – SPM',28],['AutoCAD 2D',18],['ANSYS Workbench',15],['CATIA V5',12],['Fusion 360',8],['SolidWorks Essentials',6],['AutoCAD 3D',5],['ANSYS CFD',4],['KeyShot',2],['Python',2]]),status:st,
   next:['Contacted','Interested','Follow-up','New'].includes(st)&&R()<.7?at(Math.floor(R()*9)-3,10+Math.floor(R()*8),R()<.5?0:30):null}}
  used.add(l.name);
  l.id='L'+(id++);l.email=i<8?['rohitpawar@gmail.com','ayesha.s@gmail.com','imrankhan@gmail.com','karan.m@gmail.com','faizan.s@gmail.com','yusuf.k@gmail.com','sohrab.ali@gmail.com','amanraj@gmail.com'][i]:mail(l.name);
  l.source=i<8?'Website Form':wpick(SRCW);l.assignee=i<8?'Nishad':pick(STAFF);l.campaign=i%3?'SPM December Campaign':'';
  l.mode=pick(['Live Online','Live Online','Weekend','Classroom']);l.batch='Next Upcoming Batch';l.qualification=pick(['Diploma','B.E. Mechanical','B.E. Civil','ITI','Working professional']);l.current=pick(['Student','Working','Fresher','Job seeker']);
  l.created=at(-Math.floor(R()*50),10,0);l.notes=[{t:l.created,txt:pick(NOTES)}];l.tasks=[];l.wa=l.phone;
  leads.push(l);
 }
 // enquiries (55)
 const enq=[];const eSt=[['In Counselling',18],['New',20],['Follow-up',8],['Converted',18],['Not Interested',3]];
 const eFirst=[['Rohit Pawar','SolidWorks – SPM','In Counselling',-1],['Ayesha Shaikh','AutoCAD 2D','Follow-up',-1],['Imran Khan','ANSYS Workbench','New',-2],['Karan Mehta','CATIA V5','In Counselling',-2],['Faizan Shaikh','SolidWorks – SPM','Converted',-3],['Yusuf Khan','Fusion 360','Follow-up',-3],['Sohrab Ali','ANSYS CFD','In Counselling',-4],['Aman Raj','AutoCAD 3D','Not Interested',-4]];
 const eNotes=['Interested, asked for syllabus & fee.','Price discussed, will confirm tomorrow.','Enquired about duration & batches.','Working professional, needs weekend batch.','Paid ₹4,000, admission confirmed.','Shared brochure, will decide in 1–2 days.','Needs EMI option, shared payment plan.','Not looking for a course right now.'];
 for(let i=0;i<55;i++){
  let e;
  if(i<8){const f=eFirst[i];e={name:f[0],course:f[1],status:f[2],date:at(f[3],12),note:eNotes[i]}}
  else{const L=leads[8+Math.floor(R()*390)];e={name:L.name,course:L.course,status:wpick(eSt),date:at(-5-Math.floor(R()*20),12),note:pick(NOTES)}}
  const L=leads.find(x=>x.name===e.name)||leads[i];e.leadId=L.id;e.id='ENQ-'+(1045-i);
  e.next=['New','In Counselling','Follow-up'].includes(e.status)?at(i<8?[0,0,0,1,0,1,2,0][i]:Math.floor(R()*5),10+i%8,0):null;
  enq.push(e);
 }
 // follow-ups (55)
 const fus=[];const outc=['In Counselling','Follow-up','New','Converted'];
 const fFirst=[['Rohit Pawar','In Counselling','High','Call',0,11,'Call (10 min)'],['Ayesha Shaikh','Follow-up','High','WhatsApp',0,15,'WhatsApp'],['Imran Khan','New','Medium','Call',0,17,'Call'],['Karan Mehta','In Counselling','High','Meeting',1,16,'Meeting'],['Faizan Shaikh','Follow-up','Medium','Call',1,10,'Call'],['Yusuf Khan','Follow-up','Medium','WhatsApp',1,15,'WhatsApp'],['Sohrab Ali','In Counselling','Low','Email',2,11,'Email'],['Aman Raj','Follow-up','High','Call',-1,16,'Call']];
 for(let i=0;i<55;i++){
  let f;
  if(i<8){const x=fFirst[i];const L=leads.find(l=>l.name===x[0]);f={leadId:L.id,outcome:x[1],priority:x[2],type:x[3],due:at(x[4],x[5]),last:x[6],done:false,assignee:'Nishad'}}
  else{const L=leads[8+Math.floor(R()*390)];const past=R()<.3;f={leadId:L.id,outcome:wpick([['In Counselling',33],['Follow-up',27],['New',22],['Converted',6]]),priority:pick(['High','Medium','Low']),type:pick(['Call','WhatsApp','Email','Meeting']),due:at(past?-1-Math.floor(R()*4):Math.floor(R()*7),10+Math.floor(R()*8),R()<.5?0:30),last:pick(['Call','WhatsApp','Email'])+' ',done:R()<.33,assignee:pick(STAFF)}}
  f.id='F'+(i+1);f.name=leads.find(l=>l.id===f.leadId).name;f.course=leads.find(l=>l.id===f.leadId).course;fus.push(f);
 }
 // students (312)
 const stu=[];const stuFirst=[['Rohit Pawar','SolidWorks – SPM','SPM-Dec-01',72,'Active'],['Ayesha Shaikh','AutoCAD 2D','AC-Dec-01',46,'Active'],['Imran Khan','ANSYS Workbench','ANS-Dec-01',58,'Active'],['Karan Mehta','CATIA V5','CAT-Dec-01',30,'Active'],['Faizan Shaikh','SolidWorks – SPM','SPM-Dec-01',85,'Completed'],['Yusuf Khan','Fusion 360','F360-Dec-01',52,'Active'],['Sohrab Ali','ANSYS CFD','CFD-Dec-01',64,'Active'],['Aman Raj','AutoCAD 3D','AC3D-Dec-01',18,'On Hold']];
 const stNames=new Set();
 for(let i=0;i<312;i++){
  let s;
  if(i<8){const f=stuFirst[i];const L=leads.find(l=>l.name===f[0]);s={name:f[0],course:f[1],batch:f[2],progress:f[3],status:f[4],phone:L.phone,email:L.email,enrolled:at(-1-(i>4?i-3:0),10)}}
  else{let nm;do{nm=pick(FIRST)+' '+pick(LAST)}while(stNames.has(nm));stNames.add(nm);const cn0=wpick([['SolidWorks – SPM',30],['AutoCAD 2D',18],['ANSYS Workbench',14],['CATIA V5',11],['Fusion 360',8],['SolidWorks Essentials',7],['AutoCAD 3D',5],['ANSYS CFD',4],['KeyShot',2],['Python',1]]);const c=COURSES.find(x=>x.name===cn0);s={name:nm,course:c.name,batch:c.code+'-'+pick(['Oct','Nov','Dec'])+'-0'+(1+Math.floor(R()*2)),progress:Math.floor(R()*100),status:wpick([['Active',298-8],['On Hold',8],['Dropped',6],['Completed',0]]),phone:phone(),email:mail(nm),enrolled:at(-5-Math.floor(R()*120),10)}}
  if(s.progress>=100)s.status='Completed';
  stNames.add(s.name);s.id='NC-'+(2501+i);s.city=pick(CITIES);s.certified=s.status==='Completed'||R()<.55;s.duration=COURSES.find(c=>c.name===s.course);stu.push(s);
 }
 stu.forEach(s=>{const c=COURSES.find(c=>c.name===s.course);s.hours=c.hours;s.classes=c.classes;delete s.duration});
 // payments (312) - one per student
 const pay=stu.map((s,i)=>{const c=COURSES.find(c=>c.name===s.course);
  let paid;if(i<8)paid=[6000,6000,4000,10000,6000,4000,0,7000][i];else paid=pick([c.fee,c.fee,c.fee*0.5,6000,4000,0,c.fee*0.3]);paid=Math.min(c.fee,Math.round(paid));
  if(i<8)paid=Math.min(paid,c.fee);
  const total=i===3?10000:c.fee;
  return{id:'PAY-'+(1052-i),studentId:s.id,student:s.name,course:s.course,batch:s.batch,total,paid:Math.min(paid,total),last:paid>0?at(i<8?-[1,1,2,2,3,3,0,4][i]:-Math.floor(R()*60),12):null,
   history:paid>0?[{d:i<8?at(-[1,1,2,2,3,3,0,4][i],12):new Date(Math.min(Date.now(),new Date(s.enrolled).getTime()+R()*10*DAY)).toISOString(),amt:Math.min(paid,total),mode:pick(['UPI','UPI','Online','Bank Transfer','Cash'])}]:[],overdue:paid===0}});
 pay.forEach(p=>{if(p.history.length)p.last=p.history[0].d});
 pay[6].overdue=true;
 // admissions (55)
 const adm=[];const aFirst=[['Rohit Pawar','SolidWorks – SPM','SPM-Dec-01',15000,6000,'Admitted',-1],['Ayesha Shaikh','AutoCAD 2D','AC-Dec-01',6000,6000,'Enrolled',-1],['Imran Khan','ANSYS Workbench','ANS-Dec-01',12000,4000,'Payment Pending',-2],['Karan Mehta','CATIA V5','CAT-Dec-01',10000,10000,'Enrolled',-2],['Faizan Shaikh','SolidWorks – SPM','SPM-Dec-01',15000,6000,'Admitted',-3],['Yusuf Khan','Fusion 360','F360-Dec-01',5999,4000,'Payment Pending',-3],['Sohrab Ali','ANSYS CFD','CFD-Dec-01',12000,12000,'Enrolled',-4],['Aman Raj','AutoCAD 3D','AC3D-Dec-01',7000,0,'Application',-4]];
 for(let i=0;i<55;i++){
  let a;
  if(i<8){const f=aFirst[i];a={name:f[0],course:f[1],batch:f[2],fees:f[3],paid:f[4],status:f[5],date:at(f[6],12)}}
  else{const s=stu[8+Math.floor(R()*300)];const c=COURSES.find(c=>c.name===s.course);const st=wpick([['Enrolled',10],['Admitted',8],['Payment Pending',5],['Application',9]]);a={name:s.name,course:s.course,batch:s.batch,fees:c.fee,paid:st==='Enrolled'?c.fee:st==='Application'?0:Math.round(c.fee*pick([.3,.4,.5])),status:st,date:at(-5-Math.floor(R()*24),12)}}
  const L=leads.find(l=>l.name===a.name);a.id='ADM-'+(1023-i);a.phone=L?L.phone:phone();a.email=L?L.email:mail(a.name);a.docs={id:a.status!=='Application',qual:a.status!=='Application',receipt:a.paid>0};adm.push(a);
 }
 // campaigns
 const camps=[['SPM Dec Batch – Insta','Instagram','SolidWorks – SPM',10000,120,32,12,'Running'],['SolidWorks Launch – WA','WhatsApp','SolidWorks Essentials',5000,68,14,6,'Running'],['ANSYS Workshop – YT','YouTube','ANSYS Workbench',8000,52,11,4,'Running'],['CAD Combo – Google','Google Ads','AutoCAD 2D',12000,60,15,3,'Paused'],['CATIA V5 Batch – Insta','Instagram','CATIA V5',8000,40,8,2,'Completed'],['Fusion 360 – Google','Google Ads','Fusion 360',6000,24,5,1,'Completed'],['AutoCAD – WA Broadcast','WhatsApp','AutoCAD 2D',2000,18,3,0,'Completed'],['AutoCAD + SolidWorks – Insta','Instagram','SolidWorks Essentials',15000,78,20,8,'Running'],['Workshop Invite – College','WhatsApp','AutoCAD 2D',1500,30,12,0,'Running'],['KeyShot Intro – YT','YouTube','KeyShot',2500,14,3,1,'Completed'],['Python for CAD – Insta','Instagram','Python',3000,22,4,1,'Paused'],['Career Prep – Google','Google Ads','SolidWorks – SPM',7000,26,6,2,'Completed']].map((c,i)=>({id:'C'+(i+1),name:c[0],platform:c[1],course:c[2],budget:c[3],leads:c[4],qualified:c[5],admissions:c[6],status:c[7],start:at(-30+i,0),end:at(5+i,0)}));
 const tpls=[
  ['Course Enquiry Response','Email','Initial reply to new enquiries','Thank You for Your Interest in {{Course_Name}} – Nishlab Creations','<p>Hi <b>{{Student_Name}}</b>,</p><p>Thank you for showing interest in our <b>{{Course_Name}}</b> at Nishlab Creations.</p><p>This program is designed to give you industry-ready skills with practical projects, expert guidance and career support.</p><ul><li>Live online classes</li><li>Industry projects</li><li>Certification</li><li>Placement support</li></ul><p>Our next batch for <b>{{Course_Name}}</b> starts on <b>{{Batch_Start_Date}}</b>. Seats are limited, so we recommend confirming your registration soon.</p><p>If you have any questions, reply to this email or WhatsApp us on +91 84240 99617.</p><p>Regards,<br><b>Team Nishlab Creations</b><br>LEARN. CREATE. GET HIRED.</p>'],
  ['Follow-up Reminder','WhatsApp','Follow-up for pending enquiries','','Hi {{Student_Name}}, this is Team Nishlab Creations. Just checking if you had a chance to review the {{Course_Name}} details. Your batch {{Batch_Name}} starts on {{Batch_Start_Date}} and seats are limited. Shall I help you with the admission?'],
  ['Admission Confirmation','Email','Send after successful admission','Welcome to Nishlab Creations – Admission {{Admission_ID}}','<p>Hi <b>{{Student_Name}}</b>,</p><p>Your admission to <b>{{Course_Name}}</b> (batch {{Batch_Name}}) is confirmed. Admission ID: <b>{{Admission_ID}}</b>.</p><p>Fees: {{Course_Fee}} · Paid: {{Amount_Paid}} · Balance: {{Balance_Amount}}</p><p>Class joining details will follow shortly.</p><p>Regards,<br><b>Team Nishlab Creations</b></p>'],
  ['Payment Receipt','Email','Fee payment confirmation with receipt','Payment received – {{Course_Name}}','<p>Hi <b>{{Student_Name}}</b>,</p><p>We have received <b>{{Amount_Paid}}</b> towards {{Course_Name}}. Balance: <b>{{Balance_Amount}}</b>.</p><p>Thank you!<br><b>Team Nishlab Creations</b></p>'],
  ['Batch Joining Details','WhatsApp','Share class schedule, link and instructions','','Hi {{Student_Name}}, your {{Course_Name}} batch {{Batch_Name}} starts on {{Batch_Start_Date}}. Join link and schedule will be shared in the batch group. Please keep your laptop ready with the required software installed.'],
  ['Course Completion','Email','Congratulations on course completion','Congratulations on completing {{Course_Name}}!','<p>Hi <b>{{Student_Name}}</b>,</p><p>Congratulations on completing <b>{{Course_Name}}</b>! Your certificate will be issued shortly.</p><p>Team Nishlab Creations</p>'],
  ['Certificate Issue','Certificate','Certificate delivery with download link','Your Nishlab certificate','<p>Hi <b>{{Student_Name}}</b>,</p><p>Your certificate for <b>{{Course_Name}}</b> is ready: {{Certificate_Link}}</p>'],
  ['Workshop Invitation','WhatsApp','Invite for free/paid workshop','','Hi {{Student_Name}}, you are invited to the Nishlab Creations CAD workshop. Seats are limited. Reply YES to reserve your seat.'],
  ['Placement Update','Email','Job and internship opportunities','New openings for Nishlab students','<p>Hi {{Student_Name}},</p><p>New job and internship opportunities are available for our students. Reply to this email to share your updated resume.</p><p>Team Nishlab Creations</p>'],
  ['Fee Reminder','SMS','Balance fee reminder','','Hi {{Student_Name}}, your balance fee of {{Balance_Amount}} for {{Course_Name}} is pending. Please pay via UPI. - Nishlab Creations'],
  ['Invoice','Invoice','Standard fee invoice','Invoice for {{Course_Name}}','<p>Invoice for <b>{{Student_Name}}</b> – {{Course_Name}}. Total {{Course_Fee}}, paid {{Amount_Paid}}, balance {{Balance_Amount}}.</p>']
 ].map((t,i)=>({id:'T'+(i+1),name:t[0],type:t[1],desc:t[2],subject:t[3],body:t[4],active:true}));
 return{v:1,leads,enq,fus,stu,pay,adm,camps,tpls,
  users:[{name:'Nishad Saifi',role:'Admin',status:'Active'},{name:'Tanvi Verma',role:'Counsellor',status:'Active'},{name:'Srushti Tiwari',role:'Counsellor',status:'Active'},{name:'Trainer',role:'Trainer',status:'Active'},{name:'Accounts',role:'Finance',status:'Active'},{name:'LMS Coordinator',role:'LMS Admin',status:'Active'}],
  settings:{org:{name:'Nishlab Creations',tag:'LEARN. CREATE. GET HIRED.',email:'nishad@nishlabcreations.com',phone:'+91 84240 99617',web:'https://nishlabcreations.online',loc:'Mumbai, Maharashtra',type:'Training & EdTech'},
   prefs:{date:'DD MMM YYYY',time:'12h',theme:'light',emailN:true,waN:true,smsN:false,browserN:false},
   auto:{enquiry:true,followup:true,admission:true,receipt:true,batch:true,cert:false},
   integ:{google:false,drive:false,calendar:false,meet:false,razorpay:false,whatsapp:false}}};
}
const Store={
 d:null,
 load(){try{const s=localStorage.getItem(KEY);if(s){this.d=JSON.parse(s);return}}catch(e){}this.d=seed();this.save()},
 save(){try{const x=window.NL_LIVE?Object.assign({},this.d,{leads:[],fus:[],enq:[],staff:[]}):this.d;localStorage.setItem(KEY,JSON.stringify(x))}catch(e){}},
 reset(){try{localStorage.removeItem(KEY)}catch(e){}this.d=seed();this.save()},
 nextId(prefix,arr,start){let m=start;arr.forEach(x=>{const n=parseInt(String(x.id).replace(/\D/g,''),10);if(n>m)m=n});return prefix+(m+1)}
};
window.NL={Store,COURSES,SOURCES,STAFF,ini,at,DAY,pick};
Store.load();(Store.d.staff||[]).forEach(s=>{if(!STAFF.includes(s))STAFF.push(s)});
})();
