// Adapted from working-diagrams.html: Diagram plates treatment.
(() => {
'use strict';
const root=document.querySelector('.services-plates');
if(!root) return;
const icons=[
'M-18 -15 H-6 Q-2 -15 0 -11 Q2 -15 6 -15 H18 V12 H6 Q2 12 0 16 Q-2 12 -6 12 H-18 Z M0 -11 V16',
'M-13 -17 H10 L16 -11 V17 H-13 Z M-7 -8 H7 M-7 -2 H4 M-6 7 L-2 11 L7 3',
'M-19 -5 H-10 V4 H-19 Z M10 -17 H19 V-8 H10 Z M10 8 H19 V17 H10 Z M-10 0 H0 V-12 H10 M0 0 V12 H10',
'M-15 -14 H15 V14 H-15 Z M-7 -5 H7 V5 H-7 Z M-9 -20 V-14 M0 -20 V-14 M9 -20 V-14 M-9 14 V20 M0 14 V20 M9 14 V20 M15 -6 H21 M15 6 H21 M-21 -6 H-15 M-21 6 H-15',
'M-19 -12 L-7 -17 L6 -11 L19 -16 V12 L6 17 L-7 11 L-19 16 Z M-7 -17 V11 M6 -11 V17'
];
const namespace='http://www.w3.org/2000/svg';
function svgNode(tag,attrs,parent){const el=document.createElementNS(namespace,tag);for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);parent.append(el);return el}
const diagrams=[
 {points:[[38,22],[38,62],[38,102],[165,62],[284,62]],routes:[[0,3],[1,3],[2,3],[3,4]],hub:3,labels:[[1,'Sources'],[4,'Answers']]},
 {points:[[35,62],[155,62],[277,26],[277,98]],routes:[[0,1],[1,2],[2,3],[3,1]],hub:1,labels:[[0,'Method'],[2,'Test'],[3,'Review']]},
 {points:[[35,62],[144,62],[275,28],[275,96]],routes:[[0,1],[1,2],[1,3]],hub:1,labels:[[0,'Trigger'],[2,'Log'],[3,'Follow up']]},
 {points:[[35,62],[144,62],[272,28],[272,95]],routes:[[0,1],[1,2],[2,3],[3,1]],hub:1,labels:[[0,'Task'],[2,'Act'],[3,'Check']]},
 {points:[[35,27],[35,97],[152,62],[275,27],[275,97]],routes:[[0,2],[1,2],[2,3],[2,4]],hub:2,labels:[[0,'Tasks'],[3,'Prioritise'],[4,'Explore']]}
];
const examples=[
 {stages:[[1],[3]],labels:[[1,'Team question'],[4,'Trusted answer']]},
 {stages:[[0],[1],[2]],labels:[[0,'Draft skill'],[3,'Reviewed skill']]},
 {stages:[[0],[1,2]],labels:[[0,'Enquiry'],[2,'Log enquiry'],[3,'Send follow-up']]},
 {stages:[[0],[1],[2]],labels:[[0,'Request'],[3,'Check result']]},
 {stages:[[0],[2]],labels:[[0,'Candidate task'],[3,'First priority']]}
];
const cards=[...root.querySelectorAll('.service-plate')].map((card,i)=>{
 const svg=svgNode('svg',{viewBox:'0 0 320 130','aria-hidden':'true'},card.firstChild);
 const {points,routes,hub,labels}=diagrams[i];
 const tracks=routes.map(([from,to],j)=>{
  const [x,y]=points[from],[endX,endY]=points[to],mid=(x+endX)/2;
  const d='M '+x+' '+y+' C '+mid+' '+y+' '+mid+' '+endY+' '+endX+' '+endY;
  const line=svgNode('path',{d,class:'wire'},svg);
  const trace=svgNode('path',{d,class:'trace',pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1},svg);
  const packet=svgNode('circle',{r:2.4,class:'packet'},svg);
  return {line,trace,packet,length:line.getTotalLength(),offset:j*.22};
 });
 points.forEach(([x,y],j)=>{
 if(j===hub){
  svgNode('circle',{cx:x,cy:y,r:27,class:'halo'},svg);
  svgNode('rect',{x:x-18,y:y-18,width:36,height:36,rx:8,class:'node'},svg);
  svgNode('path',{d:icons[i],transform:'translate('+x+' '+y+') scale(.55)',fill:'none',stroke:'currentColor','stroke-width':2.4,'stroke-linejoin':'round'},svg)
 }else svgNode('circle',{cx:x,cy:y,r:4.6,class:'node'},svg);
 });
 labels.forEach(([j,label])=>{const [x,y]=points[j];svgNode('text',{x,y:y+18,'text-anchor':'middle',class:'annotation'},svg).textContent=label});
 examples[i].labels.forEach(([j,label])=>{const [x,y]=points[j];svgNode('text',{x,y:y+18,'text-anchor':'middle',class:'example-label'},svg).textContent=label});
 const frame=svgNode('svg',{class:'drawn-border','aria-hidden':'true'},card);
 const makeEdge=()=>svgNode('path',{pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1},frame);
 const topEdge=makeEdge(),leftEdge=makeEdge();
 function sizeBorder(){
  // SVG text uses diagram units. Keep tracking at 0.8 screen pixels at every card size.
  const scale=svg.getScreenCTM()?.a;
  if(scale>0)for(const label of svg.querySelectorAll('text'))label.style.letterSpacing=(0.8/scale)+'px';
  const right=card.clientWidth-1,bottom=card.clientHeight-1;
  const r=13,near=1+r,diagonal=r/Math.sqrt(2);
  const start=near-diagonal,endX=right-r+diagonal,endY=bottom-r+diagonal;
  const arc='A '+r+' '+r+' 0 0 ';
  topEdge.setAttribute('d',`M ${start} ${start} ${arc}1 ${near} 1 H ${right-r} ${arc}1 ${right} ${near} V ${bottom-r} ${arc}1 ${endX} ${endY}`);
  leftEdge.setAttribute('d',`M ${start} ${start} ${arc}0 1 ${near} V ${bottom-r} ${arc}0 ${near} ${bottom} H ${right-r} ${arc}0 ${endX} ${endY}`);
 }
 sizeBorder();new ResizeObserver(sizeBorder).observe(card);
 const state={card,tracks,topEdge,leftEdge,phase:i*.17,elapsed:0,example:examples[i]};
 const update=()=>{const was=card.classList.contains('active');card.classList.toggle('active',card.matches(':focus-visible')||card.dataset.over==='yes'||card.dataset.touch==='yes');if(was!==card.classList.contains('active')){state.elapsed=0;draw(0)}};
 card.onpointerenter=e=>{if(e.pointerType!=='touch')card.dataset.over='yes';update()};
 card.onpointerleave=()=>{card.dataset.over='';update()};card.onfocus=update;card.onblur=()=>{card.dataset.touch='';update()};
 card.onpointerup=e=>{if(e.pointerType==='touch'){card.dataset.touch=card.dataset.touch==='yes'?'':'yes';update()}};
 return state;
});
let raf=0,last=0;const pref=matchMedia('(prefers-reduced-motion: reduce)');let playing=!pref.matches;
function draw(dt){for(const state of cards){if(state.card.classList.contains('active')){
   state.elapsed+=dt;
   const duration=.1+.76*state.example.stages.length;
   const t=playing?Math.min(1,state.elapsed/duration):1;
   const remaining=1-t*t*(3-2*t);
   state.topEdge.setAttribute('stroke-dashoffset',remaining);
   state.leftEdge.setAttribute('stroke-dashoffset',remaining);
   for(const [index,tr] of state.tracks.entries()){
    const stage=state.example.stages.findIndex(group=>group.includes(index));
    const progress=stage<0?0:(!playing?1:Math.max(0,Math.min(1,(state.elapsed-.1)/.76-stage)));
    tr.trace.setAttribute('stroke-dashoffset',1-progress);
   }
   continue;
  }
  state.phase+=dt*(state.card.classList.contains('active')?.43:.11);
 for(const tr of state.tracks){const p=tr.line.getPointAtLength(((state.phase+tr.offset)%1)*tr.length);tr.packet.setAttribute('cx',p.x);tr.packet.setAttribute('cy',p.y)}}}
function tick(now){draw(last?Math.min(.07,(now-last)/1000):0);last=now;raf=requestAnimationFrame(tick)}
let inView=false;
function sync(){draw(0);cancelAnimationFrame(raf);last=0;if(playing&&!document.hidden&&inView)raf=requestAnimationFrame(tick)}
pref.onchange=()=>{playing=!pref.matches;sync()};document.addEventListener('visibilitychange',sync);
new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync()},{rootMargin:'100px'}).observe(root);
sync();
})();
