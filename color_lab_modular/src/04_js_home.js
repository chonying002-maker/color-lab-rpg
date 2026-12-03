/* HOME — RPG Game Login Screen (Bilingual TH/EN) */
const DM=[
  ['ผสมสีส้มจากแดง + เหลือง','w1'],
  ['สร้าง Tint ของสีแดง','w2'],
  ['ชนะเกมจับคู่สีตรงข้าม','w3'],
  ['วาดเส้นหยัก (Zigzag)','w4'],
  ['วาดภาพด้วยสีที่ผสมเอง','w5']
],dm=DM[new Date().getDate()%5];

// ซ่อนแถบเมนูด้านบนอัตโนมัติเมื่ออยู่ที่หน้า Login (#home)
if(!window._loginNavHooked){
  window._loginNavHooked = true;
  const syncHeader = () => {
    const hd = $('.hd');
    const isHome = !location.hash || location.hash === '#home';
    if(hd) hd.style.display = isHome ? 'none' : 'flex';
  };
  window.addEventListener('hashchange', syncHeader);
  setTimeout(syncHeader, 0);
}

R.home = () => {
  const hd = $('.hd');
  if(hd) hd.style.display = 'none';

  const isEn = (typeof LANG !== 'undefined' && LANG === 'en');

  if(!$('#login-rpg-style')){
    const st = document.createElement('style');
    st.id = 'login-rpg-style';
    st.textContent = `
      #home.on {
        top: 14px !important;
        display: flex !important;
        align-items: center;
        justify-content: center;
        background: radial-gradient(circle at 20% 25%, #2b3558 0%, #151a2d 65%, #0c101d 100%);
        border-radius: 24px;
        border: 3px solid #4a5a8a;
        box-shadow: 0 16px 40px rgba(0,0,0,.35);
        overflow: hidden;
        position: absolute;
      }
      #home .lg-lang-bar {
        position: absolute;
        top: 20px;
        right: 24px;
        z-index: 10;
        display: flex;
        gap: 6px;
        background: rgba(15, 23, 42, 0.75);
        padding: 5px;
        border-radius: 999px;
        border: 1.5px solid rgba(255,255,255,0.25);
        backdrop-filter: blur(6px);
      }
      #home .lg-lang-btn {
        border: 0;
        border-radius: 999px;
        padding: 6px 14px;
        font: 700 13px Prompt, sans-serif;
        cursor: pointer;
        background: transparent;
        color: #cbd5e1;
        transition: all .2s;
      }
      #home .lg-lang-btn.on {
        background: var(--y);
        color: #1e1b18;
        box-shadow: 0 2px 8px rgba(255,217,61,.4);
      }
      #home .lg-orbs i {
        position: absolute; border-radius: 50%; filter: blur(40px); opacity: .38; pointer-events: none;
      }
      #home .lg-wrap {
        position: relative; z-index: 2;
        display: flex; align-items: center; gap: 36px;
        width: 100%; max-width: 1040px; padding: 24px 36px;
      }
      #home .lg-left {
        flex: 1.1; text-align: center; color: #fff;
        display: flex; flex-direction: column; align-items: center;
      }
      #home .lg-badge {
        background: rgba(255,217,61,.18); border: 1.5px solid var(--y);
        color: var(--y); padding: 5px 16px; border-radius: 999px;
        font-size: 13px; font-weight: 700; margin-bottom: 10px;
      }
      #home .lg-title {
        font-size: 62px; font-weight: 800; line-height: 1;
        background: linear-gradient(90deg,#FFD93D,#FF9F45,#FF5C5C,#9376E0,#4A90FF);
        -webkit-background-clip: text; background-clip: text; color: transparent;
        filter: drop-shadow(0 6px 14px rgba(0,0,0,.5));
      }
      #home .lg-sub {
        font-size: 19px; font-weight: 600; color: #e2e8f0; margin: 8px 0 14px;
      }
      #home .lg-char {
        height: 270px; width: auto;
        filter: drop-shadow(0 14px 20px rgba(0,0,0,.55));
        animation: lgFloat 3s ease-in-out infinite;
      }
      @keyframes lgFloat {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
      }
      #home .lg-card {
        flex: 0.95;
        background: rgba(255, 255, 255, 0.96);
        color: #2D3436;
        border-radius: 26px;
        border: 4px solid var(--y);
        padding: 28px 30px;
        box-shadow: 0 10px 0 rgba(255,217,61,.35), 0 20px 45px rgba(0,0,0,.45);
      }
      #home .lg-card h2 {
        margin: 0 0 4px; font-size: 24px; font-weight: 800; color: #1e293b;
      }
      #home .lg-field { margin-top: 14px; }
      #home .lg-field label {
        display: block; font-size: 13px; font-weight: 700; color: #475569; margin-bottom: 5px;
      }
      #home .lg-field input {
        width: 100%; padding: 11px 14px; font-size: 15px; font-weight: 600;
        border: 2.5px solid #cbd5e1; border-radius: 14px;
        background: #f8fafc; color: #1e293b; transition: border-color .2s;
      }
      #home .lg-field input:focus {
        outline: none; border-color: var(--b); background: #fff;
      }
      #home .lg-row { display: flex; gap: 12px; }
      #home .lg-btn {
        width: 100%; margin-top: 22px; padding: 15px 20px;
        font-size: 19px; font-weight: 800;
        background: linear-gradient(180deg, #FFE259, #FFA751);
        color: #1e1b18; border: 3px solid #fff; border-radius: 999px;
        box-shadow: 0 6px 0 #c96a1b, 0 12px 24px rgba(255,167,81,.45);
        cursor: pointer; transition: transform .15s;
      }
      #home .lg-btn:hover { transform: translateY(-2px) scale(1.02); }
      #home .lg-btn:active { transform: translateY(4px); box-shadow: none; }
      #home .lg-saved {
        margin-top: 12px; padding: 8px 12px; border-radius: 12px;
        background: #eff6ff; border: 1.5px solid #bfdbfe;
        font-size: 12.5px; color: #1d4ed8; font-weight: 600; text-align: center;
      }
    `;
    document.head.append(st);
  }

  // ดึงข้อมูลเดิมหากเคยกรอกไว้แล้ว
  const rawName = (S.name && S.name !== 'นักทดลองสี') ? S.name : '';
  const match = rawName.match(/^(.*?)\s*\((.*?)\s+(?:เลขที่|No\.)\s*(.*?)\)$/);
  const initNick = match ? match[1] : rawName;
  const initClass = match ? match[2] : (isEn ? 'Grade 7/1' : 'ม.1/1');
  const initNo = match ? match[3] : '';

  const pg = $('#home');
  pg.innerHTML = `
    <div class="lg-lang-bar" title="เปลี่ยนภาษา / Switch Language">
      <button class="lg-lang-btn ${!isEn ? 'on' : ''}" id="btn-th">🇹🇭 ไทย</button>
      <button class="lg-lang-btn ${isEn ? 'on' : ''}" id="btn-en">🇬🇧 EN</button>
    </div>

    <div class="lg-orbs">
      <i style="width:260px;height:260px;background:var(--r);top:-40px;left:8%"></i>
      <i style="width:300px;height:300px;background:var(--b);bottom:-60px;right:10%"></i>
      <i style="width:220px;height:220px;background:var(--p);top:35%;left:42%"></i>
    </div>

    <div class="lg-wrap">
      <div class="lg-left">
        <div class="lg-badge">${isEn ? '🎨 Visual Arts · Grade 7 (M.1)' : '🎨 วิชาทัศนศิลป์ · ระดับชั้นมัธยมศึกษาปีที่ 1'}</div>
        <div class="lg-title">CHROMA QUEST</div>
        <div class="lg-sub">${isEn ? 'Adventure in Color, Line & Composition' : 'การผจญภัยในโลกแห่งสี เส้น และองค์ประกอบศิลป์'}</div>
        <img src="${CATS.teach}" alt="Helper Avatar" class="lg-char" draggable="false">
      </div>

      <div class="lg-card">
        <h2>${isEn ? '⚔️ Adventurer Login' : '⚔️ ลงทะเบียนนักผจญภัย'}</h2>
        <p class="sm" style="color:#64748b">${isEn ? 'Enter your details to save your quest progress and XP.' : 'กรอกข้อมูลของนักเรียนเพื่อบันทึกความคืบหน้าและคะแนนเควสต์'}</p>

        <div class="lg-field">
          <label>${isEn ? 'Nickname or Full Name' : 'ชื่อเล่น หรือ ชื่อ-นามสกุล'}</label>
          <input type="text" id="lg-name" placeholder="${isEn ? 'e.g. Alex / Mint' : 'เช่น น้องมินท์ / ด.ช.ธนกร'}" value="${esc(initNick)}" maxlength="24">
        </div>

        <div class="lg-row">
          <div class="lg-field" style="flex:1.2">
            <label>${isEn ? 'Class / Room' : 'ชั้นเรียน'}</label>
            <input type="text" id="lg-class" placeholder="${isEn ? 'e.g. G.7/1' : 'เช่น ม.1/1'}" value="${esc(initClass)}" maxlength="12">
          </div>
          <div class="lg-field" style="flex:0.8">
            <label>${isEn ? 'No.' : 'เลขที่'}</label>
            <input type="text" id="lg-no" placeholder="${isEn ? 'e.g. 12' : 'เช่น 12'}" value="${esc(initNo)}" maxlength="4">
          </div>
        </div>

        <button class="lg-btn" id="lg-submit">${isEn ? '▶ Enter Quest Map' : '▶ เข้าสู่แผนที่ภารกิจ'}</button>

        ${S.xp > 0 ? `<div class="lg-saved">${isEn ? `✨ Saved data found: <b>Lv.${lvl()}</b> (${S.xp} XP) · Ready to continue!` : `✨ พบข้อมูลเซฟเดิม: <b>Lv.${lvl()}</b> (${S.xp} XP) · กดเข้าเกมเพื่อลุยต่อได้เลย!`}</div>` : ''}
      </div>
    </div>
  `;

  // ปุ่มสลับภาษา TH / EN
  const switchLang = (lang) => {
    if(typeof setLang === 'function'){
      setLang(lang);
    } else {
      window.LANG = lang;
      localStorage.setItem('cl_lang', lang);
    }
    R.home();
  };
  $('#btn-th').onclick = () => switchLang('th');
  $('#btn-en').onclick = () => switchLang('en');

  const doLogin = () => {
    const nick = $('#lg-name').value.trim();
    const cls = $('#lg-class').value.trim();
    const no = $('#lg-no').value.trim();

    if(!nick){
      $('#lg-name').focus();
      $('#lg-name').style.borderColor = 'var(--r)';
      toast(isEn ? 'Please enter your name before starting!' : 'กรุณากรอกชื่อนักผจญภัยก่อนเข้าเกมนะ!');
      return;
    }

    let fullName = nick;
    if(cls || no){
      const noLabel = isEn ? 'No.' : 'เลขที่';
      fullName += ` (${cls}${no ? ' ' + noLabel + ' ' + no : ''})`;
    }

    S.name = fullName;
    save();
    if(typeof updHUD === 'function') updHUD();

    if($('.hd')) $('.hd').style.display = 'flex';
    location.hash = 'map';
  };

  $('#lg-submit').onclick = doLogin;
  $('#lg-name').onkeydown = e => { if(e.key === 'Enter') doLogin(); };
  $('#lg-no').onkeydown = e => { if(e.key === 'Enter') doLogin(); };
};
