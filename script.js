'use strict';
const $=id=>document.getElementById(id), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const el=(tag,cls,value)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(value!==undefined)n.textContent=value;return n;};
function youtubeId(input){if(!input)return '';if(/^[\w-]{11}$/.test(input))return input;try{const u=new URL(input),host=u.hostname.replace(/^www\./,'');let id='';if(host==='youtu.be')id=u.pathname.split('/')[1];else if(['youtube.com','m.youtube.com','youtube-nocookie.com'].includes(host))id=u.searchParams.get('v')||(/^\/(shorts|embed|live)\//.test(u.pathname)?u.pathname.split('/')[2]:'');return /^[\w-]{11}$/.test(id||'')?id:'';}catch{return '';}}
function iframeFor(id,title,vertical=false){const f=el('iframe',vertical?'dialog-frame vertical':'dialog-frame');f.title=title;f.src=`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`;f.allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';return f;}
const dialog=$('mediaDialog'),body=$('dialogBody'),nav=$('dialogNav');let items=[],imageIndex=0,previousFocus=null,viewerMode='photo',viewerVertical=false;
function openDialog(label,title){previousFocus=document.activeElement;$('dialogLabel').textContent=label;$('dialogTitle').textContent=title;body.replaceChildren();nav.hidden=true;dialog.showModal();document.body.style.overflow='hidden';updateImpact();}
function showVideo(item,vertical=false,list=[item],index=0){
  viewerMode='video';viewerVertical=vertical;items=list;imageIndex=index;
  openDialog('Selected video',item.title);renderViewerVideo();
}
function renderViewerVideo(){
  const item=items[imageIndex];$('dialogTitle').textContent=item.title;
  body.replaceChildren();const id=youtubeId(item.youtube);
  if(id)body.append(iframeFor(id,item.title,viewerVertical));else body.append(el('div','dialog-pending','Video placeholder — the final YouTube link has not been added yet.'));
  if(item.description)body.append(el('p','',item.description));if(item.role)body.append(el('p','eyebrow',item.role));
  $('imageCounter').textContent=`${imageIndex+1} / ${items.length}`;nav.hidden=items.length<2;
}
function closeDialog(){dialog.close();}dialog.querySelector('.dialog-close').onclick=closeDialog;dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDialog();}});dialog.addEventListener('close',()=>{body.replaceChildren();document.body.style.overflow='';previousFocus?.focus({preventScroll:true});updateImpact();});
const showreel=portfolio.showreel,poster=$('reelPoster'),screen=$('reelScreen'),overlay=screen.querySelector('.reel-overlay'),shade=screen.querySelector('.reel-shade');let inline=null,inlineClose=null;
poster.src=showreel.poster||'assets/hero-img-5933.webp';
const reelId=youtubeId(showreel.youtube);if(reelId)$('reelStatus').textContent='2027 creative showreel · Watch with sound';
$('playReel').onclick=()=>{if(!reelId){openDialog('Showreel / 00:54',showreel.title);body.append(el('div','dialog-pending','The finished showreel will play here once its YouTube link is added.'));return;}poster.hidden=true;overlay.hidden=true;shade.hidden=true;inline=iframeFor(reelId,showreel.title);inline.className='reel-inline';inlineClose=el('button','inline-close','Close ×');inlineClose.type='button';inlineClose.setAttribute('aria-label','Close showreel');inlineClose.onclick=()=>{inline.remove();inlineClose.remove();inline=null;inlineClose=null;poster.hidden=false;overlay.hidden=false;shade.hidden=false;$('playReel').focus();updateImpact();};screen.append(inline,inlineClose);inlineClose.focus();updateImpact();};
// Make the full showreel cover a click target while retaining its accessible play button.
screen.addEventListener('click',e=>{if(!inline&&!e.target.closest('button'))$('playReel').click();});
// Decorative motion is only loaded near the impact section and paused offscreen.
const impactVideo=$('impactVideo'),impactPoster=$('impactPoster'),impactMotion=$('impactMotion');
const impactMedia=portfolio.impact||{};let impactVisible=false,impactPaused=false,impactFailed=false;
if(impactMedia.poster)impactPoster.src=impactMedia.poster;
function motionLabel(paused){impactMotion.innerHTML=paused?'Play motion <span class="ui-icon icon-play" aria-hidden="true"></span>':'Pause motion <span class="ui-icon icon-pause" aria-hidden="true"></span>';impactMotion.setAttribute('aria-label',paused?'Play background video':'Pause background video');}
function updateImpact(){if(!impactMedia.video||impactFailed||reduced.matches){impactVideo.pause();impactVideo.hidden=true;impactMotion.hidden=true;return;}if(!impactVisible||document.hidden||impactPaused||dialog.open||inline){impactVideo.pause();if(impactPaused)motionLabel(true);return;}if(!impactVideo.getAttribute('src'))impactVideo.src=impactMedia.video;impactVideo.muted=true;impactVideo.play().then(()=>{if(!impactVisible||document.hidden||impactPaused||reduced.matches||dialog.open||inline){impactVideo.pause();return;}impactVideo.hidden=false;impactMotion.hidden=false;motionLabel(false);}).catch(()=>{impactVideo.hidden=true;impactMotion.hidden=false;motionLabel(true);});}
impactVideo.addEventListener('error',()=>{impactFailed=true;impactVideo.hidden=true;impactMotion.hidden=true;});
impactMotion.onclick=()=>{impactPaused=!impactVideo.paused;updateImpact();};
reduced.addEventListener('change',updateImpact);document.addEventListener('visibilitychange',updateImpact);
if('IntersectionObserver' in window){new IntersectionObserver(entries=>{impactVisible=entries[0].isIntersecting;updateImpact();},{threshold:0.01}).observe($('impact'));}else{impactVisible=true;updateImpact();}
// Prefer native portrait thumbnails for Shorts and full-resolution landscape thumbnails for films.
// Some missing YouTube thumbnails return a tiny image instead of an HTTP error.
function loadVideoThumb(button,item,id,vertical,placeholder){
  const base=`https://i.ytimg.com/vi/${id}/`;
  const portrait=['oar2.jpg','oar3.jpg','oardefault.jpg'];
  const landscape=['maxresdefault.jpg','hq720.jpg','sddefault.jpg','hqdefault.jpg','mqdefault.jpg'];
  const candidates=[...(item.poster?[{url:item.poster,custom:true}]:[]),...(id?(vertical?portrait:[]).map(name=>({url:base+name,portrait:true})).concat(landscape.map(name=>({url:base+name}))):[])];
  const img=el('img');img.alt='';img.loading='lazy';img.decoding='async';img.className='thumb-loading';button.append(img);
  let next=0;
  function advance(){
    if(next>=candidates.length){img.remove();placeholder();return;}
    const candidate=candidates[next++];
    img.onload=()=>{
      const w=img.naturalWidth,h=img.naturalHeight;
      if(!candidate.custom&&(w<240||h<135||(candidate.portrait&&(w/h>.82||h<360)))){advance();return;}
      img.classList.remove('thumb-loading');
      if(vertical&&w/h>.82)img.classList.add('thumb-landscape-fallback');
      if(!vertical&&w/h<1.5)img.classList.add('thumb-four-three');
      img.onload=null;img.onerror=null;
    };
    img.onerror=advance;img.src=candidate.url;
  }
  advance();
}
function renderVideos(target,list,vertical=false){const parent=$(target);list.forEach((item,i)=>{const article=el('article','video-card'),button=el('button','video-thumb');button.type='button';button.setAttribute('aria-label',`Open ${item.title}`);const id=youtubeId(item.youtube);function placeholder(){const p=el('div','thumb-placeholder');p.append(el('b','',String(i+1).padStart(2,'0')),el('span','',id?(vertical?'Watch short':'Watch film'):(vertical?'Short / Placeholder':'Film / Placeholder')));button.prepend(p);}if(item.poster||id)loadVideoThumb(button,item,id,vertical,placeholder);else placeholder();const play=el('span','thumb-play');play.setAttribute('aria-hidden','true');play.append(el('span','ui-icon icon-play'));button.append(play);button.onclick=()=>showVideo(item,vertical,list,i);article.append(button);const meta=el('div','video-meta');meta.append(el('strong','',item.title),el('p','',item.role));if(item.views)meta.append(el('p','views',item.views));article.append(meta);parent.append(article);});}
renderVideos('longGrid',portfolio.long);renderVideos('shortGrid',portfolio.shorts,true);renderVideos('legacyGrid',portfolio.legacy);
const tabs=[...document.querySelectorAll('[data-tab]')];function selectTab(name){
 const previous=tabs.find(t=>t.getAttribute('aria-selected')==='true');
 if(previous?.dataset.tab===name)return;
 const bar=document.querySelector('.work-tabs'),header=document.querySelector('.site-header');
 const stuck=bar.getBoundingClientRect().top<=header.offsetHeight+12;
 tabs.forEach(t=>{const active=t.dataset.tab===name;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;$(t.dataset.tab).hidden=!active;});
 if(stuck&&previous){$('work').scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});}
 const panel=$(name);panel.classList.remove('panel-enter');if(!reduced.matches){void panel.offsetWidth;panel.classList.add('panel-enter');}
 refreshReveals();
}
tabs.forEach((t,i)=>{t.onclick=()=>selectTab(t.dataset.tab);t.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;else return;e.preventDefault();selectTab(tabs[j].dataset.tab);tabs[j].focus();});});
function legacyHash(){if(['#photoGallery','#photography-work'].includes(location.hash)){selectTab('photo');$('work').scrollIntoView();}else if(location.hash==='#video-work'){selectTab('motion');$('work').scrollIntoView();}}window.addEventListener('hashchange',legacyHash);legacyHash();
const featured=['faith-baptism-embrace.webp','faith-baptism-reflection.webp','faith-wide-service.webp','faith-guitarist-stage.webp','faith-worship-hands.webp','street-red-sports-car.webp','street-white-bmw-night.webp','street-vintage-car.webp','street-taco-shop.webp','nature-landscaping-team.webp','nature-park-lake.webp','nature-bridge-sun.webp'];
function showImage(){const item=items[imageIndex];$('dialogTitle').textContent=item.title;$('dialogLabel').textContent=item.label;const img=el('img','dialog-photo');img.src=`assets/${item.src}`;img.alt=item.alt;body.replaceChildren(img);$('imageCounter').textContent=`${imageIndex+1} / ${items.length}`;}
function renderGallery(target,list){const g=$(target);g.replaceChildren();list.forEach((item,i)=>{const b=el('button','gallery-card');b.type='button';b.setAttribute('aria-label',`View ${item.title}`);const img=el('img');img.src=`assets/${item.src}`;img.alt=item.alt;img.loading='lazy';b.append(img,el('span','',item.title));b.onclick=()=>{viewerMode='photo';items=list;imageIndex=i;openDialog(item.label,item.title);showImage();nav.hidden=false;};g.append(b);});}
function moveImage(dir){if(!items.length)return;imageIndex=(imageIndex+dir+items.length)%items.length;if(viewerMode==='video')renderViewerVideo();else showImage();}$('prevImage').onclick=()=>moveImage(-1);$('nextImage').onclick=()=>moveImage(1);dialog.addEventListener('keydown',e=>{if(nav.hidden)return;if(e.key==='ArrowLeft'){e.preventDefault();moveImage(-1);}if(e.key==='ArrowRight'){e.preventDefault();moveImage(1);}});
function selectPhotos(filter){const list=filter==='featured'?featured.map(src=>photoItems.find(p=>p.src===src)).filter(Boolean):filter==='all'?photoItems:photoItems.filter(p=>p.category===filter);renderGallery('photoGallery',list);document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));}document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>selectPhotos(b.dataset.filter));selectPhotos('featured');renderGallery('designGallery',designItems);
portfolio.stats.forEach(s=>{const box=el('div','stat'),n=el('strong','',`${s.prefix}${s.value}${s.suffix}`);box.append(n,el('span','',s.label));$('stats').append(box);if(!reduced.matches&&'IntersectionObserver'in window){const io=new IntersectionObserver(entries=>{if(!entries[0].isIntersecting)return;io.disconnect();const begin=performance.now();function tick(now){const p=Math.min(1,(now-begin)/850);n.textContent=`${s.prefix}${Math.round(s.value*(1-(1-p)**3))}${s.suffix}`;if(p<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);},{threshold:.4});io.observe(box);}});
function tags(list){const t=el('div','tags');list.forEach(s=>t.append(el('span','',s)));return t;}
portfolio.roles.forEach((r,i)=>{const details=el('details');details.open=i===0;details.id=`role-${i}`;const summary=el('summary'),logo=el('img','role-logo');logo.src=r.logo;logo.alt='';logo.loading='lazy';const name=el('div');name.append(el('strong','role-title',r.org),el('span','role-name',r.role));const date=el('div','role-date',r.date);date.append(el('span','role-toggle','+'));summary.append(logo,name,date);const desc=el('div','role-body');desc.append(el('p','',r.description));if(r.image){const img=el('img');img.src=r.image;img.alt=`${r.org} production environment`;img.loading='lazy';desc.append(img);}desc.append(tags(r.skills),el('div','role-result',r.result));details.append(summary,desc);$('roles').append(details);});$('caseStudyLink').onclick=()=>{$('role-0').open=true;};
portfolio.bio.forEach(p=>$('bio').append(el('p','',p)));portfolio.toolkit.forEach(s=>$('toolkit').append(el('span','',s)));
document.querySelectorAll('.resume-link').forEach(a=>{if(portfolio.resume){a.href=portfolio.resume;a.target='_blank';a.rel='noopener';}else{a.setAttribute('aria-label','Résumé — updated file pending');a.addEventListener('click',e=>{e.preventDefault();openDialog('Professional materials','Résumé');body.append(el('div','dialog-pending','The updated résumé PDF will be available here once added.'));});}});if(portfolio.resume)$('resumeNote').hidden=true;
const gradeTabs=$('gradeTabs'), gradeRange=$('gradeRange');
function setGrade(index){const g=portfolio.grades[index];$('gradeBefore').src=g.before;$('gradeAfter').src=g.after;$('gradeBefore').alt=`${g.title} — original photograph`;$('gradeAfter').alt=`${g.title} — published edit`;$('gradeNote').textContent=g.note;$('gradeLink').href=g.link;gradeRange.value=50;$('gradeVisual').style.setProperty('--split','50%');[...gradeTabs.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));}
portfolio.grades.forEach((g,i)=>{const b=el('button','',g.title);b.type='button';b.onclick=()=>setGrade(i);gradeTabs.append(b);});setGrade(0);gradeRange.oninput=e=>$('gradeVisual').style.setProperty('--split',`${e.target.value}%`);
const gradeVisual=$('gradeVisual');let gradeDragging=false;
function dragGrade(e){const r=gradeVisual.getBoundingClientRect();gradeRange.value=Math.max(0,Math.min(100,Math.round((e.clientX-r.left)/r.width*100)));gradeRange.dispatchEvent(new Event('input'));}
gradeVisual.addEventListener('pointerdown',e=>{if(e.button!==0)return;gradeDragging=true;gradeVisual.setPointerCapture(e.pointerId);dragGrade(e);});gradeVisual.addEventListener('pointermove',e=>{if(gradeDragging)dragGrade(e);});['pointerup','pointercancel','lostpointercapture'].forEach(n=>gradeVisual.addEventListener(n,()=>{gradeDragging=false;}));
// Lightweight scroll-linked navigation and staggered, one-time entrance motion.
var revealObserver;
function refreshReveals(){
 if(reduced.matches||!('IntersectionObserver' in window))return;
 if(!revealObserver)revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target);}});
 },{threshold:.07});
 const targets=document.querySelectorAll('.section-head,.stat,.video-card,.roles details,.grade-card,.process-side article,.about-grid figure,.about-copy,.contact h2,.contact-actions');
 targets.forEach((node,i)=>{if(node.classList.contains('reveal'))return;node.classList.add('reveal');node.style.setProperty('--reveal-delay',`${(i%4)*45}ms`);revealObserver.observe(node);});
 document.body.classList.add('reveal-ready');
}
refreshReveals();
reduced.addEventListener('change',()=>{if(reduced.matches){document.body.classList.remove('reveal-ready');revealObserver?.disconnect();revealObserver=null;}else{document.querySelectorAll('.reveal:not(.visible)').forEach(n=>n.classList.remove('reveal'));refreshReveals();}});
const header=document.querySelector('.site-header'),progress=header.querySelector('.reading-progress>div'),links=[...header.querySelectorAll('nav a[href^="#"]')],sections=[...document.querySelectorAll('main>section')];
let navFrame=0;
function updateNavigation(){
 navFrame=0;
 const total=document.documentElement.scrollHeight-innerHeight;
 progress.style.transform=`scaleX(${total>0?Math.max(0,Math.min(1,scrollY/total)):0})`;
 let active='top',line=header.offsetHeight+Math.min(180,innerHeight*.24);
 for(const section of sections){if(section.getBoundingClientRect().top<=line)active=section.id;}
 if(total>0&&scrollY>=total-4)active='contact';
 if(active==='process'&&matchMedia('(max-width: 900px)').matches)active='experience';
 links.forEach(link=>{if(link.hash==='#'+active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
}
function requestNavigation(){if(!navFrame)navFrame=requestAnimationFrame(updateNavigation);}
addEventListener('scroll',requestNavigation,{passive:true});addEventListener('resize',requestNavigation);document.addEventListener('toggle',requestNavigation,true);
if('ResizeObserver' in window)new ResizeObserver(requestNavigation).observe($('main'));
requestNavigation();
