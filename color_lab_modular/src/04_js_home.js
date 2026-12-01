/* HOME — RPG Adventure Lobby */
const DM=[
  ['ผสมสีส้มจากแดง + เหลือง','w1'],
  ['สร้าง Tint ของสีแดง','w2'],
  ['ชนะเกมจับคู่สีตรงข้าม','w3'],
  ['วาดเส้นหยัก (Zigzag)','w4'],
  ['วาดภาพด้วยสีที่ผสมเอง','w5']
],dm=DM[new Date().getDate()%5];

R.home=()=>{
  if(!$('#home-rpg-style')){
    const st=document.createElement('style');
    st.id='home-rpg-style';
    st.textContent=`
      #home .rpg-hero{
        flex:1.5;
        background:radial-gradient(circle at 25% 30%, #2b3558 0%, #171c2e 65%, #0f1322 100%);
        color:#fff;
        padding:26px 32px;
        position:relative;
        overflow:hidden;
        border:3px solid #4a5a8a;
        display:flex;
        flex-direction:column;
        justify-content:space-between;
      }
      #home .rpg-badge{
        display:inline-flex;align-items:center;gap:6px;
        background:rgba(255,217,61,.18);border:1.5px solid var(--y);
        color:var(--y);padding:4px 14px;border-radius:999px;
        font-size:12px;font-weight:700;letter-spacing:.5px;
      }
      #home .rpg-title{
        font-size:56px;font-weight:800;line-height:1.05;margin:10px 0 4px;
        background:linear-gradient(90deg,#FFD93D,#FF9F45,#FF5C5C,#9376E0,#4A90FF);
        -webkit-background-clip:text;background-clip:text;color:transparent;
        filter:drop-shadow(0 4px 12px rgba(0,0,0,.45));
      }
      #home .rpg-sub{font-size:20px;font-weight:600;color:#e2e8f0;margin-bottom:8px}
      #home .rpg-stats{display:flex;gap:10px;margin:14px 0 18px}
      #home .rpg-pill{
        background:rgba(255,255,255,.1);backdrop-filter:blur(4px);
        border:1px solid rgba(255,255,255,.2);border-radius:14px;
        padding:8px 14px;font-size:13px;font-weight:600;
      }
      #home .rpg-start{
        font-size:20px;font-weight:800;padding:15px 38px;
        background:linear-gradient(180deg,#FFE259,#FFA751);
        color:#1e1b18;border:3px solid #fff;
        box-shadow:0 6px 0 #c96a1b, 0 12px 24px rgba(255,167,81,.4);
        transition:transform .15s;
      }
      #home .rpg-start:hover{transform:translateY(-2px) scale(1.03)}
      #home .rpg-start:active{transform:translateY(4px);box-shadow:none}
      #home .rpg-cat{
        position:absolute;right:22px;bottom:14px;
        display:flex;align-items:flex-end;gap:10px;z-index:2;
      }
      #home .rpg-dialog{
        background:#fff;color:#2D3436;border:3px solid var(--o);
        padding:12px 16px;border-radius:20px;max-width:225px;
        box-shadow:0 6px 0 rgba(0,0,0,.25);font-size:13px;font-weight:600;
        position:relative;margin-bottom:24px;
      }
      #home .rpg-dialog:after{
        content:"";position:absolute;right:-10px;bottom:18px;
        width:14px;height:14px;background:#fff;
        border-top:3px solid var(--o);border-right:3px solid var(--o);
        transform:rotate(45deg);
      }
      #home .rpg-orbs i{
        position:absolute;border-radius:50%;filter:blur(28px);opacity:.35;pointer-events:none;
      }
      #home .q-card{border:2.5px solid var(--o);background:linear-gradient(135deg,var(--sf),color-mix(in srgb,var(--y) 12%,var(--sf)))}
      #home .q-reward{display:inline-block;background:var(--y);color:#222;font-size:11px;font-weight:700;padding:2px 8px;border-radius:8px;margin-left:6px}
    `;
    document.head.append(st);
  }

  const hero = $('#home .hero');
  if(hero){
    hero.classList.add('rpg-hero');
    hero.innerHTML = `
      <div class="rpg-orbs">
        <i style="width:180px;height:180px;background:var(--r);top:-30px;right:120px"></i>
        <i style="width:200px;height:200px;background:var(--b);bottom:-40px;left:40px"></i>
        <i style="width:150px;height:150px;background:var(--p);top:40%;right:30%"></i>
      </div>
      <div style="position:relative;z-index:2">
        <div class="rpg-badge">⚔️ นักผจญภัย: <span id="hn">${esc(S.name)}</span> · Lv.${lvl()}</div>
        <div class="rpg-title">CHROMA QUEST</div>
        <div class="rpg-sub">ภารกิจพิชิตโลกแห่งสีสันและทัศนศิลป์</div>
        <p style="color:#cbd5e1;font-size:14px;max-width:480px">
          ฝึกฝนเวทมนตร์การผสมสี ควบคุมพลังแห่งเส้น และจัดองค์ประกอบภาพ เพื่อก้าวสู่ระดับปรมาจารย์!
        </p>
        <div class="rpg-stats">
          <div class="rpg-pill">🎨 สีที่ปลดล็อก: <b>${S.hues.length}/12</b></div>
          <div class="rpg-pill">✏️ วิชาเส้น: <b>${S.lines.length}/9</b></div>
          <div class="rpg-pill">🏆 เหรียญตรา: <b>${S.ach.length}/${AC.length}</b></div>
        </div>
        <button class="btn rpg-start" onclick="location.hash='map'">▶ เริ่มการผจญภัย</button>
      </div>
      <div class="rpg-cat">
        <div class="rpg-dialog" id="cat"></div>
        <img id="hcat" alt="น้องแมวจิตรกร" draggable="false" style="height:175px;width:auto;filter:drop-shadow(0 8px 12px rgba(0,0,0,.5))">
      </div>
    `;
  }

  const [dmText, dmTarget] = dm;
  $('#hcat').src = CATS.teach;
  $('#cat').textContent = `เมี๊ยว~ ยินดีต้อนรับสู่กิลด์! ตอนนี้เจ้าปลดล็อกสีได้ ${S.hues.length}/12 สีแล้ว พร้อมออกลุยด่านต่อไปหรือยัง?`;

  const dmCard = $('#dm')?.closest('.card');
  if(dmCard) dmCard.classList.add('q-card');
  $('#dm').innerHTML = `<b>${esc(dmText)}</b> <span class="q-reward">+50 XP</span>`;
  $('#dmb').textContent = '⚔️ รับภารกิจนี้';
  $('#dmb').onclick = () => location.hash = dmTarget;

  $('#info').innerHTML = INFO.map(([ico, title, desc]) => `
    <div style="background:var(--bg);padding:8px 10px;border-radius:12px;margin-bottom:8px;border-left:4px solid var(--b)">
      <div style="font-size:13px;font-weight:700">${ico} ${esc(title)}</div>
      <div class="sm" style="margin-top:2px">${esc(desc)}</div>
    </div>
  `).join('');

  $('#quick').innerHTML = [
    ['map', '🗺️ แผนที่ด่าน'],
    ['w5', '🖌️ สตูดิโอ'],
    ['gal', '🖼️ คลังผลงาน'],
    ['ach', '🏅 เกียรติยศ']
  ].map(([hash, label]) => `<button class="btn alt" style="flex:1;padding:8px 10px;font-size:12.5px" onclick="location.hash='${hash}'">${label}</button>`).join('');
};
