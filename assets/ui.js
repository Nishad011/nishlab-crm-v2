/* UI helpers, icons, charts */
(function(){
const P={
 home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
 users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><path d="M16 4.5a3.5 3.5 0 010 7M18 14c2.2.7 3.5 2.6 3.5 5"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 grad:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
 send:'<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
 file:'<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>',
 book:'<path d="M4 4h7a3 3 0 013 3v13a2 2 0 00-2-2H4z"/><path d="M20 4h-6v14h6z"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5M3 17.5l9 5 9-5"/>',
 video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
 ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
 wa:'<path d="M3 21l1.6-5A9 9 0 1112 21a9 9 0 01-4.3-1.1z"/><path d="M9 8.5c0 3 3.5 6.5 6.5 6.5l1-1.5-2-1-1 .7a4 4 0 01-2-2l.7-1-1-2z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
 edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
 dots:'<circle cx="12" cy="5" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="12" cy="19" r="1.3"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
 download:'<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 bell:'<path d="M6 17V11a6 6 0 1112 0v6l2 2H4z"/><path d="M10 21h4"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 reset:'<path d="M20 11a8 8 0 10-2.3 6.3M20 4v7h-7"/>',
 rupee:'<path d="M7 5h10M7 9h10M7 5c6 0 7 7-1 7H7l8 7"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
 star:'<path d="M12 3l2.4 6.1L21 10l-5 4.2 1.6 6.6L12 17.3 6.4 20.8 8 14.2 3 10l6.6-.9z"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
 kanban:'<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="4" width="5" height="10" rx="1"/><rect x="17" y="4" width="4" height="13" rx="1"/>',
 trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 00-1-1H5a1 1 0 00-1 1v10a1 1 0 001 1h3"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 hour:'<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9"/>',
 award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/>',
 folder:'<path d="M3 6h6l2 2h10v11H3z"/>',
 shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
 db:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 filter:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 task:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8l1.5 1.5L14 6M9 14h6M9 18h4"/>',
 code:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4"/>',
 link:'<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1-1"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.7"/><path d="M21 16l-5-5-8 9"/>',
 hierarchy:'<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
 megaphone:'<path d="M3 10v4h4l7 4V6L7 10z"/><path d="M17 9a4 4 0 010 6"/>',
 pin:'<path d="M12 21s7-6.5 7-12a7 7 0 00-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
 msg:'<path d="M4 5h16v11H9l-5 4z"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
 sparkle:'<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>'
};
function ic(n,cls){return'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"'+(cls?' class="'+cls+'"':'')+'>'+(P[n]||'')+'</svg>'}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹ '+Math.round(n).toLocaleString('en-IN');
const inr0=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fd=(iso,y)=>{if(!iso)return'–';const d=new Date(iso);return d.getDate()+' '+MON[d.getMonth()]+(y?' '+d.getFullYear():'')};
const ft=iso=>{const d=new Date(iso);let h=d.getHours(),m=d.getMinutes(),a=h>=12?'PM':'AM';h=h%12||12;return h+':'+String(m).padStart(2,'0')+' '+a};
const fdt=iso=>iso?fd(iso)+', '+ft(iso):'–';
const sameDay=(a,b)=>{a=new Date(a);b=new Date(b);return a.toDateString()===b.toDateString()};
const slug=s=>String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-');
const clean=p=>String(p||'').replace(/[^\d]/g,'');
const wa=(p,t)=>'https://wa.me/'+(clean(p).length===10?'91'+clean(p):clean(p))+(t?'?text='+encodeURIComponent(t):'');
const pillc=s=>'<span class="pill s-'+slug(s)+'">'+esc(s)+'</span>';
const COL=['#1668ff','#17a05d','#e0a100','#7b4dff','#e5484d','#9aa6c2','#0ea5b7'];

function toast(msg){let t=document.getElementById('toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}const d=document.createElement('div');d.textContent=msg;t.appendChild(d);setTimeout(()=>d.remove(),2800)}
function modal(title,body,foot,wide){
 close();const o=document.createElement('div');o.className='ov';o.id='modal';
 o.innerHTML='<div class="mod'+(wide?' w':'')+'" role="dialog" aria-modal="true"><h2><span>'+esc(title)+'</span><button data-x aria-label="Close">×</button></h2><div id="mbody">'+body+'</div>'+(foot?'<div class="mfoot">'+foot+'</div>':'')+'</div>';
 o.addEventListener('mousedown',e=>{if(e.target===o||e.target.closest('[data-x]'))close()});document.body.appendChild(o);return o}
function close(){const m=document.getElementById('modal');if(m)m.remove()}
function csv(name,rows){const b=new Blob(['\ufeff'+rows.map(r=>r.map(v=>{v=String(v==null?'':v);return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v}).join(',')).join('\n')],{type:'text/csv'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}
function printDoc(title,html){const w=window.open('','_blank');if(!w){toast('Allow pop-ups to print / save as PDF');return}w.document.write('<!doctype html><title>'+esc(title)+'</title><style>body{font-family:Inter,Segoe UI,sans-serif;color:#0f1b3d;padding:32px;max-width:800px;margin:auto}h1{margin:0}table{width:100%;border-collapse:collapse;margin:14px 0}td,th{border:1px solid #dde3f0;padding:8px 10px;text-align:left;font-size:13px}th{background:#f2f5fb}.r{text-align:right}.hd{display:flex;justify-content:space-between;border-bottom:3px solid #0a1b5e;padding-bottom:12px;margin-bottom:18px}small{color:#5b6785}</style>'+html+'<script>setTimeout(()=>print(),300)<\/script>');w.document.close()}

/* ---- charts ---- */
function donut(items,size,center,thick){size=size||170;thick=thick||26;const r=(size-thick)/2,c=2*Math.PI*r,tot=items.reduce((a,b)=>a+b.v,0)||1;let off=0;
 let s='<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'"><g transform="rotate(-90 '+size/2+' '+size/2+')"><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="var(--line)" stroke-width="'+thick+'"/>';
 items.forEach((it,i)=>{const l=it.v/tot*c;if(l>0)s+='<circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="'+(it.c||COL[i%COL.length])+'" stroke-width="'+thick+'" stroke-dasharray="'+l+' '+(c-l)+'" stroke-dashoffset="'+(-off)+'"/>';off+=l});
 s+='</g>';if(center)s+='<text x="50%" y="46%" text-anchor="middle" font-weight="800" font-size="'+size/7+'" fill="var(--ink)">'+esc(center[0])+'</text><text x="50%" y="'+(46+size/12)+'%" text-anchor="middle" font-size="'+size/12+'" fill="var(--mut)">'+esc(center[1]||'')+'</text>';return s+'</svg>'}
function legend(items,tot,showPct){tot=tot||items.reduce((a,b)=>a+b.v,0)||1;return'<div class="lg">'+items.map((it,i)=>'<div><i style="background:'+(it.c||COL[i%COL.length])+'"></i>'+esc(it.l)+'<b>'+(showPct===false?it.v:Math.round(it.v/tot*100)+'%')+'</b></div>').join('')+'</div>'}
function line(vals,labels,o){o=o||{};const W=o.w||460,H=o.h||200,pl=44,pb=26,pt=12,pr=12;const mx=o.max||Math.max.apply(null,vals.concat([1]))*1.1;const x=i=>pl+(vals.length<2?0:i*(W-pl-pr)/(vals.length-1)),y=v=>pt+(H-pt-pb)*(1-v/mx);
 let s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="display:block">';for(let k=0;k<=4;k++){const v=mx*k/4,yy=y(v);s+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+yy+'" y2="'+yy+'" stroke="var(--line)"/><text x="'+(pl-6)+'" y="'+(yy+4)+'" text-anchor="end" font-size="10.5" fill="var(--mut)">'+esc(o.fmt?o.fmt(v):Math.round(v))+'</text>'}
 const pts=vals.map((v,i)=>x(i)+','+y(v)).join(' ');if(o.area)s+='<polygon points="'+pl+','+y(0)+' '+pts+' '+x(vals.length-1)+','+y(0)+'" fill="'+(o.color||'#1668ff')+'" opacity=".15"/>';
 s+='<polyline points="'+pts+'" fill="none" stroke="'+(o.color||'#1668ff')+'" stroke-width="2.5" stroke-linejoin="round"/>';vals.forEach((v,i)=>{s+='<circle cx="'+x(i)+'" cy="'+y(v)+'" r="3.5" fill="var(--card)" stroke="'+(o.color||'#1668ff')+'" stroke-width="2"><title>'+esc(labels[i])+': '+esc(o.fmt?o.fmt(v):v)+'</title></circle>'});
 labels.forEach((l,i)=>{if(labels.length<9||i%Math.ceil(labels.length/7)===0)s+='<text x="'+x(i)+'" y="'+(H-8)+'" text-anchor="middle" font-size="10.5" fill="var(--mut)">'+esc(l)+'</text>'});return s+'</svg>'}
function combo(bars,ln,labels,o){o=o||{};const W=o.w||520,H=o.h||230,pl=40,pr=48,pb=26,pt=14;const mb=Math.max.apply(null,bars.concat([1]))*1.15,ml=Math.max.apply(null,ln.concat([1]))*1.15;const n=bars.length,bw=(W-pl-pr)/n,y1=v=>pt+(H-pt-pb)*(1-v/mb),y2=v=>pt+(H-pt-pb)*(1-v/ml);
 let s='<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="display:block">';for(let k=0;k<=5;k++){const yy=pt+(H-pt-pb)*k/5;s+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+yy+'" y2="'+yy+'" stroke="var(--line)"/><text x="'+(pl-6)+'" y="'+(yy+4)+'" text-anchor="end" font-size="10.5" fill="var(--mut)">'+Math.round(mb*(1-k/5))+'</text><text x="'+(W-pr+6)+'" y="'+(yy+4)+'" font-size="10.5" fill="var(--mut)">'+(o.fmt2?o.fmt2(ml*(1-k/5)):Math.round(ml*(1-k/5)))+'</text>'}
 bars.forEach((v,i)=>{s+='<rect x="'+(pl+i*bw+bw*.2)+'" y="'+y1(v)+'" width="'+bw*.6+'" height="'+(H-pb-y1(v))+'" rx="3" fill="#1668ff"><title>'+esc(labels[i])+': '+v+'</title></rect><text x="'+(pl+i*bw+bw/2)+'" y="'+(H-8)+'" text-anchor="middle" font-size="10.5" fill="var(--mut)">'+esc(labels[i])+'</text>'});
 const pts=ln.map((v,i)=>(pl+i*bw+bw/2)+','+y2(v)).join(' ');s+='<polyline points="'+pts+'" fill="none" stroke="#17a05d" stroke-width="2.5"/>';ln.forEach((v,i)=>s+='<circle cx="'+(pl+i*bw+bw/2)+'" cy="'+y2(v)+'" r="3.5" fill="var(--card)" stroke="#17a05d" stroke-width="2"><title>'+esc(o.fmt2?o.fmt2(v):v)+'</title></circle>');return s+'</svg>'}
function hbars(items,max){max=max||Math.max.apply(null,items.map(i=>i.v).concat([1]));return'<div style="display:grid;gap:11px">'+items.map((it,i)=>'<div style="display:grid;grid-template-columns:130px 1fr 34px;gap:10px;align-items:center;font-size:13px"><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">'+esc(it.l)+'</span><div class="bar" style="height:10px"><i style="width:'+it.v/max*100+'%;background:'+(it.c||COL[i%COL.length])+'"></i></div><b>'+it.v+'</b></div>').join('')+'</div>'}
function funnelH(rows){const cols=['#1668ff','#2c7dff','#4c8cff','#8fb7ff','#c3d8ff'];const mx=rows[0].v||1;
 return'<div class="funnel"><div class="fs">'+rows.map((r,i)=>'<div style="width:'+(100-i*(60/Math.max(rows.length-1,1)))+'%;background:'+cols[i%5]+';--c:'+(i<rows.length-1?'10px':'0px')+'"></div>').join('')+'</div><div class="fl">'+rows.map(r=>'<div><b>'+r.v+'</b><span>'+esc(r.l)+'</span></div>').join('')+'</div></div>'}
/* table + pager */
function pager(st,total,key){const pages=Math.max(1,Math.ceil(total/st.rows));if(st.page>pages)st.page=pages;const p=st.page;let nums=[];const add=n=>{if(!nums.includes(n)&&n>=1&&n<=pages)nums.push(n)};[1,2,3,4,5].forEach(add);if(p>5)add(p);add(pages);nums.sort((a,b)=>a-b);
 let h='<div class="pg"><span>Showing '+(total?(p-1)*st.rows+1:0)+'–'+Math.min(total,p*st.rows)+' of '+total+' '+key+'</span><div class="pn"><button data-pg="'+(p-1)+'" '+(p<=1?'disabled':'')+'>‹</button>';let prev=0;nums.forEach(n=>{if(n-prev>1)h+='<span>…</span>';h+='<button data-pg="'+n+'" class="'+(n===p?'on':'')+'">'+n+'</button>';prev=n});
 return h+'<button data-pg="'+(p+1)+'" '+(p>=pages?'disabled':'')+'>›</button></div><span>Rows per page: <select data-rows>'+[10,25,50].map(n=>'<option '+(st.rows===n?'selected':'')+'>'+n+'</option>').join('')+'</select></span></div>'}
function avatar(n){return'<span class="mini">'+esc(window.NL.ini(n))+'</span>'}
window.UI={ic,esc,inr,inr0,fd,ft,fdt,sameDay,slug,clean,wa,pillc,COL,toast,modal,close,csv,printDoc,donut,legend,line,combo,hbars,funnelH,pager,avatar,MON};
})();
