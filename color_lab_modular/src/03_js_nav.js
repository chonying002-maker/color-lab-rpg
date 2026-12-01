/* nav */
const PG=[['home','🏠','HOME'],['lib','📚','คลังความรู้'],['quiz','🧠','Quiz/Game'],['map','🗺️','แผนที่'],['w1','🎨','สำรวจสี'],['w2','🧪','แล็บ'],['w3','🎡','ทฤษฎี'],['w4','✏️','เส้น'],['comp','📐','องค์ประกอบ'],['w5','🖌️','สตูดิโอ'],['gal','🖼️','แกลเลอรี'],['ach','🏆','รางวัล'],['me','⚙️','ฉัน']];
$('#nav').innerHTML=PG.map(p=>`<button class="nb" data-p="${p[0]}"><span>${p[1]}</span>${p[2]}</button>`).join('')+'<button class="nb" id="lgb" data-nt aria-label="Language"></button>';
$('#nav').onclick=e=>{const b=e.target.closest('.nb');if(b)b.id=='lgb'?setLang(LANG=='th'?'en':'th'):location.hash=b.dataset.p};
$('#hud').onclick=()=>location.hash='me';
const R={};let curP='home';function show(id){if(!PG.some(p=>p[0]==id))id='home';$$('.pg').forEach(s=>s.classList.toggle('on',s.id==id));$$('.nb').forEach(b=>b.classList.toggle('on',b.dataset.p==id));curP=id;R[id]&&R[id]();npcPage(id)}
addEventListener('hashchange',()=>show(location.hash.slice(1)));
function fit(){const s=Math.min(innerWidth/1280,innerHeight/720);$('#stage').style.transform=`translate(${(innerWidth-1280*s)/2}px,${(innerHeight-720*s)/2}px) scale(${s})`}addEventListener('resize',fit);
