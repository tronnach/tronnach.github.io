(function runPortfolioSite(){
'use strict';
const root=document.body.dataset.root || './';
const disk=location.protocol==='file:';
const element=document.getElementById('app');
const esc=(x='')=>String(x??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const route=(id='home')=>root+(id==='home'?'':(['projects','about','resume'].includes(id)?id:'projects/'+encodeURIComponent(id))+'/')+(disk?'index.html':'');
const rawAsset=(path='')=>window.savedMedia?.[path]??(/^(?:blob:|data:(?:image|video|application\/pdf)|https:\/\/)/.test(path)?path:root+path);
const asset=path=>esc(rawAsset(path));
const lineText=x=>esc(x).replace(/\n/g,'<br>');
const paragraphs=x=>(x||'').split(/\n\n+/).filter(Boolean).map(p=>`<p>${lineText(p)}</p>`).join('');
const icon=(name,size=20)=>`<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${({
 mail:'<rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 linkedin:'<path fill="currentColor" stroke="none" d="M3.5 2A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2zM5 9h3v10H5zm1.5-4.8a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM10.1 9h2.9v1.4a3.5 3.5 0 0 1 3-1.65c3.1 0 3.6 2 3.6 4.7V19h-3.1v-4.85c0-1.15-.02-2.65-1.6-2.65-1.65 0-1.75 1.26-1.75 2.55V19H10.1z" fill-rule="evenodd"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>', menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 next:'<path d="m9 5 7 7-7 7"/>',prev:'<path d="m15 5-7 7 7 7"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/>',
 code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
 file:'<path d="M5 2h9l5 5v15H5z"/><path d="M14 2v6h5M9 12h6m-6 4h6"/>',
 plus:'<path d="M5 12h14m-7-7v14"/>',
 photo:'<path d="M8 6l1.5-3h5L16 6h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><circle cx="12" cy="12.6" r="4"/>',
 zoom:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6m-3-3v6"/>',
 search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
 play:'<path d="M7 4v16l13-8z" fill="currentColor"/>',
})[name]||''}</svg>`;
const choose=(v,options,defaultValue)=>options.includes(v)?v:defaultValue;
function setTheme(t){
 const st=document.documentElement.style;
 for(const k of ['page','paper','ink','soft','dark'])if(/^#[\da-f]{6}$/i.test(t[k]))st.setProperty('--'+k,t[k]);
 for(const k of ['title','body'])st.setProperty('--'+k+'-face','"'+choose(t[k],['DM Sans','Montserrat','Georgia','Arial'],'DM Sans')+'", Arial, sans-serif');
 st.setProperty('--spacing',Math.max(.7,Math.min(1.4,+t.spacing||1)));
 st.setProperty('--shade',Math.max(.32,Math.min(.84,t.shade/100)));
 st.setProperty('--monochrome',t.mono?'1':'0');
}
const formatCode=(src,matlab)=>{
 const syntax=matlab?/(%[^\n]*)|('[^'\n]*?')|\b(for|end|function|if|else|elseif|while|case|break|continue|clear|clc|close|zeros|disp|cosd|sind|cell|diag|ones|size|fprintf)\b|(\b\d+(?:\.\d+)?\b)/g:/(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:[^"\\]|\\.)*"|'[^'\n]*?')|(#include|#define|\b(?:int|unsigned|long|void|bool|if|else|for|while|const|byte|return|true|false|HIGH|LOW|OUTPUT|INPUT|Servo|NewPing)\b)|(\b\d+(?:\.\d+)?\b)/g;
 let result='',pos=0;
 for(const m of src.matchAll(syntax)){
  result+=esc(src.slice(pos,m.index))+`<span class="token-${m[1]?'comment':m[2]?'string':m[3]?'keyword':'number'}">${esc(m[0])}</span>`;
  pos=m.index+m[0].length;
 }
 return result+esc(src.slice(pos));
};
let oldEvents;
function mount(data,page=document.body.dataset.page||'home',goTo=null){
 if(oldEvents)oldEvents.abort();
 data={...data,gallery:data.gallery.filter(im=>im.src),projects:data.projects.map(p=>({...p,sections:p.sections.map(s=>({...s,images:s.images.filter(im=>im.src)}))}))};
 oldEvents=new AbortController();
 const listen=(el,evt,cb,opts={})=>{if(el)el.addEventListener(evt,cb,{...opts,signal:oldEvents.signal})};
 const q=s=>element.querySelector(s),all=s=>Array.from(element.querySelectorAll(s));
 const link=(id,label,cls='',extra='')=>`<a href="${esc(route(id))}" data-page="${esc(id)}" class="${cls}" ${extra}>${label}</a>`;
 setTheme(data.theme);
 const openProjects=data.projects.filter(p=>p.summary||p.sections.some(s=>s.body||s.heading||s.images?.length||s.video||s.code)||p.cover||p.report);
 const alphabetical=[...data.projects].sort((a,b)=>a.title.trim().localeCompare(b.title.trim(),'en',{numeric:true,sensitivity:'base'}));
 const project=id=>openProjects.find(p=>p.id===id);
 const current=project(page);
 const mainPage=current?'projects':page;
 const allProjects=link('projects',icon('grid',17)+'View all projects','text-link all-link');
 const mail=`<a class="text-link" href="mailto:${esc(data.email)}">${icon('mail',20)}${esc(data.email)}</a>`;
 const linkedin=/^https:\/\/(?:www\.)?linkedin\.com\//i.test(data.linkedin)?`<a class="text-link" href="${esc(data.linkedin)}" target="_blank" rel="noopener noreferrer">${icon('linkedin',20)}LinkedIn</a>`:'';
 const scholar=/^https:\/\/scholar\.google\.com\//i.test(data.scholar||'')?`<a class="text-link" href="${esc(data.scholar)}" target="_blank" rel="noopener noreferrer">${icon('file',18)}Google Scholar</a>`:'';
 const contacts=`<div class="contact-links">${mail}${linkedin}</div>`;
 const resumeDownload=data.resume?`<a class="btn primary" href="${asset(data.resume)}" download="${esc(data.name.trim().replace(/\s+/g,'-'))}-Resume.pdf">${icon('file',18)}Download résumé</a>`:'';
 const projectMenu=()=>`<div class="project-nav"><div class="project-choice">${link('projects','Projects','nav-link',mainPage==='projects'?'aria-current="true"':'')}<button type="button" class="project-trigger" aria-label="Toggle project list" aria-expanded="false" aria-controls="project-links">${icon('down',14)}</button></div><div class="project-dropdown" id="project-links" hidden>${link('projects','All Projects','dropdown-all',page==='projects'?'aria-current="page"':'')}${alphabetical.map(p=>!project(p.id)?`<span class="pending-project">${esc(p.title)} <small>(${esc(p.status||'In progress')})</small></span>`:link(p.id,esc(p.title),'dropdown-link',page===p.id?'aria-current="page"':'')).join('')}</div></div>`;
 const nav=()=>`<header class="header ${!current?'over':''}">
 <div class="container nav-inner">
 <button class="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="main-links">${icon('menu',26)}</button>
 <nav id="main-links" aria-label="Main navigation">${[['home','Home'],['projects','Projects'],['resume','Resume'],['about','About Me']].map(([id,title])=>id==='projects'?projectMenu():link(id,title,'nav-link',mainPage===id?'aria-current="page"':'')).join('')}<button class="nav-contact" data-contact>${icon('mail',17)}Contact</button></nav></div></header>`;
 const footer=()=>`<footer><div class="container"><div class="footer-top"><div class="contact-links">${mail}${linkedin}${scholar}</div></div>
 <div class="footer-base"><span>© ${new Date().getFullYear()} ${esc(data.name)}</span><div>${link('home','Home')}${link('projects','Projects')}${link('resume','Resume')}${link('about','About Me')}</div></div></div></footer>`;
 const art=(p,cls='')=>`<div class="art ${cls} crop-${esc(p.crop||'photo')}">${p.cover?`<img loading="eager" src="${asset(p.crop==="stress"?"media/displacement.png":p.cover)}" alt="${esc(p.crop==="stress"?"Displacement across the simulated vehicle shell.":p.alt)}">`:''}</div>`;
 const group=c=>['Control Systems','Mechatronics'].includes(c)?'Mechatronics/Controls':c==='Heat transfer'?'Heat Transfer':c;
 const card=p=>link(p.id,`${art(p)}<div class="card-copy"><p class="category">${esc(p.category)}</p><h3>${esc(p.title)}</h3></div>`,'project-card',`data-cat="${esc(group(p.category))}" aria-label="${esc(p.title)}"`);
 const grid=ps=>`<div class="project-grid ${ps.length===2?'pair':''}">${ps.map(card).join('')}</div>`;
 const experience=()=>`<ol class="timeline">${data.experience.map(x=>`<li><div class="xp-logo">${x.logo?`<img src="${asset(x.logo)}" alt="${esc(x.alt)}">`:''}</div><div class="xp-copy"><span class="xp-time">${esc(x.time)}</span><h3>${esc(x.role)}</h3><p>${esc(x.place)}</p></div></li>`).join('')}</ol>`;
 const bannerPhoto=data.banners?.[page]||(page==='home'?data.slides?.find(s=>s.src):null);
 const hero=()=>`<section class="hero ${page==='home'?'home-hero':'tab-hero'}" aria-label="${page==='home'?'Introduction':esc(({projects:'Projects',resume:'Resume',about:'About Me'})[page])}">
 <div class="hero-images">${bannerPhoto?.src?`<img class="hero-img current" fetchpriority="high" style="object-position:50% ${Math.min(100,Math.max(0,Number(bannerPhoto.focus??50)))}%" src="${asset(bannerPhoto.src)}" alt="" aria-hidden="true">`:''}</div>
 <div class="hero-center">${page==='home'?`<p class="hero-kicker">${esc(data.discipline)}</p>`:''}<h1>${esc(page==='home'?data.name:({projects:'Projects',resume:'Resume',about:'About Me'})[page])}</h1></div></section>`;
 const home=()=>`<section class="container featured" ${data.featured.some(project)?"":"hidden"}><div class="section-line"><h2>Featured Projects</h2>${allProjects}</div>${grid(data.featured.map(project).filter(Boolean).map(p=>p.featuredCategory?{...p,category:p.featuredCategory}:p))}</section>
 <section id="experience" class="container home-exp"><div class="section-line"><h2>Experience</h2>${link('resume',icon('file',18)+'View résumé','text-link')}</div>${experience()}</section>`;
 const listing=()=>`<section class="container standard projects-page"><div class="filter-row" role="group" aria-label="Filter projects">${['All',...new Set(data.projects.map(p=>group(p.category)))].map((v,i)=>`<button class="filter" aria-pressed="${i===0}" data-filter="${esc(v)}">${esc(v)}</button>`).join('')}</div>
 <span class="sr-only" aria-live="polite" id="filter-status"></span><div class="project-grid">${alphabetical.map(p=>project(p.id)?card(p):`<aside class="project-card" data-cat="${esc(group(p.category))}"><div class="art pending-art">${esc(p.status||'In progress')}</div><div class="card-copy"><p class="category">${esc(p.category)}</p><h3>${esc(p.title)}</h3></div></aside>`).join('')}</div></section>`;
 const pictures=[],sources=[];
 function zoomImage(im,cls='',caption=true){
  if(!im?.src)return '';
  const i=pictures.push(im)-1;
  return `<figure class="${cls}"><button type="button" class="zoom" data-zoom="${i}" aria-label="Enlarge image — ${esc(im.alt)}"><img src="${asset(im.src)}" alt="${esc(im.alt)}" loading="${cls.includes('main-picture')?'eager':'lazy'}"><span class="magnify">${icon('zoom',18)}</span></button>${caption&&!im.hideCaption&&im.alt?`<figcaption>${esc(im.alt)}</figcaption>`:''}</figure>`
 }
 const about=()=>`<div class="container standard about-page"><section class="about-lead ${data.headshot?.src?'with-headshot':''}"><div><p class="intro">${esc(data.intro)}</p>${paragraphs(data.about)}</div>${data.headshot?.src?`<figure class="profile-photo"><img src="${asset(data.headshot.src)}" alt="${esc(data.headshot.alt||data.name)}" loading="lazy"></figure>`:''}</section>
 <section class="outside"><h2>Glimpse of my life</h2><div class="personal-gallery">${data.gallery.map(im=>zoomImage(im,'',!!im.showCaption)).join('')}</div></section></div>`;
 const resume=()=>`<div class="container standard cv resume-document">
 ${data.resume?`<div class="section-line cv-download"><a class="btn" href="${asset(data.resume)}" target="_blank" rel="noopener">${icon('file',18)}Open PDF</a>${resumeDownload}</div>
 ${data.resumePreview?`<figure class="resume-sheet"><a href="${asset(data.resume)}" target="_blank" rel="noopener" aria-label="Open full résumé PDF"><img src="${asset(data.resumePreview)}" alt="${esc(data.name)} — résumé" width="1836" height="2376"></a></figure>`:`<object class="resume-pdf" data="${asset(data.resume)}" type="application/pdf"><p><a href="${asset(data.resume)}" target="_blank" rel="noopener">View résumé PDF</a></p></object>`}`:'<p>Résumé coming soon.</p>'}</div>`;
 function codeBlock(s){
  const ix=sources.push(s)-1;
  return `<details class="code"><summary>${icon('code',20)}<span class="code-title">View code</span><small>${esc(s.filename)}</small>${icon('plus',18)}</summary><div class="code-body"><div class="code-tools"><span>${esc(s.filename||'Source code')}</span><button class="copy" data-code="${ix}">${icon('copy',16)}<span>Copy</span></button><button data-save-code="${ix}">Download</button></div><pre tabindex="0"><code>${formatCode(s.code,/\.m$/i.test(s.filename))}</code></pre></div></details>`;
 }
 function video(s){
  const id=/^[A-Za-z0-9_-]{11}$/.test(s.video)?s.video:null;
  return `<div class="demo">${id?`<iframe width="640" height="360" loading="lazy" title="${esc(s.heading)} demonstration" src="https://www.youtube.com/embed/${id}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe><a href="https://www.youtube.com/watch?v=${id}" class="text-link" target="_blank" rel="noopener">${icon('play',14)}Watch on YouTube</a>`:`<video controls preload="metadata" playsinline src="${asset(s.video)}"></video>`}</div>`;
 }
 const figures=images=>images.length?`<div class="figures ${images.length===1?'solo':''} ${images.every(im=>im.compact)?'compact-figures':''}">${images.map(im=>zoomImage(im)).join('')}</div>`:'';
 const richInline=text=>esc(text).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>');
 function formattedSection(s){
  const used=new Set(),blocks=[];
  let bullets=[],index=0;
  function flush(){if(bullets.length){blocks.push('<ul class="project-points">'+bullets.join('')+'</ul>');bullets=[]}}
  for(const line of (s.body||'').split('\n')){
   if(line.startsWith('- ')){
    index++;
    const local=s.images.filter(im=>Number(im.afterBullet)===index);
    local.forEach(im=>used.add(im));
    bullets.push('<li>'+richInline(line.slice(2))+figures(local)+'</li>');
   }else{flush();if(line.trim())blocks.push('<p>'+richInline(line)+'</p>')}
  }
  flush();
  return {text:blocks.join(''),remaining:s.images.filter(im=>!used.has(im))};
 }
  const table=(rows='')=>'<div class="gridwrap" tabindex="0"><table>'+rows.split(/\r?\n/).map((r,n)=>'<tr>'+r.split('|').map((v,j)=>!n||!j?'<th scope="'+(n?'row':'col')+'">'+esc(v)+'</th>':'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</table></div>';
 const section=s=>{
  const rendered=s.formatted?formattedSection(s):{text:paragraphs(s.body),remaining:s.images||[]};
  return `<section class="story-block${s.cartMath?" cart-math":s.handwork?" truss-handwork":""}">
 <div class="${s.video?'with-demo':''}"><div class="story-text"><h2>${esc(s.heading)}</h2>${rendered.text}</div>${s.video?video(s):''}</div>
 ${s.cartMath?`<details class="cart-extra"><summary>View the handwritten derivation</summary>${figures(rendered.remaining)}</details>`:figures(rendered.remaining)}
 ${s.bom?`<div class="bae cart-extra"><details><summary>Estimated materials and costs</summary>${table(s.bom)}</details></div>`:''}
 ${s.resultsTable?`<div class="bae cart-extra truss-results">${table(s.resultsTable)}</div>`:''}
 ${s.code?codeBlock(s):''}</section>`;
 };
 function baeSection(s,i){
  if(s.layout==='spring-plan'){
   const phases=(s.body||'').trim().split(/\n\s*\n/).filter(Boolean);
   return `<section class="story-block bae spring-plan">
    <h2>${esc(s.heading)}</h2><p class="category">Spring 2027</p>
    <ol>${phases.map((phase,index)=>{
     const [title,...lines]=phase.split('\n');
     return `<li><span aria-hidden="true">${index+1}</span><div><h3>${esc(title)}</h3><p>${lineText(lines.join('\n'))}</p></div></li>`;
    }).join('')}</ol>${figures(s.images||[])}
   </section>`;
  }
  i=['problem','study','concept'].indexOf(s.layout);
  if(i<0)return section(s);

  const card=(j,k,file)=>`<article>${zoomImage(s.images[j],'',false)}<h3>${esc(s.images[j]?.alt)}</h3><strong>${k} W/m·K</strong><a download href="${asset('files/'+file+'.pdf')}">Download datasheet (PDF) ↓</a></article>`;
  const intro=paragraphs(s.body);
  return `<section class="story-block bae"><h2>${esc(s.heading)}</h2>${i===0?`<div class="problem"><div>${intro}</div><div class="partners">${s.images.map(im=>`<img src="${asset(im.src)}" alt="${esc(im.alt)}">`).join('')}</div></div>`:i===1?`
  ${intro}<h3>Engineering requirements</h3>
  ${table(s.requirements)}
  <p>We also considered solvent sensitivity, availability, lead times and flight heritage.</p>
  <h3>Selected materials</h3><p>BAE Systems selected two candidates from our shortlist for further testing.</p>
  <div class="putties">${card(0,'5.6','laird')}${card(1,'9.0','lipoly')}</div>
  <h3>Manufacturer data</h3>
  ${table(s.comparison)}
  <p>Both datasheets report values within the temperature and outgassing requirements and above the conductivity threshold. LiPOLY reports higher conductivity, but the manufacturers used different test methods. Testing both pastes in the same conditions will validate the listed data.</p>`:`
  <h3>Initial design from BAE Systems</h3>${intro}
  ${zoomImage(s.images[0],'schematic')}
  <details><summary>Bill of Materials (BOM)</summary>
  ${table(s.bom)}
  </details>
  <h3>Key design parameters</h3>
  ${table(s.parameters)}
  <h3>Operating principle</h3><ol class="heatpath">${['20 W heater','Hot block','TIM layer','Cold block','Heat sink'].map(x=>'<li>'+x+'</li>').join('')}</ol>`}</section>`;
 }
 function roboticsStory(parts){
  const trials=parts.filter(s=>s.robotTrial);
  const photos=parts.filter(s=>s.robotPhotos);
  const main=parts.filter(s=>!s.robotTrial&&!s.robotPhotos).map(section).join('');
  const runs=trials.length?`<section class="story-block robot-runs"><div class="story-text"><h2>Earlier Attempts</h2></div>
   <div class="trial-pair">${trials.map(s=>`<article><h3>${esc(s.heading)}</h3>${paragraphs(s.body)}${s.video?video(s):''}${figures(s.images)}${s.code?codeBlock(s):''}</article>`).join('')}</div></section>`:'';
  return main+runs+photos.map(s=>`<div class="robot-gallery">${section(s)}</div>`).join('');
 }
 const paperLink='<a class="btn primary" href="https://doi.org/10.1002/mame.70297" target="_blank" rel="noopener">Read the published paper</a>';
 function foamSection(s){
  const rendered=formattedSection(s);
  return `<section class="story-block foam-study">
   <div class="story-text"><h2>${esc(s.heading)}</h2>${rendered.text}</div>
   ${s.resultsTable?`<div class="bae foam-data">${table(s.resultsTable)}<p>${esc(s.note)}</p></div>`:''}
   ${s.parameters?`<div class="bae cart-extra"><details><summary>Extrusion and printing settings</summary>${table(s.parameters)}</details></div>`:''}
   ${figures(rendered.remaining)}
   ${s.publication?`<div class="paper-credit">${paperLink}<p>Figures 1–5 and data from Lancaster et al. (2026), <a href="https://doi.org/10.1002/mame.70297">doi:10.1002/mame.70297</a>. © 2026 The Authors. Figures reproduced and tables adapted under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p></div>`:''}
   ${s.video?video(s):''}${s.code?codeBlock(s):''}
  </section>`;
 }
 const detail=p=>{
  const other=openProjects.filter(x=>x.id!==p.id);
  const next=other.filter(x=>group(x.category)===group(p.category)).concat(other.filter(x=>group(x.category)!==group(p.category))).slice(0,3);
  const report=p.id==='foam-recycling'?paperLink:p.report?`<a class="btn primary" href="${asset(p.report)}" download>${icon('file',18)}${esc(p.reportLabel||'Project report')} (PDF)</a>`:'';
  return `<div class="container detail">${link('projects',icon('grid',17)+'All projects','text-link')}
  <section class="detail-intro ${p.hideDetailCover?'text-only-intro':''}"><div class="detail-info"><p class="category">${esc(p.category)}${p.status?' · '+esc(p.status):''}</p><h1>${esc(p.title)}</h1><p class="intro">${esc(p.summary)}</p><div class="meta">${p.setting?`<p>${esc(p.setting)}</p>`:''}${p.tools?`<p>${esc(p.tools)}</p>`:''}</div>${report}</div>
  ${p.cover&&!p.hideDetailCover?zoomImage({src:p.cover,alt:p.alt},`main-picture crop-${esc(p.crop)}`,false):''}</section>
  <div class="story">${p.id==="integrated-robotics"?roboticsStory(p.sections):p.sections.filter(s=>s.heading||s.body||s.code||s.video||s.images?.length).map(p.id==='thermal-interfaces'?baeSection:p.id==='foam-recycling'?foamSection:section).join('')}</div>
  <section class="more-work"><div class="section-line"><h2>More projects</h2>${allProjects}</div>${grid(next)}</section></div>`;
 };
 const dialog=`<dialog class="contact-modal" aria-label="Contact ${esc(data.name)}"><button class="round close" aria-label="Close contact details">${icon('close')}</button><h2>Get in touch</h2>
 <div class="contact-mail">${mail}<button class="copy" data-email aria-label="Copy email address">${icon('copy',17)}<span>Copy</span></button></div>${linkedin}</dialog>
 <dialog class="viewer" aria-label="Photo viewer"><div class="view-controls"><button class="round close" aria-label="Close viewer">${icon('close',23)}</button></div>
 <button class="round back" aria-label="Previous image">${icon('prev')}</button><figure><img alt=""><figcaption></figcaption></figure><button class="round forward" aria-label="Next image">${icon('next')}</button></dialog>`;
 const content=current?detail(current):page==='projects'?listing():page==='about'?about():page==='resume'?resume():home();
 const markup=current?content:hero()+content;
 element.innerHTML=`<a class="skip" href="#main">Skip to content</a>${nav()}<main id="main">${markup}</main>${footer()}${dialog}`;
 const toggle=q('.menu-toggle');
 const projectNav=q('.project-nav'),projectTrigger=q('.project-trigger'),projectLinks=q('#project-links');
 const setProjectsOpen=show=>{
  projectTrigger.setAttribute('aria-expanded',String(show));
  projectLinks.hidden=!show;
 };
 listen(projectNav,'pointerenter',e=>{if(e.pointerType==='mouse'&&window.matchMedia('(min-width:691px)').matches)setProjectsOpen(true)});
 listen(projectNav,'pointerleave',e=>{if(e.pointerType==='mouse'&&window.matchMedia('(min-width:691px)').matches&&!projectLinks.contains(document.activeElement))setProjectsOpen(false)});
 listen(projectTrigger,'click',()=>setProjectsOpen(projectLinks.hidden));
 listen(projectTrigger,'keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();setProjectsOpen(true);projectLinks.querySelector('a').focus()}});
 listen(projectNav,'focusout',e=>{if(!projectNav.contains(e.relatedTarget))setProjectsOpen(false)});
 listen(document,'click',e=>{if(!projectNav.contains(e.target))setProjectsOpen(false)});
 listen(projectLinks,'click',e=>{if(e.target.closest('a'))setProjectsOpen(false)});

 const menu=show=>{
  if(!show)setProjectsOpen(false);
  q('.header').classList.toggle('opened',show);
  toggle.setAttribute('aria-expanded',show);
  toggle.setAttribute('aria-label',show?'Close menu':'Open menu');
  toggle.innerHTML=icon(show?'close':'menu',26);
 };
 listen(toggle,'click',()=>menu(toggle.getAttribute('aria-expanded')!=='true'));
 listen(q('[data-contact]'),'click',()=>{menu(false);q('.contact-modal').showModal()});
 for(const d of all('dialog')){
  listen(d.querySelector('.close'),'click',()=>d.close());
  listen(d,'click',e=>{if(e.target===d&&(e.target.classList.contains('viewer')||e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom))d.close()});
 }
 function swipe(node,fn){
  let start;
  listen(node,'touchstart',e=>{start=e.touches[0]},{passive:true});
  listen(node,'touchend',e=>{if(!start)return;const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;if(Math.abs(dx)>58&&Math.abs(dx)>Math.abs(dy)*1.6)fn(dx>0?-1:1);start=null},{passive:true});
 }
 const viewer=q('.viewer');let chosen=0;
 function display(n){
  chosen=(n+pictures.length)%pictures.length;
  const photo=pictures[chosen];
  viewer.querySelector('img').src=rawAsset(photo.src);
  viewer.querySelector('img').alt=photo.alt;
  viewer.querySelector('figcaption').textContent=photo.hideCaption?'':photo.alt;
  if(!viewer.open)viewer.showModal();
 }
 all('[data-zoom]').forEach(b=>listen(b,'click',()=>display(+b.dataset.zoom)));
 for(const [c,step] of [['.back',-1],['.forward',1]]){
  const b=viewer.querySelector(c);b.hidden=pictures.length<2;
  listen(b,'click',()=>display(chosen+step));
 }
 swipe(viewer,d=>display(chosen+d));
 listen(document,'keydown',e=>{
  const dir={ArrowLeft:-1,ArrowRight:1}[e.key];
  if(e.key==='Escape'&&!projectLinks.hidden){e.preventDefault();setProjectsOpen(false);projectTrigger.focus();return}
  if(e.key==='Escape'&&q('.header.opened')){menu(false);toggle.focus()}
  if(dir&&viewer.open)display(chosen+dir);
 });
 all('[data-filter]').forEach(btn=>listen(btn,'click',()=>{
  const v=btn.dataset.filter;
  all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
  all('[data-cat]').forEach(card=>card.hidden=v!=='All'&&card.dataset.cat!==v);
  q('#filter-status').textContent=`${all('[data-cat]:not([hidden])').length} projects shown`;
 }));
 all('.code').forEach(d=>listen(d,'toggle',()=>{d.querySelector('.code-title').textContent=d.open?'Hide code':'View code'}));
 all('.copy').forEach(b=>listen(b,'click',async()=>{
  const text=b.hasAttribute('data-email')?data.email:sources[+b.dataset.code].code;
  let done=false;
  try{await navigator.clipboard.writeText(text);done=true}catch{
   const ta=document.createElement('textarea');ta.value=text;ta.style.cssText='position:fixed;bottom:0;opacity:0';(b.closest('dialog')||element).append(ta);ta.select();
   try{done=document.execCommand('copy')}catch{}
   ta.remove();b.focus();
  }
  b.querySelector('span').textContent=done?'Copied':'Select text';
  setTimeout(()=>b.querySelector('span').textContent='Copy',2000);
 }));
 all('[data-save-code]').forEach(b=>listen(b,'click',()=>{
  const s=sources[+b.dataset.saveCode];
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s.code],{type:'text/plain;charset=utf-8'}));a.download=s.filename||'code.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
 }));
 if(goTo)all('a[data-page]').forEach(a=>listen(a,'click',e=>{e.preventDefault();goTo(a.dataset.page)}));
 return {};
}
window.mountPortfolio=mount;
if(document.body.dataset.page!=='preview')mount(window.PORTFOLIO);
})();
