'use strict';
const data=JSON.parse(document.getElementById('project-data').textContent);
const filterButtons=[...document.querySelectorAll('[data-filter]')];
const cards=[...document.querySelectorAll('.project[data-tool]')];
const count=document.querySelector('.filter-count');
filterButtons.forEach(btn=>btn.addEventListener('click',()=>{
 const sel=btn.dataset.filter;
 filterButtons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
 cards.forEach(c=>c.hidden=sel!=='All'&&c.dataset.tool!==sel);
 const shown=cards.filter(c=>!c.hidden).length;
 count.textContent=shown+' '+(shown===1?'project':'projects');
}));
const dialog=document.getElementById('case-dialog');
let trigger=null;
function renderCase(id){
 const p=data[id];if(!p)return;
 document.getElementById('case-category').textContent=p.tool+' · '+p.sector;
 document.getElementById('case-title').textContent=p.title;
 const url=id+'.webp', img=document.getElementById('case-image');img.src=url;img.alt=p.title+' visual evidence';
 document.getElementById('case-caption').textContent=(p.tool==='Power BI'||p.tool==='Python')?'Recovered project evidence':'Source-derived analytical preview';
 ['objective','method','implication','note'].forEach(key=>document.getElementById('case-'+key).textContent=p[key]);
 const findings=document.getElementById('case-findings');findings.replaceChildren();
 p.findings.forEach(text=>{const li=document.createElement('li');li.textContent=text;findings.appendChild(li)});
 document.getElementById('case-full-image').href=url;
 dialog.showModal();
 dialog.scrollTop=0;
 dialog.querySelector('.close-dialog').focus();
}
document.querySelectorAll('[data-case]').forEach(btn=>btn.addEventListener('click',()=>{trigger=btn;renderCase(btn.dataset.case)}));
dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',ev=>{if(ev.target===dialog){const r=dialog.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{trigger?.focus();trigger=null});
const menu=document.querySelector('.menu-toggle'),nav=document.getElementById('navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');document.body.classList.remove('menu-open')}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');document.body.classList.add('menu-open')}});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
window.addEventListener('resize',()=>{if(window.innerWidth>800)closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
