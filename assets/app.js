/* App shell + router (clean URLs via History API) */
(function(){
const {ic,esc,toast,modal,close}=UI;const S=NL.Store;
const NAV=[['','CRM Dashboard','home'],['leads','Leads','users'],['enquiries','Enquiries','chat'],['follow-ups','Follow-ups','clock'],['admissions','Admissions','file'],['students','Students','grad'],['payments','Payments','card'],['campaigns','Campaigns','send'],['reports','Reports','chart'],['templates','Templates','file'],['settings','Settings','gear']];
const LMS='https://lms.nishlabcreations.online/';
const COMPASS='<svg viewBox="0 0 48 48" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="7" r="3"/><path d="M24 10L10 44M24 10l14 34M16 30h16"/><path d="M33 22l3-5"/></svg>';
window.PAGES={};
window.go=function(path,replace){path=(window.BASE||'')+'/'+path.replace(/^\/+/,'');if(location.pathname!==path)history[replace?'replaceState':'pushState']({},'',path);route()};
function routeInfo(){let p=location.pathname;if(window.BASE&&p.indexOf(window.BASE)===0)p=p.slice(window.BASE.length);p=p.replace(/\/index\.html$/,'/').replace(/\/+$/,'')||'/';p=p.replace(/\.html$/,'');const seg=p.split('/').filter(Boolean);return seg}
function shell(){
 document.body.innerHTML='<div class="app"><aside class="side" id="side"><div class="brand">'+COMPASS+'<b>NISHLAB</b><span>CREATIONS</span><small>LEARN. CREATE. GET HIRED.</small></div><nav class="nav" id="nav"></nav></aside><div class="sbk" id="sbk"></div><div class="main"><div class="demo" id="demo">Demo mode · sample data stored in this browser only · <a href="#" id="rst">Reset demo data</a></div><header class="top"><button class="burger" id="bg" aria-label="Menu">'+ic('menu')+'</button><div><span class="ttl">CRM</span> <span class="sub">Customer Relationship Management</span></div><div class="search"><span>'+ic('search')+'</span><input id="gs" placeholder="Search leads, students, phone, email…" autocomplete="off"><div class="sres" id="sres"></div></div><button class="iconbtn" id="bell" aria-label="Notifications">'+ic('bell')+'<span class="dot" id="bdot"></span></button><div class="user" id="usr"><span class="av">NA</span><div><b>Nishad Saifi</b><small>CRM Admin</small></div><div class="menu" id="umenu"><a href="/settings">Settings</a><button id="thm">Toggle dark theme</button><button id="rst2">Reset demo data</button><button id="lgo">Log out</button><a href="'+LMS+'" target="_blank" rel="noopener">Open LMS ↗</a></div></div></header><main class="page" id="pg"></main></div></div>';
 document.getElementById('nav').innerHTML=NAV.map(n=>'<a href="/'+n[0]+'" data-r="'+n[0]+'">'+ic(n[2])+n[1]+'</a>').join('')+'<h6>LMS Quick Access</h6>'+[['Courses','book','courses'],['Batches','layers','batches'],['Classes','video','classes']].map(x=>'<a class="ext" href="'+LMS+x[2]+'" target="_blank" rel="noopener">'+ic(x[1])+x[0]+ic('ext','x')+'</a>').join('');
 const side=document.getElementById('side'),sbk=document.getElementById('sbk');
 const tog=o=>{side.classList.toggle('open',o);sbk.classList.toggle('open',o)};
 document.getElementById('bg').onclick=()=>tog(true);sbk.onclick=()=>tog(false);
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="/"]');
  if(a&&!a.target&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0){e.preventDefault();tog(false);go(a.getAttribute('href'));return}
  const u=document.getElementById('usr');const m=document.getElementById('umenu');
  if(u&&u.contains(e.target)&&!e.target.closest('#umenu a,#umenu button'))m.classList.toggle('show');else if(m)m.classList.remove('show');
  if(!e.target.closest('.search'))document.getElementById('sres').style.display='none';
 });
 const reset=e=>{e.preventDefault();if(confirm('Reset all demo data to the original sample?')){S.reset();route();toast('Demo data reset')}};
 document.getElementById('rst').onclick=reset;document.getElementById('rst2').onclick=reset;document.getElementById('lgo').onclick=()=>window.NLAuth&&NLAuth.logout();if(window.NL_LIVE){const dm=document.getElementById('demo');dm.innerHTML='Logged in · leads are a live <b>read-only copy</b> from the old CRM, kept in memory only · changes are not saved back';document.getElementById('rst2').remove()}
 document.getElementById('thm').onclick=()=>{const p=S.d.settings.prefs;p.theme=p.theme==='dark'?'light':'dark';S.save();applyTheme()};
 document.getElementById('bell').onclick=()=>go('follow-ups');
 const gs=document.getElementById('gs'),sr=document.getElementById('sres');
 gs.addEventListener('input',()=>{const q=gs.value.trim().toLowerCase();if(q.length<2){sr.style.display='none';return}
  const L=S.d.leads.filter(l=>(l.name+l.phone+l.email+l.course).toLowerCase().includes(q)).slice(0,6).map(l=>['/leads?q='+encodeURIComponent(l.name),l.name,'Lead · '+l.course]);
  const T=S.d.stu.filter(s=>(s.name+s.id+s.phone+s.email).toLowerCase().includes(q)).slice(0,5).map(s=>['/students?q='+encodeURIComponent(s.name),s.name,'Student '+s.id+' · '+s.course]);
  const all=L.concat(T);sr.innerHTML=all.length?all.map(r=>'<a href="'+r[0]+'"><span class="mini">'+esc(NL.ini(r[1]))+'</span><div><b>'+esc(r[1])+'</b><br><small>'+esc(r[2])+'</small></div></a>').join(''):'<div class="empty">No matches</div>';sr.style.display='block'});
 gs.addEventListener('keydown',e=>{if(e.key==='Escape'){sr.style.display='none'}});
}
function applyTheme(){document.documentElement.dataset.theme=S.d.settings.prefs.theme==='dark'?'dark':''}
window.applyTheme=applyTheme;
function badge(){const now=Date.now();const n=S.d.fus.filter(f=>!f.done&&new Date(f.due).getTime()<now).length;const b=document.getElementById('bdot');if(b){b.textContent=n>99?'99+':n;b.style.display=n?'grid':'none'}}
function route(){
 const seg=routeInfo();let name=seg[0]||'';let sub=seg[1]||'';
 if(name==='index.html'||name==='crm')name='';
 const key=name+(sub?'/'+sub:'');
 const pg=PAGES[key]||PAGES[name];
 const old=document.getElementById('pg');const root=old.cloneNode(false);old.replaceWith(root);
 document.querySelectorAll('#nav a[data-r]').forEach(a=>a.classList.toggle('on',a.dataset.r===name));
 close();
 if(!pg){root.innerHTML='<div class="card empty"><h2>Page not found</h2><p>That page does not exist.</p><a class="btn pri" href="/">Back to dashboard</a></div>';badge();return}
 document.title=(pg.title||'CRM')+' · Nishlab CRM';
 root.innerHTML='';root.onclick=null;root.oninput=null;root.onchange=null;
 try{pg.render(root,sub)}catch(err){console.error(err);root.innerHTML='<div class="card"><h3>Something went wrong</h3><pre>'+esc(err.stack||err)+'</pre></div>'}
 window.scrollTo(0,0);badge();
}
window.route=route;
/* generic list binding */
window.bindList=function(root,st,draw){
 root.addEventListener('input',e=>{const f=e.target.dataset&&e.target.dataset.f;if(f&&e.target.tagName==='INPUT'&&e.target.type!=='checkbox'){st[f]=e.target.value;st.page=1;draw()}});
 root.addEventListener('change',e=>{const t=e.target;if(t.dataset.f&&t.tagName==='SELECT'){st[t.dataset.f]=t.value;st.page=1;draw()}if(t.hasAttribute('data-rows')){st.rows=+t.value;st.page=1;draw()}});
 root.addEventListener('click',e=>{const p=e.target.closest('[data-pg]');if(p&&!p.disabled){st.page=+p.dataset.pg;draw();return}if(e.target.closest('[data-reset]')){Object.keys(st.def).forEach(k=>st[k]=st.def[k]);st.page=1;root.querySelectorAll('[data-f]').forEach(el=>{el.value=st.def[el.dataset.f]||''});draw()}});
};
window.opts=(arr,all,sel)=>(all?'<option value="">'+all+'</option>':'')+arr.map(a=>'<option '+(a===sel?'selected':'')+'>'+esc(a)+'</option>').join('');
window.kpi=(ico,col,val,label,extra)=>'<div class="kpi"><div class="ic c-'+col+'">'+ic(ico)+'</div><div><b>'+val+'</b><span>'+label+'</span>'+(extra||'')+'</div></div>';
window.head=(t,sub,acts)=>'<div class="ph"><div><h1>'+t+'</h1><p>'+sub+'</p></div><div class="acts">'+(acts||'')+'</div></div>';
window.addEventListener('popstate',route);
window.startApp=function(){applyTheme();shell();route()};
})();
