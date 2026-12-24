/* Login gate + live leads from Firestore (project nishlab-lms). Nothing sensitive is stored in this repo. */
(function(){
const CFG={apiKey:"AIzaSyANtAy5s9-IfcUzg1YnZZ4-xVtfpwpXCHw",authDomain:"nishlab-lms.firebaseapp.com",projectId:"nishlab-lms",storageBucket:"nishlab-lms.firebasestorage.app",messagingSenderId:"736583316168",appId:"1:736583316168:web:a3ed7df97e51ae0122ebfd"};
const B=window.BASE||'';
const SDK=['firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js'].map(f=>'https://www.gstatic.com/firebasejs/10.7.1/'+f);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function load(u){return new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('Could not load '+u));document.head.appendChild(s)})}
function screen(msg,form){document.body.innerHTML='<div class="lg"><div class="lgc"><svg viewBox="0 0 48 48" width="44" height="44"><rect width="48" height="48" rx="10" fill="#0a1b5e"/><path d="M24 8L12 40M24 8l12 32M17 28h14" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg><h1>NISHLAB CRM</h1><p class="lgs">Team login</p>'+(form?'<form id="lgf" autocomplete="on"><label>Email</label><input id="lge" type="email" required autocomplete="username"><label>Password</label><input id="lgp" type="password" required autocomplete="current-password"><button class="btn pri block" id="lgb" type="submit">Log in</button><a href="#" id="lgr" class="lgl">Forgot password?</a></form>':'')+'<div class="lgm" id="lgm">'+(msg||'')+'</div></div></div>'}
async function boot(){
 screen('Loading…',false);
 try{for(const u of SDK)await load(u)}catch(e){screen('Could not reach Firebase. Check your internet and reload.',false);return}
 firebase.initializeApp(CFG);const auth=firebase.auth();const db=firebase.firestore();window.NLAuth={logout:()=>auth.signOut().then(()=>location.reload())};
 let started=false;
 auth.onAuthStateChanged(async u=>{
  if(!u){started=false;showLogin();return}
  if(started)return;started=true;screen('Checking access…',false);
  try{
   const me=await db.collection('users').doc(u.uid).get();const m=me.exists?me.data():{};
   if(m.role!=='admin'||m.isApproved===false){screen('This CRM is for admins only.<br>Logged in as <b>'+esc(u.email)+'</b> · role in database: <b>'+esc(m.role||'none')+'</b>'+(me.exists?'':' (no user record found)')+'<br>Log out and use your admin login.<br><a href="#" id="lgo2" class="lgl">Log out</a>',false);document.getElementById('lgo2').onclick=e=>{e.preventDefault();NLAuth.logout()};return}
   screen('Loading leads…',false);var tm=setTimeout(function(){var e=document.getElementById('lgm');if(e&&/Loading/.test(document.body.innerText))e.innerHTML='Still loading… Firebase may be blocked by an ad-blocker, VPN or network. Try another network or turn the blocker off for this site.'},15000);
   const us=await db.collection('users').get();const names={};us.docs.forEach(d=>names[d.id]=d.data().name||'');
   const ls=await db.collection('leads').get();
   const arr=ls.docs.map(d=>{const x=d.data(),t=v=>v&&v.toDate?v.toDate().toISOString():(v||'');return{phone:String(d.id).replace(/\D/g,''),name:x.name||'',course:x.course||'',stage:x.stage||'new',source:x.source||'',assignee:names[x.assignedTo]||'',email:x.email||'',city:x.city||'',created:t(x.createdAt),updated:t(x.updatedAt),next:t(x.nextFollowUp),note:x.lastNote||'',contacts:x.contactCount||0}}).filter(l=>l.course!=='Intern / Counsellor applicant');
   clearTimeout(tm);window.NL_LIVE=true;importV1(arr,true);NL.Store.save();document.body.innerHTML='';startApp();
  }catch(e){try{clearTimeout(tm)}catch(x){}console.error('NL load error',e);started=false;screen('Could not load data: '+esc(e.code||e.message)+'<br><a href="#" id="lgo2" class="lgl">Log out</a>',false);const l=document.getElementById('lgo2');if(l)l.onclick=ev=>{ev.preventDefault();NLAuth.logout()}}
 });
 function showLogin(){screen('',true);const f=document.getElementById('lgf'),m=document.getElementById('lgm');
  f.onsubmit=async e=>{e.preventDefault();m.textContent='';const b=document.getElementById('lgb');b.disabled=true;b.textContent='Logging in…';
   try{await auth.signInWithEmailAndPassword(document.getElementById('lge').value.trim(),document.getElementById('lgp').value)}catch(er){b.disabled=false;b.textContent='Log in';m.textContent=/invalid|wrong|user-not-found|credential/.test(er.code||'')?'Wrong email or password.':(/too-many/.test(er.code||'')?'Too many attempts. Try again later.':'Login failed: '+(er.code||er.message))}};
  document.getElementById('lgr').onclick=async e=>{e.preventDefault();const v=document.getElementById('lge').value.trim();if(!v){m.textContent='Enter your email first.';return}try{await auth.sendPasswordResetEmail(v);m.textContent='Password reset email sent.'}catch(er){m.textContent='Could not send reset email.'}}}
}
window.NLAuthBoot=boot;
})();
