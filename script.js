const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
// labelled placeholder when an image file is missing
$$('img').forEach(i=>{const f=()=>{const p=i.closest('.ph,.logo');if(p){p.classList.add('noimg');i.remove()}};
  if(i.complete&&!i.naturalWidth)f();else i.addEventListener('error',f)});
$('#yr').textContent=new Date().getFullYear();
$('#menu').onclick=e=>{const o=$('#nav').classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o)};
// counting numbers, start on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  const el=e.target,n=+el.dataset.count;let t0;
  const step=t=>{t0??=t;const k=Math.min((t-t0)/1600,1);el.textContent=Math.round(n*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step)}),{threshold:.6});
$$('[data-count]').forEach(e=>io.observe(e));
// click a license to enlarge
$$('.doc').forEach(d=>d.onclick=()=>{const i=d.querySelector('img');if(!i)return;const z=document.createElement('div');z.id='zoom';z.append(i.cloneNode());z.onclick=()=>z.remove();document.body.append(z)});
// language (Google Translate; works on the live website)
const m=document.cookie.match(/googtrans=\/en\/([\w-]+)/),cur=m?m[1]:'en';
$('#lang').value=cur;
$('#lang').onchange=e=>{const v=e.target.value,h=location.hostname,base=h.replace(/^www\./,'');
  const val=v==='en'?';expires=Thu, 01 Jan 1970 00:00:00 GMT':'';
  const c='googtrans='+(v==='en'?'':'/en/'+v)+';path=/'+val;
  document.cookie=c;if(base.includes('.'))document.cookie=c+';domain=.'+base;location.reload()};
if(cur!=='en'){window.gtInit=()=>new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},'gt');
  const s=document.createElement('script');s.src='https://translate.google.com/translate_a/element.js?cb=gtInit';document.body.append(s)}
// product search and add-to-query
const q=$('#search');
if(q){q.oninput=()=>{const v=q.value.trim().toLowerCase();let any=false;
  $$('.plist li').forEach(li=>{li.hidden=!li.textContent.toLowerCase().includes(v);if(!li.hidden)any=true});
  $$('.brand,.group').forEach(g=>g.hidden=!g.querySelector('li:not([hidden])'));$('#none').hidden=any};
  $$('[data-p]').forEach(b=>b.onclick=()=>{const t=$('textarea'),h=b.closest('.brand');
    const line='Please quote: '+(h?h.querySelector('h3').textContent+' - ':'')+b.dataset.p;
    if(!t.value.includes(line))t.value+=(t.value?'\n':'')+line;$('#ask').scrollIntoView()})}
// query form -> email
const form=$('#query');
if(form)form.onsubmit=async e=>{e.preventDefault();const st=$('#status'),btn=form.querySelector('[type=submit]'),data=new FormData(form);
  btn.disabled=true;st.textContent='Sending...';
  try{const r=await fetch(form.action.replace('formsubmit.co/','formsubmit.co/ajax/'),{method:'POST',headers:{Accept:'application/json'},body:data});
    const j=await r.json();if(!r.ok||String(j.success)!=='true')throw 0;
    form.hidden=true;$('#thanks').hidden=false;$('#thanks').focus()}
  catch{const body=[...data].filter(([k])=>k[0]!=='_').map(([k,v])=>k+': '+v).join('\n');
    st.innerHTML='Sorry, your query was not sent. <a>Send it by email instead</a>.';
    st.querySelector('a').href='mailto:info@astrochempharma.com?subject=Website%20query&body='+encodeURIComponent(body);btn.disabled=false}};
