/* school life wheel */
const life=[['Sport','Football, athletics and inter-house games','#146c54'],['Science club','Experiments and projects','#1c46a8'],['Music and drama','Choir, dance and stage','#8a2f6b'],['Debate','Speaking with confidence','#a9461b'],['Coding','Computers and problem solving','#0f6b80'],['Cultural day','Celebrating our heritage','#7a5a00']];
$('#spin').innerHTML=life.map((l,i)=>`<div class="face" style="background:${l[2]};transform:rotateY(${i*60}deg) translateZ(210px)">${l[0]}<span>${l[1]}</span></div>`).join('');
let turn=0;const go=d=>{turn+=d;$('#spin').style.transform=`translateZ(-210px) rotateY(${-turn*60}deg)`};go(0);$('#prev').onclick=()=>go(-1);$('#next').onclick=()=>go(1);
