/* portal */
const CLASSES=['Primary 1','Primary 2','Primary 3','Primary 4','Primary 5','Primary 6','JSS 1','JSS 2','JSS 3',,'SS 1','SS 2','SS3'];
const SUBJECTS = {
  'Primary 1': [
    'English',
    'Mathematics',
    'Basic Science',
    'Social Studies',
    'Creative Arts'
  ],

  'Primary 2': [
    'English',
    'Mathematics',
    'Basic Science',
    'Social Studies',
    'Creative Arts'
  ],

  'Primary 3': [
    'English',
    'Mathematics',
    'Basic Science',
    'Social Studies',
    'Creative Arts'
  ],

  'Primary 4': [
    'English',
    'Mathematics',
    'Basic Science',
    'Social Studies',
    'Creative Arts'
  ],

  'Primary 5': [
    'English',
    'Mathematics',
    'Basic Science',
    'Social Studies',
    'Creative Arts'
  ],

  'Primary 6': [
    'English',
    'Mathematics',
    'Basic Science',
    'Social Studies',
    'Creative Arts'
  ],

  'JSS 1': [
    'English',
    'Mathematics',
    'Basic Science',
    'Basic Technology',
    'Civic Education',
    'Business Studies'
  ],

  'JSS 2': [
    'English',
    'Mathematics',
    'Basic Science',
    'Basic Technology',
    'Civic Education',
    'Business Studies'
  ],

  'JSS 3': [
    'English',
    'Mathematics',
    'Basic Science',
    'Basic Technology',
    'Civic Education',
    'Business Studies'
  ],

  'SS 1': [
    'English',
    'Mathematics',
    'Biology',
    'Economics',
    'Civic Education',
    'Computer Studies'
  ],

  'SS 2': [
    'English',
    'Mathematics',
    'Biology',
    'Economics',
    'Civic Education',
    'Computer Studies'
  ],

  'SS 3': [
    'English',
    'Mathematics',
    'Biology',
    'Economics',
    'Civic Education',
    'Computer Studies'
  ]
};
const made=[['Ada Sample','Primary 4'],['Bola Example','Primary 4'],['Chidi Demo','Primary 4'],['Dayo Sample','JSS 2'],['Efe Example','JSS 2'],['Femi Demo','JSS 2'],['Grace Sample','SS 1'],['Halima Example','SS 1'],['Ife Demo','SS 1']];
let pupils=made.map(([name,cls],i)=>({id:i+1,name,cls,att:58-i%4,scores:SUBJECTS[cls].map((_,j)=>[22+(i*7+j*5)%17,30+(i*11+j*7)%28])}));
try{const s=JSON.parse(localStorage.getItem('jathel-demo'));if(Array.isArray(s)&&s.length)pupils=s}catch(e){}
const save=()=>{try{localStorage.setItem('jathel-demo',JSON.stringify(pupils))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const total=s=>s[0]+s[1],avg=p=>p.scores.reduce((a,s)=>a+total(s),0)/p.scores.length;
function grade(n,cls){const t=cls.startsWith('SS')?[[75,'A1','Excellent'],[70,'B2','Very good'],[65,'B3','Good'],[60,'C4','Credit'],[55,'C5','Credit'],[50,'C6','Credit'],[45,'D7','Pass'],[40,'E8','Pass'],[0,'F9','Fail']]:[[70,'A','Excellent'],[60,'B','Very good'],[50,'C','Good'],[45,'D','Fair'],[40,'E','Pass'],[0,'F','Needs help']];return t.find(x=>n>=x[0])}
const ord=n=>n+(['th','st','nd','rd'][(n%100>>3^1)&&n%10]||'th');
const cls=$('#cls'),who=$('#who');cls.innerHTML=CLASSES.map(c=>`<option>${c}</option>`).join('');
const inClass=()=>pupils.filter(p=>p.cls===cls.value);
const current=()=>pupils.find(p=>p.id==who.value);
function roll(){$('#roll').innerHTML='<tr><th>Admission no.</th><th>Name</th><th>Class</th><th>Days present (of 60)</th><th>Average</th></tr>'+inClass().map(p=>`<tr><td>DEMO/${String(p.id).padStart(3,'0')}</td><td>${esc(p.name)}</td><td>${p.cls}</td><td>${p.att??'Not recorded'}</td><td>${avg(p).toFixed(1)}</td></tr>`).join('')}
function sheet(){const p=current();$('#scores').innerHTML='<tr><th>Subject</th><th>Test (40)</th><th>Exam (60)</th></tr>'+SUBJECTS[p.cls].map((s,j)=>`<tr><td>${s}</td>${[40,60].map((m,k)=>`<td><input type="number" min="0" max="${m}" value="${p.scores[j][k]}" data-j="${j}" data-k="${k}" aria-label="${s} ${k?'exam':'test'}"></td>`).join('')}</tr>`).join('')}
function card(){const p=current(),all=inClass(),a=avg(p),pos=1+all.filter(q=>avg(q)>a).length;
$('#card').innerHTML=`<div class="top"><svg viewBox="0 0 200 224"><use href="#crest"/></svg><div><h2 style="margin:0">Jathel Academy</h2><p>Termly report card (sample)</p></div></div>
<div class="facts"><span><b>Name:</b> ${esc(p.name)}</span><span><b>Class:</b> ${p.cls}</span><span><b>Term:</b> First term</span><span><b>Days present:</b> ${p.att??'Not recorded'}</span></div>
<div class="scroll"><table class="grid"><tr><th>Subject</th><th>Test</th><th>Exam</th><th>Total</th><th>Grade</th><th>Remark</th></tr>${p.scores.map((s,j)=>{const g=grade(total(s),p.cls);return`<tr><td>${SUBJECTS[p.cls][j]}</td><td>${s[0]}</td><td>${s[1]}</td><td>${total(s)}</td><td>${g[1]}</td><td>${g[2]}</td></tr>`}).join('')}</table></div>
<div class="facts"><span><b>Average:</b> ${a.toFixed(1)}%</span><span><b>Position:</b> ${ord(pos)} of ${all.length}</span></div>
<p style="margin-top:1.5rem">Class teacher: ____________________</p><p style="margin-top:1rem">Head of school: ____________________</p>`}
function pupilList(pick){who.innerHTML=inClass().map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('');if(pick)who.value=pick;roll();sheet();card()}
cls.onchange=()=>pupilList();who.onchange=()=>{sheet();card()};
$('#scores').oninput=e=>{const i=e.target,v=Math.max(0,Math.min(+i.max,Math.round(+i.value||0)));current().scores[i.dataset.j][i.dataset.k]=v;save();roll();card()};
$('#scores').onchange=e=>{e.target.value=current().scores[e.target.dataset.j][e.target.dataset.k]};
$('#add').onclick=()=>{const n=$('#newname').value.trim();if(!n)return $('#newname').focus();const id=Math.max(...pupils.map(p=>p.id))+1;pupils.push({id,name:n,cls:cls.value,att:null,scores:SUBJECTS[cls.value].map(()=>[0,0])});save();$('#newname').value='';pupilList(id)};
$('#print').onclick=()=>{if(self!==top){$('#pmsg').textContent='Printing is blocked in this preview. It works when the site runs on its own web address.';return}print()};
pupilList();
