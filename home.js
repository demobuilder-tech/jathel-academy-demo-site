/* 3D crest: stacked layers give it real thickness */
const c3=$('#crest3d');let h='';
for(let i=14;i>0;i--)h+=`<svg viewBox="0 0 200 224" style="transform:translateZ(${-i*2.4}px)"><path d="M100 4 190 34V108C190 166 153 201 100 220 47 201 10 166 10 108V34Z" fill="${i%2?'#b98609':'#d69c12'}" stroke="#b98609" stroke-width="8"/></svg>`;
c3.innerHTML=h+'<svg viewBox="0 0 200 224" style="transform:translateZ(1px)"><use href="#crest"/></svg>';
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});

/* 3D floating shapes */
const cv=$('#sky'),g=cv.getContext('2d');
const V=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,4],[2,5],[3,4],[3,5]];
const S=Array.from({length:22},(_,i)=>({x:(i*.618%1),y:(i*.377%1),z:.35+(i*.773%1)*.65,a:i}));
function draw(t){
 {
  const w=cv.clientWidth,hh=cv.clientHeight;if(cv.width!==w||cv.height!==hh){cv.width=w;cv.height=hh}
  g.clearRect(0,0,w,hh);
  for(const s of S){const a=s.a+t*.0004,b=s.a*2+t*.0003,r=10+s.z*24,px=s.x*w+mx*s.z*70,py=s.y*hh+my*s.z*50+Math.sin(a*2)*9;
   const P=V.map(([x,y,z])=>{const x1=x*Math.cos(a)-z*Math.sin(a),z1=x*Math.sin(a)+z*Math.cos(a),y1=y*Math.cos(b)-z1*Math.sin(b),z2=y*Math.sin(b)+z1*Math.cos(b),k=3/(3+z2);return[px+x1*r*k,py+y1*r*k]});
   g.strokeStyle=`rgba(245,181,29,${s.z*.38})`;g.beginPath();for(const[i,j]of E){g.moveTo(...P[i]);g.lineTo(...P[j])}g.stroke()}
  const ry=still?-18:Math.sin(t*.0007)*28+mx*40,rx=still?6:Math.sin(t*.0005)*6-my*24;
  c3.style.transform=`translateY(${still?0:Math.sin(t*.0011)*9}px) rotateX(${rx}deg) rotateY(${ry}deg)`;
 }
 if(!still)requestAnimationFrame(draw)}
requestAnimationFrame(draw);

/* tilt the two school doors */
document.querySelectorAll('.door').forEach(d=>{if(still)return;
 d.onpointermove=e=>{const r=d.getBoundingClientRect();d.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg)`};
 d.onpointerleave=()=>d.style.transform=''});
