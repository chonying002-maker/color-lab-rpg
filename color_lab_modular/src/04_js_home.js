/* HOME — RPG Game Login Screen (Chroma Quest + ColorBot) */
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
        background: radial-gradient(circle at 75% 40%, #2b3558 0%, #151a2d 65%, #0c101d 100%);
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
        position: absolute; border-radius: 50%; filter: blur(42px); opacity: .35; pointer-events: none;
      }
      #home .hero-wrap {
        position: relative; z-index: 2;
        display: flex; align-items: center; justify-content: space-between;
        gap: 32px; width: 100%; max-width: 1140px; padding: 20px 44px;
      }

      /* === ฝั่งซ้าย: หัวข้อ CHROMA QUEST + ฟอร์มเข้าสู่เกม === */
      #home .hero-left {
        flex: 1.05;
        color: #fff;
      }
      #home .lg-badge {
        display: inline-block;
        background: rgba(255,217,61,.18); border: 1.5px solid var(--y);
        color: var(--y); padding: 4px 14px; border-radius: 999px;
        font-size: 12.5px; font-weight: 700; margin-bottom: 10px;
      }
      #home .hero-left h1 {
        margin: 0;
        font-size: 56px;
        font-weight: 800;
        line-height: 1.05;
        background: linear-gradient(90deg, #FFD93D, #FF9F45, #FF5C5C, #9376E0, #4A90FF);
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
        filter: drop-shadow(0 4px 12px rgba(0,0,0,.45));
      }
      #home .hero-left .hero-desc {
        font-size: 20px;
        font-weight: 600;
        color: #e2e8f0;
        margin: 8px 0 18px;
      }
      #home .lg-card {
        background: rgba(255, 255, 255, 0.96);
        color: #2D3436;
        border-radius: 24px;
        border: 3.5px solid var(--y);
        padding: 20px 24px;
        box-shadow: 0 8px 0 rgba(255,217,61,.35), 0 18px 36px rgba(0,0,0,.4);
      }
      #home .lg-field { margin-bottom: 12px; }
      #home .lg-field label {
        display: block; font-size: 12.5px; font-weight: 700; color: #475569; margin-bottom: 4px;
      }
      #home .lg-field input {
        width: 100%; padding: 9px 13px; font-size: 14.5px; font-weight: 600;
        border: 2px solid #cbd5e1; border-radius: 12px;
        background: #f8fafc; color: #1e293b; transition: border-color .2s;
      }
      #home .lg-field input:focus {
        outline: none; border-color: var(--b); background: #fff;
      }
      #home .lg-row { display: flex; gap: 12px; }
      #home .lg-btn {
        width: 100%; margin-top: 8px; padding: 14px 20px;
        font-size: 19px; font-weight: 800;
        background: linear-gradient(180deg, #FFE259, #FFA751);
        color: #1e1b18; border: 3px solid #fff; border-radius: 999px;
        box-shadow: 0 5px 0 #c96a1b, 0 10px 20px rgba(255,167,81,.45);
        cursor: pointer; transition: transform .15s;
      }
      #home .lg-btn:hover { transform: translateY(-2px) scale(1.02); }
      #home .lg-btn:active { transform: translateY(4px); box-shadow: none; }
      #home .lg-saved {
        margin-top: 10px; padding: 6px 10px; border-radius: 10px;
        background: #eff6ff; border: 1.5px solid #bfdbfe;
        font-size: 12px; color: #1d4ed8; font-weight: 600; text-align: center;
      }

      /* === ฝั่งขวา: ColorBot & Animations === */
      #home .hero-right {
        flex: 0.95;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      #home .colorbot-wrapper {
        position: relative;
        width: 400px;
        height: 480px;
        display: flex;
        justify-content: center;
        align-items: center;
      }
      #home .colorbot {
        width: 320px;
        height: auto;
        object-fit: contain;
        position: relative;
        z-index: 2;
        filter: drop-shadow(0 16px 24px rgba(0,0,0,.55));
        animation: floatBot 4s ease-in-out infinite, tiltBot 5s ease-in-out infinite;
      }
      #home .colorbot-ring {
        position: absolute;
        bottom: 36px;
        width: 185px;
        height: 34px;
        border-radius: 50%;
        background: linear-gradient(90deg, #00e5ff, #7c4dff, #ff4dd2, #ffd600, #00e5ff);
        filter: blur(8px);
        opacity: .85;
        animation: pulseRing 3s ease-in-out infinite;
        z-index: 1;
      }
      #home .speech-bubble {
        position: absolute;
        top: 18px;
        right: -25px;
        width: 225px;
        background: #ffffff;
        color: #2D3436;
        padding: 16px 18px;
        border-radius: 22px;
        border: 3px solid #00e5ff;
        box-shadow: 0 15px 35px rgba(0,0,0,.28);
        z-index: 3;
        animation: speechFloat 4s ease-in-out infinite;
      }
      #home .speech-bubble h3 {
        margin: 0 0 8px;
        font-size: 16px;
        color: #6a1b9a;
      }
      #home .speech-bubble p {
        margin: 0 0 6px;
        font-size: 13.5px;
        line-height: 1.4;
      }
      #home .speech-bubble span {
        display: block;
        font-size: 12.5px;
        font-weight: 600;
        color: #5f6368;
      }
      @keyframes floatBot {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
      }
      @keyframes tiltBot {
        0%, 100% { rotate: -2deg; }
        50% { rotate: 2deg; }
      }
      @keyframes pulseRing {
        0%, 100% { transform: scale(1); opacity: .7; }
        50% { transform: scale(1.15); opacity: 1; }
      }
      @keyframes speechFloat {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-8px); }
      }
    `;
    document.head.append(st);
  }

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
      <i style="width:260px;height:260px;background:var(--r);top:-40px;left:5%"></i>
      <i style="width:320px;height:320px;background:var(--b);bottom:-60px;right:8%"></i>
      <i style="width:240px;height:240px;background:var(--p);top:30%;right:35%"></i>
    </div>

    <section class="hero-wrap">
      <div class="hero-left">
        <div class="lg-badge">${isEn ? '🎨 Visual Arts · Grade 7 (M.1)' : '🎨 วิชาทัศนศิลป์ · ระดับชั้นมัธยมศึกษาปีที่ 1'}</div>
        <h1>
          CHROMA QUEST
        </h1>
        <p class="hero-desc">
          ${isEn ? 'Adventure in the World of Visual Elements' : 'ผจญภัยในโลกทัศนธาตุ'}
        </p>

        <div class="lg-card">
          <div class="lg-field">
            <label>${isEn ? 'Adventurer Name (Nickname / Full Name)' : 'ชื่อนักผจญภัย (ชื่อเล่น หรือ ชื่อ-นามสกุล)'}</label>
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

          <button class="lg-btn" id="lg-submit">
            ${isEn ? '▶ Start Adventure' : '▶ เริ่มผจญภัย'}
          </button>

          ${S.xp > 0 ? `<div class="lg-saved">${isEn ? `✨ Saved data: <b>Lv.${lvl()}</b> (${S.xp} XP)` : `✨ พบข้อมูลเซฟเดิม: <b>Lv.${lvl()}</b> (${S.xp} XP) · กดเริ่มผจญภัยเพื่อลุยต่อ!`}</div>` : ''}
        </div>
      </div>

