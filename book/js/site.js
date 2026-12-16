(function(){
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const key=c=>c==='#000000'?'#B9A069':c;
const svg=c=>{const d=SYM[key(c)];return '<svg viewBox="'+d[0]+'" aria-hidden="true">'+d[1]+'</svg>'};
let cur=0;
// Light-Housing House symbols (from the Light-Housing page), drawn in the House colour (16 Dec, Nava)
const LHS={"freedom":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-28-24C-6-24 0-12 0 0S-6 24-28 24M28-24C6-24 0-12 0 0S6 24 28 24\"/><g fill=\"currentColor\"><circle cx=\"-28\" cy=\"-24\" r=\"4.5\"/><circle cx=\"-28\" cy=\"24\" r=\"4.5\"/><circle cx=\"28\" cy=\"-24\" r=\"4.5\"/><circle cx=\"28\" cy=\"24\" r=\"4.5\"/></g></g>","wisdom":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"currentColor\" r=\"11\"/><circle cy=\"-23\" r=\"10\"/><circle cy=\"23\" r=\"10\"/><circle cx=\"-23\" r=\"10\"/><circle cx=\"23\" r=\"10\"/></g>","groove":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"currentColor\" cy=\"-18\" r=\"13\"/><path d=\"M-26 0L-12 12L-28 28H28L12 12L26 0\"/></g>","plenty":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" d=\"M0-34C3-10 10-3 34 0C10 3 3 10 0 34C-3 10-10 3-34 0C-10-3-3-10 0-34Z\"/></g>","wonder":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-2-32C20-32 32-16 30 2S12 30-6 28S-30 10-26-6S-6-24 8-14S18 8 6 12\"/><circle fill=\"currentColor\" cx=\"-2\" cy=\"4\" r=\"9\"/></g>","truth":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0-36V36\"/><circle r=\"18\"/><circle fill=\"currentColor\" r=\"7\"/></g>","grace":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6-34C-12-28-14-12-4-4M-6 34C12 28 14 12 4 4\"/><circle fill=\"currentColor\" r=\"10\"/></g>","reverence":"<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-30 18V8A30 30 0 0 1 30 8V18\"/><circle fill=\"currentColor\" cy=\"16\" r=\"9\"/></g>"};
const lh=h=>'<svg viewBox="-42 -42 84 84" aria-hidden="true">'+LHS[h.toLowerCase()]+'</svg>';
// Every card goes to the booking page (NAVA Book Events, 16 Dec, Nava). Live path still to be set.
const BOOK='https://claude.ai/artifact/G87YMxLg5aC1sVzbzoto3t';
// Event pages and House pages: real paths on nava.vision, artifacts in preview (16 Dec, Nava)
const LIVE=/(^|\.)nava\.vision$/.test(location.hostname);
const PV={'/events/online/disruptions':'GZpCocispSQdUizZkDWned','/events/online/thresholds':'35dBYAmj2fSW2HyzoYhJVi','/events/online/rites':'P647V5B5D4eBfZrWZbfSmb','/events':'Cwq9nXEK2zskQmgcrVDkPb','/events/in-person/catalysts':'8gPvuiReEjGPSYtW2Kmr7H','/events/in-person/anchors':'AxyH7FuSnUpn8EWAvSH4CY','/work-with-me/1-1':'YFqwkDm6ccanxQjzv8dtAC','/mirrorballing/light-housing':'2PLaXWtvPn59Pc12HStLer','/mirrorballing/constellating-life':'3TcyTVyqEnH9oQRvkRtKew'};
const pg=(base,slug,hash)=>LIVE?base+(hash?'#':'/')+slug:'https://claude.ai/artifact/'+PV[base]+'#'+slug;
const EP={dis:s=>pg('/events/online/disruptions',s,1),thr:s=>pg('/events/online/thresholds',s,1),rit:s=>pg('/events/online/rites',s.replace('rites-of-',''),1),rec:s=>pg('/events',s),cat:s=>pg('/events/in-person/catalysts',s),anc:s=>pg('/events/in-person/anchors',s)};
const bk=id=>/(^|\.)nava\.vision$/.test(location.hostname)?'/book-events?event='+id:BOOK+'#event='+id;
function tabs(){$('tabs').innerHTML=QB.map((t,i)=>'<a class="tab" href="#'+t.k+'" data-i="'+i+'"'+(i===cur?' aria-current="page"':'')+'><span class="sym'+(t.c==='#000000'?' rev':'')+'" style="color:'+key(t.c)+'">'+svg(t.c)+'</span><span class="tab-n">'+esc(t.n)+'</span></a>').join('')}
function card(o){const bu=o.x||bk(o.id);return '<article class="ev"><a class="ev-i'+(o.card?' card':'')+'" href="'+bu+'" target="_top" tabindex="-1" aria-hidden="true">'+(o.img?'<img src="'+o.img+'" alt="" loading="lazy" width="600" height="600">':'<span class="ph">Image to come</span>')+'</a><div class="ev-b"><p class="k">'+esc(o.k)+'</p><h3><a href="'+o.d+'" target="_top">'+esc(o.t)+'</a></h3><p class="ln">'+esc(o.l)+'</p>'+(o.pills?'<p class="pl">'+o.pills.map(c=>'<span>'+esc(c)+'</span>').join('')+'</p>':'')+'<p class="mt">'+esc(o.m)+'</p><div class="ev-f"><span class="pr">'+esc(o.p)+'</span><a class="bk" href="'+bu+'" target="_top">'+esc(o.b||'Book')+'</a></div></div></article>'}
function grp(h,s,items,none){return '<section class="grp"><div class="wrap"><div class="grp-h"><h2>'+esc(h)+'</h2><small>'+esc(s)+'</small></div>'+(items.length?'<div class="cards">'+items.join('')+'</div>':'<p class="none">'+esc(none||'Nothing here yet for this theme.')+'</p>')+'</div></section>'}
function ser(code,i){const S=SERIES[code],e=EV[code][i];return card({id:code.toUpperCase()+'-0'+(i+1),d:EP[code](e[2]),k:S[0]+' · '+(S[1]==='Online'?'Online':'In person'),t:e[0],l:e[1],m:S[2]+' · '+S[3]+(S[1]==='Online'?'':' · '+S[1]),p:S[4],u:S[5]+e[2],img:'tiles/'+code+'-'+(i+1)+'.webp'})}
function render(i){
 cur=i;const t=QB[i],rv=t.c==='#000000';
 document.documentElement.style.setProperty('--hc',rv?'#B9A069':t.c);
 document.title=t.n+' · Quick Book · NAVA';
 tabs();
 $('qs').className='qh-s'+(rv?' rev':'');$('qs').innerHTML=svg(t.c);
 $('qe').textContent='Quick Book · House of '+t.h;$('qt').textContent=t.n;$('ql').textContent=t.l;
 const on=['dis','thr','rit'].map(c=>ser(c,i));
 const ip=['rec','cat','anc'].map(c=>ser(c,i));
 // Tours on every theme (16 Dec, Nava): no dates yet, so Coming soon + Register your interest (EVENTS_MASTER_2027 Tour tab). No tour for the theme (By Invitation) = "Coming soon."
 const T=TOUR[i],TU=LIVE?'/tour':'https://claude.ai/artifact/Qocz7zXg974regk6UKbFZM';
 // Only this theme's tour; one card, cities as pills (16 Dec, Nava)
 const tr=[T].filter(x=>x&&!x[4]).map(x=>card({x:TU,d:TU,k:'Tour · In person',t:x[0],l:x[5],pills:x[1].split(' · ').map(c=>c==='Los Angeles'?'LA':c),m:'Dates to come',p:'Coming soon',img:x[3],b:'Register your interest'}));
 const v=VIS[i];const vi=[card({id:'VIS-0'+(i+1),d:pg('/work-with-me/1-1',v[2],1),k:'1:1 Visioning · Private',t:v[0],l:v[1],m:'Online · 3 hours · Time arranged with you',p:'US$759',u:'/work-with-me/1-1/'+v[2],img:'cards/vis-'+(i+1)+'.webp',card:1})];
 $('groups').innerHTML=grp('Online','Wednesdays',on)+grp('In person','Dancing Zen · Adelaide',ip)+grp('Tours','Mirrorballing Live',tr,'Coming soon.')+grp('1:1','Just you and NAVA',vi)+'<section class="grp"><div class="wrap"><a class="hp" href="'+pg('/mirrorballing/light-housing','house-of-'+t.h.toLowerCase())+'" target="_top"><span class="hp-s" style="color:'+key(t.c)+'">'+lh(t.h)+'</span><span class="hp-t">The House of '+esc(t.h)+'</span><span class="hp-k">Explore &rarr;</span></a><a class="hp" style="margin-top:12px" href="'+pg('/mirrorballing/constellating-life','world-of-'+t.h.toLowerCase())+'" target="_top"><span class="hp-s" style="color:'+key(t.c)+'">'+svg(t.c)+'</span><span class="hp-t">The World of '+esc(t.h)+'</span><span class="hp-k">Explore &rarr;</span></a></div></section>';
 $('qc').innerHTML='';
 try{history.replaceState(null,'','#'+t.k)}catch(e){}
}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(b){e.preventDefault();render(+b.dataset.i);window.scrollTo({top:0,behavior:'smooth'})}});
const go=()=>{const m=location.pathname.match(/\/book\/([a-z]+)/),h=location.hash.slice(1)||(m&&m[1]);const k=QB.findIndex(t=>t.k===h);return k<0?0:k};
render(go());
window.addEventListener('hashchange',()=>{const k=go();if(k!==cur)render(k)});
})();
