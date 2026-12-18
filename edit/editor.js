(function editorApp(){
'use strict';
const q=s=>document.querySelector(s), list=s=>Array.from(document.querySelectorAll(s)), frame=q('#screen'), panel=q('#fields');
const bundle=window.STUDIO_COPY;
const stable=bundle?bundle.site:window.PORTFOLIO;
const stored=bundle?bundle.files:{};
const base=bundle?'':'../';
const st=window.structuredClone;
const enc=(x='')=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fileSource=url=>stored[url]||(/^(?:blob:|data:)/.test(url)?url:base+url);
const contents=p=>p.summary||p.cover||p.report||p.sections.some(s=>s.heading||s.body||s.images.length||s.video||s.code);
let data=st(stable), tab='home', framePage='home', ready=false,db,timer,queue,rendering,changes=0;
const pickProject=id=>data.projects.find(p=>p.id===id);
const message=(msg,warn=false)=>{q('#save').textContent=msg;q('#save').classList.toggle('warn',warn)};
const showConfirm=(title,desc,accept,fn)=>{
 const d=q('#confirm');d.querySelector('h2').textContent=title;d.querySelector('p').textContent=desc;
 q('#accept').textContent=accept;q('#cancel').onclick=()=>d.close();
 q('#accept').onclick=()=>{d.close();fn()};d.showModal()
};
function getDB(){
 return new Promise((ok,fail)=>{
  const req=indexedDB.open('dr-portfolio-drafts-v1',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('drafts');
  req.onerror=()=>fail(req.error);req.onsuccess=()=>ok(req.result);
 });
}
const storeId=bundle?bundle.id:'2026-portfolio-v1';
function save(){
 if(!db){message('Save an editor copy to keep changes',true);return}
 const seq=changes;
 try{
  const tx=db.transaction('drafts','readwrite');tx.objectStore('drafts').put(data,storeId);
  tx.oncomplete=()=>{if(changes===seq)message('Saved in this browser')};
  tx.onabort=tx.onerror=()=>message('Storage full. Save an editor copy.',true);
 }catch{message('Save an editor copy to keep changes',true)}
}
function resize(){
 const host=q('#stage'),width=+q('#device').value;
 if(!host.clientWidth||!host.clientHeight)return;
 const scale=Math.min(1,host.clientWidth/width),height=host.clientHeight;
 frame.style.width=width+'px';frame.style.height=Math.floor(height/scale)+'px';frame.style.transform=`scale(${scale})`;
 q('#holder').style.width=Math.floor(scale*width)+'px';q('#holder').style.height=height+'px';
}
function preview(top=false){
 if(!ready)return;
 const win=frame.contentWindow;
 const who=pickProject(framePage);
 let view=who&&!contents(who)?'projects':framePage;
 const memory=win.scrollY;
 const open=Array.from(win.document.querySelectorAll('.code')).map(d=>d.open);
 win.mountPortfolio(data,view,id=>{framePage=id;preview(true)});
 if(!top)win.document.querySelectorAll('.code').forEach((v,i)=>v.open=!!open[i]);
 win.scrollTo({top:top?0:memory,behavior:'instant'});
 resize()
}
function paint(redraw=false){
 const y=q('#bar').scrollTop, expanded=list('#fields details[open]').map(e=>e.dataset.group);
 printFields();
 if(!redraw)list('#fields details').forEach(el=>{if(expanded.includes(el.dataset.group))el.open=true});
 q('#bar').scrollTop=redraw?0:y;
}
function changed(refresh=false){
 changes++;message('Saving draft…');clearTimeout(timer);clearTimeout(queue);
 if(refresh)paint();
 if(!data.projects.some(p=>p.sections.some(s=>s.video?.startsWith('data:'))))save();else timer=setTimeout(save,250);queue=setTimeout(()=>preview(),refresh?5:220);
}
function switchTo(key){
 tab=key;
 framePage=tab==='appearance'?'home':tab;
 paint(true);preview(true);
}
const option=(key,text,value)=>`<option value="${enc(key)}" ${value===key?'selected':''}>${enc(text)}</option>`;
let bindings=[];
const register=(fn,evt='click')=>{let i=bindings.push([evt,fn])-1;return `data-u="${i}"`};
const act=(name,fn,cls='')=>`<button type="button" class="${cls}" ${register(fn)}>${enc(name)}</button>`;
const group=(key,title,body,open=false)=>`<details data-group="${enc(key)}" ${open?'open':''}><summary>${enc(title)}</summary><div>${body}</div></details>`;
const field=(obj,key,label,kind='text',more='',callback=()=>{})=>{
 const value=obj[key]??'';
 const on=register(e=>{
  obj[key]=kind==='range'?Number(e.target.value):e.target.value;callback(obj[key]);changed();
 },'input');
 return `<label>${enc(label)}${kind==='long'||kind==='code'?`<textarea ${on} rows="${kind==='code'?9:4}" ${kind==='code'?'class="source" spellcheck="false"':''}>${enc(value)}</textarea>`:`<input type="${kind}" value="${enc(value)}" ${more} ${on}>`}</label>`;
};
const check=(name,checked,fn)=>`<label class="check"><input type="checkbox" ${checked?'checked':''} ${register(e=>{fn(e.target.checked);changed()},'change')}>${enc(name)}</label>`;
const choice=(target,key,title,opts,refresh=false)=>`<label>${enc(title)}<select ${register(e=>{target[key]=e.target.value;changed(refresh)},'change')}>${opts.map(o=>typeof o==='string'?option(o,o,target[key]):option(o[0],o[1],target[key])).join('')}</select></label>`;
function extras(arr,i,type,after=()=>{}){
 const move=step=>{if(i+step>=0&&i+step<arr.length){[arr[i],arr[i+step]]=[arr[i+step],arr[i]];after();changed(true)}};
 return `<div class="toolbox">${i?act('Move up',()=>move(-1)):''}${i<arr.length-1?act('Move down',()=>move(1)):''}${act('Remove',()=>showConfirm(`Remove this ${type}?`,'This removes the entry from your draft. The hosted site stays unchanged.','Remove',()=>{arr.splice(i,1);after();changed(true)}))}</div>`;
}
function addRow(arr,label,blank,id){
 return act(label,()=>{
  const idx=arr.push(st(blank))-1;changed(true);
  const target=panel.querySelector(`[data-group="${id}-${idx}"]`);
  if(target){target.open=true;target.scrollIntoView({block:'nearest'})}
 });
}
const readFile=file=>new Promise((ok,fail)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>fail(r.error);r.readAsDataURL(file)});
function upload(obj,key,title,kind='image',after=()=>{}){
 const types={image:['image/jpeg','image/png','image/webp','image/gif'],pdf:['application/pdf'],video:['video/mp4','video/webm']};
 const show=obj[key]&&(kind!=='video'||obj[key].startsWith('data:')||obj[key].startsWith('media/'));
 const view=show?(kind==='image'?`<img src="${enc(fileSource(obj[key]))}" alt="Current picture">`:`<a href="${enc(fileSource(obj[key]))}" download="${kind==='pdf'?'document.pdf':'demonstration.mp4'}">Current ${kind==='pdf'?'PDF':'video'}</a>`):'';
 return `<div class="upload"><label>${enc(title)}${view}<input type="file" accept="${types[kind].join(',')}" ${register(async e=>{
  const f=e.target.files[0];if(!f)return;
  if(!types[kind].includes(f.type)){message('Choose a supported file type',true);return}
  try{message('Reading file…');obj[key]=await readFile(f);after();changed(true)}catch{message('Could not read that file',true)}
 },'change')}></label>${show?act('Clear file',()=>{obj[key]='';changed(true)},'clear'):''}</div>`;
}
const photo=(im,parent,i,id,formatted=false)=>group(id+'-'+i,'Photo '+(i+1),upload(im,'src','Image')+field(im,'alt','Description')+(id==='personal'?check('Show caption below photo',!!im.showCaption,b=>im.showCaption=b):'') +(formatted?field(im,'afterBullet','Place after bullet (number, blank = end of section)','number','min="1" step="1"'):'')+extras(parent,i,'photo'));
const blankImage={src:'',alt:''};
const newSection={heading:'',body:'',images:[],video:'',filename:'',code:''};
function projectSection(p,s,i){
 const yt=s.video&&/^[\w-]{11}$/.test(s.video)?s.video:'';
 return group('block-'+i,s.heading||'New section',field(s,'heading','Heading','text','',title=>{const label=panel.querySelector('[data-group="block-'+i+'"]>summary');if(label)label.textContent=title||'New section'})+field(s,'body','Project text','long')+check('Format bold text and bullet lists',!!s.formatted,b=>{s.formatted=b;paint()})+
 s.images.map((im,j)=>photo(im,s.images,j,`block-${i}-photo`,!!s.formatted)).join('')+addRow(s.images,'Add photo',blankImage,`block-${i}-photo`)+
 group('demo-'+i,s.video?'Edit demonstration':'Add demonstration',
 `<label>YouTube link or video ID<input type="text" placeholder="Paste a YouTube URL" value="${enc(yt?'https://www.youtube.com/watch?v='+yt:'')}" ${register(e=>{
  const text=e.target.value.trim(),id=(text.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([a-zA-Z0-9_-]{11})/)||[])[1]||text;
  if(text&&!/^[\w-]{11}$/.test(id)){e.target.setCustomValidity('Enter a YouTube link or 11-character video ID.');e.target.reportValidity();return}
  e.target.setCustomValidity('');s.video=id;changed(true)
 },'change')}></label>`+upload(s,'video','Or choose an MP4 or WebM','video'))+
 group('script-'+i,s.code?'Edit source code':'Add source code',field(s,'filename','File name','text','placeholder="example.m"')+field(s,'code','Code','code')+`<label>Or import a text file<input type="file" accept=".ino,.m,.py,.txt,.js,.c,.cpp,.h,.html,.css,.json" ${register(async e=>{
  const f=e.target.files[0];if(!f)return;s.code=await f.text();s.filename=f.name;changed(true)
 },'change')}></label>`)+extras(p.sections,i,'section'));
}
function printFields(){
 bindings=[];
 const pages=[['home','Homepage'],['appearance','Colors, fonts & spacing'],['about','About Me & contact'],['resume','Resume & experience'],['projects','Project gallery']];
 q('#section').innerHTML=pages.map(([k,n])=>option(k,n,tab)).join('')+'<optgroup label="Project pages">'+data.projects.map(p=>option(p.id,p.title||'Untitled project',tab)).join('')+'</optgroup>';
 const t=data.theme,fonts=['DM Sans','Montserrat','Georgia','Arial'];
 const face=field(data,'name','Name')+field(data,'discipline','Portfolio heading');
 let fields='';
 if(tab==='home'){
  const chosen=data.featured.filter(id=>pickProject(id));
  const f=`<p>Choose the projects to show on your homepage. You can feature any number and set their order.</p><div class="stack">${data.projects.filter(contents).map(p=>check(p.title,chosen.includes(p.id),b=>{data.featured=b?[...chosen,p.id]:chosen.filter(id=>id!==p.id);paint()})).join('')}</div>`+chosen.map((id,i)=>`<div><h3>${enc(pickProject(id).title)}</h3>${extras(data.featured,i,'featured project')}</div>`).join('');
  fields=face+group('featured','Featured projects',f);
 }else if(tab==='appearance'){
  fields=`<div class="pair">${Object.entries({page:'Page background',paper:'Panels',ink:'Headings',soft:'Body text',dark:'Footer'}).map(([k,label])=>field(t,k,label,'color')).join('')}</div>`+
  choice(t,'title','Heading typeface',fonts)+choice(t,'body','Text typeface',fonts)+field(t,'spacing','Section spacing','range','min=".7" max="1.4" step=".05"')+
  field(t,'shade','Banner photo darkness','range','min="32" max="84"')+check('Black and white banner photos',t.mono,b=>t.mono=b);
 }else if(tab==='about'){
  data.headshot??={src:'',alt:data.name};
  fields=group('headshot','Headshot',upload(data.headshot,'src','Portrait photo')+field(data.headshot,'alt','Description'))+field(data,'intro','Introduction','long')+field(data,'about','Outside the classroom','long')+field(data,'email','Email','email')+field(data,'linkedin','LinkedIn profile','url')+field(data,'scholar','Google Scholar profile','url')+group('gallery','Personal photos',`<p>These photos appear together below your bio.</p>`+data.gallery.map((im,i)=>photo(im,data.gallery,i,'personal')).join('')+addRow(data.gallery,'Add personal photo',blankImage,'personal'));
 }else if(tab==='resume'){
  fields=upload(data,'resume','Résumé PDF','pdf',()=>data.resumePreview='')+upload(data,'resumePreview','Optional page preview image')+`<p>The Resume tab displays the PDF or its page preview. Experience below is used on the homepage timeline.</p>`+field(data,'degree','Degree')+field(data,'university','University')+field(data,'graduation','Graduation')+field(data,'location','Location')+
  data.experience.map((xp,i)=>group('xp-'+i,xp.role||'New position',field(xp,'role','Role')+field(xp,'place','Organization')+field(xp,'time','Dates')+upload(xp,'logo','Organization logo')+field(xp,'alt','Logo description')+extras(data.experience,i,'position'))).join('')+addRow(data.experience,'Add position',{role:'',place:'',time:'',logo:'',alt:''},'xp')+
  data.skills.map((s,i)=>group('skill-'+i,s.title||'New skill group',field(s,'title','Group name')+field(s,'text','Skills','long')+extras(data.skills,i,'skill group'))).join('')+addRow(data.skills,'Add skill group',{title:'',text:''},'skill');
 }else if(tab==='projects'){
  fields=data.projects.map((p,i)=>`<div><div class="small-row">${p.cover?`<img src="${enc(fileSource(p.cover))}" alt="">`:''}<strong>${enc(p.title)}</strong></div>${act('Edit project',()=>switchTo(p.id))}${extras(data.projects,i,'project',()=>{data.featured=data.featured.filter(pickProject)})}</div>`).join('');
 }else{
  const p=pickProject(tab);
  fields=field(p,'title','Project title','text','',title=>q('#section').selectedOptions[0].textContent=title||'Untitled project')+field(p,'category','Filter category')+field(p,'featuredCategory','Homepage category (optional)')+field(p,'summary','Overview','long')+field(p,'setting','Course or lab')+field(p,'tools','Tools & methods')+field(p,'status','Status (optional)')+
  check('Feature on homepage',data.featured.includes(p.id),is=>data.featured=is?[...data.featured,p.id]:data.featured.filter(v=>v!==p.id))+
  group('cover','Cover image & report',upload(p,'cover','Cover photo','image',()=>p.crop='photo')+field(p,'alt','Image description')+check('Hide cover from project introduction',!!p.hideDetailCover,b=>p.hideDetailCover=b)+choice(p,'crop','Thumbnail style',[[p.crop,'Current framing'],['photo','Fill the frame'],['contain','Fit the full image'],['logo','Center a logo']])+upload(p,'report','Project report','pdf')+field(p,'reportLabel','Download label'))+
  `<h3>Project sections</h3><p>Each section can contain text, photos, a demonstration, and source code. Empty sections stay hidden.</p>`+
  p.sections.map((s,i)=>projectSection(p,s,i)).join('')+addRow(p.sections,'Add section',newSection,'block');
 }
 if(['home','projects','resume','about'].includes(tab)){
  data.banners??={};
  const banner=data.banners[tab]??=(tab==='home'&&data.slides?.[0]?{...data.slides[0]}:{src:'',focus:50});
  fields=group('banner','Header banner',upload(banner,'src','Background photo')+field(banner,'focus','Vertical photo position','range','min="0" max="100"'),true)+fields;
 }
 panel.innerHTML=fields;
 for(const el of panel.querySelectorAll('[data-u]')){
  const [evt,fn]=bindings[Number(el.dataset.u)];el.addEventListener(evt,fn);
 }
}
q('#create').onclick=()=>{
 const id='project-'+Date.now().toString(36);
 data.projects.push({id,title:'New project',category:'Mechanical design',setting:'',tools:'',status:'In progress',summary:'',cover:'',alt:'',crop:'photo',sections:[st(newSection)],report:'',reportLabel:'Project report'});
 switchTo(id);changed();panel.querySelector('input')?.select();
};
q('#reset').onclick=()=>showConfirm('Reset your draft?','This will replace the current draft with the starting version. Save an editor copy first if you want to keep your changes.','Reset draft',()=>{data=st(stable);switchTo('home');changed()});
q('#section').onchange=e=>switchTo(e.target.value);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&changes)save()})
q('#device').onchange=resize;
const tablet=matchMedia('(max-width:780px)');
function labelToggle(){q('#panel-toggle').textContent=document.body.classList.contains('focus')?'Show controls':tablet.matches?'Show preview':'Hide controls'}
q('#panel-toggle').onclick=()=>{document.body.classList.toggle('focus');labelToggle();resize()};
tablet.addEventListener('change',labelToggle);
new ResizeObserver(resize).observe(q('#stage'));
window.addEventListener('pagehide',()=>{if(changes)save()});
function pageFile(site,id){
 const proj=site.projects.find(p=>p.id===id), d=id==='home'?0:proj?2:1,base=d?'../'.repeat(d):'./';
 const clean=str=>String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const caption=({home:site.discipline,projects:'Projects',resume:'Resume',about:'About Me',preview:'Preview'}[id]||proj?.title||'Portfolio');
 const title=id==='home'?site.name+' | '+caption:caption+' | '+site.name;
 const desc=proj?.summary||site.intro;
 return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${clean(title)}</title>
<meta name="description" content="${clean(desc)}">
<meta name="theme-color" content="${clean(site.theme.dark)}">
<meta name="robots" content="noindex,nofollow">
<link rel="preload" href="${base}fonts/Montserrat_700Bold.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="${base}style.css">
</head>
<body data-page="${clean(id)}" data-root="${base}">
<div id="app"></div>
<noscript><main class="container standard"><h1>${clean(title)}</h1><p>${clean(desc)}</p><p>Enable JavaScript to explore the portfolio.</p><a href="mailto:${clean(site.email)}">${clean(site.email)}</a></main></noscript>
<script src="${base}content.js"></script>
<script src="${base}site.js"></script>
</body>
</html>`;
}
const fileList=['style.css','site.js','fonts/Montserrat_700Bold.woff','fonts/DMSans_700Bold.woff','fonts/DMSans_400Regular.woff','fonts/montserrat-license.txt','fonts/dm-sans-license.txt'];
const safeLocal=/^(?:media|files)\/[a-zA-Z0-9._-]+$/;
function scanMedia(site,visit){
 function one(obj,k){const v=obj[k];if(v&&(safeLocal.test(v)||/^data:(?:image|application\/pdf|video)/.test(v)))obj[k]=visit(v)}
 one(site,'resume');one(site,'resumePreview');
 if(site.headshot)one(site.headshot,'src');
 for(const xp of site.experience)one(xp,'logo');
 for(const im of [...(site.slides||[]),...Object.values(site.banners||{}),...site.gallery])one(im,'src');
 for(const p of site.projects){
  one(p,'cover');one(p,'report');if(p.crop==='stress')visit('media/displacement.png');
  for(const s of p.sections){one(s,'video');for(const im of s.images)one(im,'src')}
 }
}
async function request(file){
 const r=await fetch('../'+file,{cache:'no-cache'});
 if(!r.ok)throw Error(file+' could not be loaded.');
 const blob=await r.blob();
 if(blob.type.startsWith('text/html')&&!file.endsWith('.html'))throw Error('Could not load '+file);
 return readFile(blob);
}
const decode=url=>{
 const raw=atob(url.slice(url.indexOf(',')+1)),bytes=new Uint8Array(raw.length);
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 return bytes;
};
const toText=url=>new TextDecoder().decode(decode(url));
const encode=x=>new TextEncoder().encode(x);
const download=(file,filename)=>{
 const a=document.createElement('a'),url=URL.createObjectURL(file);
 a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
};
async function collect(site,editor){
 const names=new Set(fileList);if(editor)for(const name of ['edit/index.html','edit/studio.css','edit/editor.js'])names.add(name);
 const media={};
 let counter=0;
 scanMedia(site,v=>{
  if(safeLocal.test(v)){names.add(v);return v}
  const type=v.slice(5,v.indexOf(';'));
  const ext=({'application/pdf':'pdf','image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif','video/mp4':'mp4','video/webm':'webm'})[type];
  if(!ext)throw Error('Unsupported attachment');
  let key;
  do{key=(ext==='pdf'?'files/':'media/')+'custom-'+(++counter)+'-'+Date.now().toString(36)+'.'+ext}while(media[key]);
  media[key]=v;return key;
 });
 const paths=[...names];
 let count=0;
 for(let k=0;k<paths.length;k+=6){
  await Promise.all(paths.slice(k,k+6).map(async n=>{
   media[n]=stored[n]||await request(n);count++;
   message('Preparing files · '+count+' / '+paths.length);
  }));
 }
 return media;
}
function zipStore(pairs){
 // ZIP in STORE mode keeps the original PDF, photo, and video bytes.
 const crcTable=new Uint32Array(256);
 for(let i=0;i<256;i++){let v=i;for(let j=0;j<8;j++)v=(v&1)?(v>>>1)^0xedb88320:v>>>1;crcTable[i]=v}
 const crc=bytes=>{let result=-1;for(let i=0;i<bytes.length;i++)result=(result>>>8)^crcTable[(result^bytes[i])&255];return (result^-1)>>>0};
 const out=[],central=[];
 let offset=0,size=0;
 const now=new Date(),date=((now.getFullYear()-1980)<<9)|((now.getMonth()+1)<<5)|now.getDate(),time=(now.getHours()<<11)|(now.getMinutes()<<5)|(now.getSeconds()>>1);
 for(const [name,bytes] of pairs){
  const filename=encode(name),n=bytes.byteLength,c=crc(bytes);
  if(offset+n>0xffffffff)throw Error('The site is too large for this ZIP. Use a YouTube link for large videos.');
  const header=new Uint8Array(30),h=new DataView(header.buffer);
  h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);
  h.setUint16(10,time,true);h.setUint16(12,date,true);h.setUint32(14,c,true);
  h.setUint32(18,n,true);h.setUint32(22,n,true);h.setUint16(26,filename.length,true);
  out.push(header,filename,bytes);
  const record=new Uint8Array(46),r=new DataView(record.buffer);
  r.setUint32(0,0x02014b50,true);r.setUint16(4,20,true);record.set(header.slice(4),6);r.setUint32(42,offset,true);
  central.push(record,filename);
  offset+=header.length+filename.length+n;size+=record.length+filename.length;
 }
 const tail=new Uint8Array(22),v=new DataView(tail.buffer);
 v.setUint32(0,0x06054b50,true);v.setUint16(8,pairs.length,true);v.setUint16(10,pairs.length,true);v.setUint32(12,size,true);v.setUint32(16,offset,true);
 return new Blob([...out,...central,tail],{type:'application/zip'});
}
function cssAssets(files,key){
 return toText(files[key]).replace(/url\((?:\.\.\/)?(fonts\/[a-zA-Z0-9_.-]+)\)/g,(_,name)=>'url('+files[name]+')');
}
async function produce(isCopy){
 q('#offline').disabled=q('#export').disabled=true;
 try{
  const site=st(data);
  site.slides=site.slides.filter(i=>i.src);
  site.gallery=site.gallery.filter(i=>i.src);
  for(const p of site.projects)for(const s of p.sections)s.images=s.images.filter(i=>i.src);
  const files=await collect(site,isCopy);
  if(isCopy){
   const exportId='offline-'+Date.now();
   const siteData=JSON.stringify({id:exportId,site,files}).replaceAll('<','\\u003c');
   const html=toText(files['edit/index.html'])
    .replace('<link id="skin" rel="stylesheet" href="studio.css">',()=>'<style>'+cssAssets(files,'edit/studio.css')+'</style>')
    .replace('<script id="data" src="../content.js"></script>',()=>'<script>window.STUDIO_COPY='+siteData+';</script>')
    .replace('<script id="studio" src="editor.js"></script>',()=>'<script src="data:text/javascript;base64,'+files['edit/editor.js'].split(',')[1]+'"></script>');
   download(new Blob([html],{type:'text/html;charset=utf-8'}),'Portfolio-Editor.html');
   message('Editor copy downloaded');
  }else{
   const filesForZip=Object.entries(files).map(([f,u])=>[f,decode(u)]);
   const add=(f,t)=>filesForZip.push([f,encode(t)]);
   add('content.js','// Portfolio text, photos, links, theme, and source listings.\\n'.replace('\\n','\n')+'window.PORTFOLIO = '+JSON.stringify(site,null,2)+';\n');
   for(const id of ['home','projects','about','resume',...site.projects.filter(contents).map(p=>p.id)]){
    if(!/^[a-z0-9-]+$/.test(id))throw Error('Invalid page name');
    const path=id==='home'?'':site.projects.some(p=>p.id===id)?'projects/'+id+'/':id+'/';
    add(path+'index.html',pageFile(site,id));
   }
   add('README.txt',`Daniel Ronnachatchai — Mechanical Engineering Portfolio

Extract the whole ZIP, then open index.html in a browser. Internet access is required for the YouTube demonstrations. The direct YouTube links also work when a local browser blocks embeds.

To keep editing without code, use “Save editor copy” in the portfolio editor. Open that HTML file in a browser to keep working. You can export a fresh site ZIP from it at any time.

The content.js file contains the text, code examples, photo references and theme settings. Images and uploaded videos live in media/. PDF files live in files/. The layout and behavior are in style.css and site.js. The index.html files in the page folders set the page titles and paths. Use the editor to regenerate them when adding projects.

To update the hosted portfolio in ChatGPT, attach this ZIP in the portfolio conversation and request an update. Exporting alone leaves the hosted copy unchanged.

Check the résumé, team reports, sponsor details, and personal photos before sharing publicly. The ZIP contains the visitor site. Keep any editable offline copy separate from public hosting.
`);
   download(zipStore(filesForZip),'Daniel-Ronnachatchai-Portfolio.zip');
   message('Website ZIP downloaded');
  }
 }catch(e){message(e.message||'Export failed. Please try again.',true)}
 finally{q('#offline').disabled=q('#export').disabled=false}
}
q('#offline').onclick=()=>produce(true);
q('#export').onclick=()=>produce(false);
async function boot(){
 try{
  db=await getDB();
  const record=await new Promise((ok,fail)=>{const req=db.transaction('drafts').objectStore('drafts').get(storeId);req.onsuccess=()=>ok(req.result);req.onerror=()=>fail(req.error)});
  if(record?.projects){data=record;data.banners??=st(stable.banners||{});data.headshot??=st(stable.headshot||{src:'',alt:data.name});message('Draft restored')}else message('Ready to edit');
 }catch{message('Use Save editor copy to keep edits',true)}
 frame.onload=()=>{
  const win=frame.contentWindow;
  if(!win.mountPortfolio){message('Could not load preview',true);return}
  if(bundle)win.savedMedia=stored;
  ready=true;preview(true)
 };
 if(bundle){
  q('#visit').remove();q('#hint').textContent='This is your offline copy. Save a new editor copy to carry your changes to another device. Export the website ZIP when you are ready.';
  frame.srcdoc='<!doctype html><meta charset="utf-8"><style>'+cssAssets(stored,'style.css')+'</style><body data-page="preview" data-root="./"><div id="app"></div><script src="data:text/javascript;base64,'+stored['site.js'].split(',')[1]+'"></script>';
 }else frame.src='../preview/';
 printFields();labelToggle();resize();
}
boot();
})();
