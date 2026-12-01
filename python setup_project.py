import os
import json
import hashlib

SRC_FILE = "color-lab.html"
OUT_DIR = "color_lab_modular"

def sha256_bytes(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()

def main():
    if not os.path.exists(SRC_FILE):
        print(f"❌ ไม่พบไฟล์ {SRC_FILE} กรุณาวางสคริปต์นี้ในโฟลเดอร์เดียวกับ {SRC_FILE}")
        return

    with open(SRC_FILE, "rb") as f:
        orig_bytes = f.read()

    text = orig_bytes.decode("utf-8")

    # 1. กำหนดจุดตัดโมดูลตามป้ายกำกับเดิมในโค้ด
    markers = [
        ("src/00_head_and_css.html", None),
        ("src/01_body_html.html", "<body>"),
        ("src/02_js_core.js", "<script>\nconst $="),
        ("src/03_js_nav.js", "/* nav */"),
        ("src/04_js_home.js", "/* HOME */"),
        ("src/05_js_map.js", "/* MAP */"),
        ("src/06_js_w1_wheel.js", "/* W1 — paper color wheel + brush */"),
        ("src/07_js_w2_lab.js", "/* W2 */"),
        ("src/08_js_w3_harmony.js", "/* W3 */"),
        ("src/09_js_w4_lines.js", "/* W4 */"),
        ("src/10_js_w5_studio.js", "/* W5 STUDIO */"),
        ("src/11_js_analysis.js", "/* ANALYSIS */"),
        ("src/12_js_lib.js", "/* LIB */"),
        ("src/13_js_quiz.js", "/* QUIZ */"),
        ("src/14_js_comp.js", "/* COMPOSITION */"),
        ("src/15_js_npc.js", "/* NPC: PainterCatNPC */"),
        ("src/16_js_gal_ach_me.js", "/* GALLERY / ACH / ME */"),
        ("src/17_js_i18n_boot.js", "/* I18N */"),
    ]

    positions = []
    search_start = 0
    for filename, marker in markers:
        if marker is None:
            positions.append((filename, 0))
        else:
            idx = text.find(marker, search_start)
            if idx == -1:
                idx = text.find(marker.replace("\n", "\r\n"), search_start)
            if idx == -1:
                print(f"❌ หาจุดตัดไม่พบ: {marker}")
                return
            positions.append((filename, idx))
            search_start = idx + 1

    os.makedirs(os.path.join(OUT_DIR, "src"), exist_ok=True)
    os.makedirs(os.path.join(OUT_DIR, "data"), exist_ok=True)

    # 2. ตัดและบันทึกไฟล์โค้ดย่อย
    manifest_list = []
    chunks = {}
    for i in range(len(positions)):
        fname, start_idx = positions[i]
        end_idx = positions[i + 1][1] if i + 1 < len(positions) else len(text)
        chunk = text[start_idx:end_idx]
        chunks[fname] = chunk
        manifest_list.append(fname)

    # 3. แยกข้อมูล JSON (รอบที่ 2: dict.json, quiz.json, tips.json)
    # 3.1 แยก DICT จาก 17_js_i18n_boot.js
    i18n_code = chunks["src/17_js_i18n_boot.js"]
    d_start = i18n_code.find("const DICT={") + len("const DICT=")
    d_end = i18n_code.find(";\nlet LANG=")
    if d_end == -1:
        d_end = i18n_code.find(";\r\nlet LANG=")
    dict_raw = i18n_code[d_start:d_end]
    dict_obj = json.loads(dict_raw)
    with open(os.path.join(OUT_DIR, "data", "dict.json"), "w", encoding="utf-8") as f:
        json.dump(dict_obj, f, ensure_ascii=False, indent=2)
    chunks["src/17_js_i18n_boot.js"] = i18n_code[:d_start] + "{{DATA_DICT}}" + i18n_code[d_end:]

    # 3.2 แยก QB (คลังข้อสอบ) จาก 13_js_quiz.js
    quiz_code = chunks["src/13_js_quiz.js"]
    q_start = quiz_code.find("const QB=[") + len("const QB=")
    q_end = quiz_code.find(";\nconst shuf=")
    if q_end == -1:
        q_end = quiz_code.find(";\r\nconst shuf=")
    qb_raw = quiz_code[q_start:q_end]
    # แปลง single quote เป็น double quote เฉพาะโครงสร้าง JSON
    qb_obj = eval(qb_raw) 
    with open(os.path.join(OUT_DIR, "data", "quiz.json"), "w", encoding="utf-8") as f:
        json.dump(qb_obj, f, ensure_ascii=False, indent=2)
    chunks["src/13_js_quiz.js"] = quiz_code[:q_start] + "{{DATA_QUIZ}}" + quiz_code[q_end:]

    # 3.3 แยก TIPS (คำพูดน้องแมว) จาก 15_js_npc.js
    npc_code = chunks["src/15_js_npc.js"]
    t_start = npc_code.find("const TIPS={") + len("const TIPS=")
    t_end = npc_code.find(";\nfunction npcPage")
    if t_end == -1:
        t_end = npc_code.find(";\r\nfunction npcPage")
    tips_raw = npc_code[t_start:t_end]
    tips_obj = eval(tips_raw)
    with open(os.path.join(OUT_DIR, "data", "tips.json"), "w", encoding="utf-8") as f:
        json.dump(tips_obj, f, ensure_ascii=False, indent=2)
    chunks["src/15_js_npc.js"] = npc_code[:t_start] + "{{DATA_TIPS}}" + npc_code[t_end:]

    # บันทึกไฟล์โค้ดทั้งหมดลง src/
    for fname, content in chunks.items():
        with open(os.path.join(OUT_DIR, fname), "wb") as f:
            f.write(content.encode("utf-8"))

    # 4. สร้าง manifest.txt
    with open(os.path.join(OUT_DIR, "manifest.txt"), "w", encoding="utf-8") as f:
        f.write("\n".join(manifest_list) + "\n")

    # 5. สร้าง build.py (ประกอบไฟล์ + ฝังข้อมูล JSON กลับเข้าไปในโค้ด)
    build_code = '''import os, json, hashlib

def build():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    manifest_path = os.path.join(base_dir, "manifest.txt")
    out_file = os.path.join(base_dir, "color-lab.html")

    with open(os.path.join(base_dir, "data", "dict.json"), "r", encoding="utf-8") as f:
        dict_str = json.dumps(json.load(f), ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(base_dir, "data", "quiz.json"), "r", encoding="utf-8") as f:
        quiz_str = json.dumps(json.load(f), ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(base_dir, "data", "tips.json"), "r", encoding="utf-8") as f:
        tips_str = json.dumps(json.load(f), ensure_ascii=False, separators=(",", ":"))

    with open(manifest_path, "r", encoding="utf-8") as f:
        parts = [line.strip() for line in f if line.strip() and not line.startswith("#")]

    combined_text = []
    for rel_path in parts:
        with open(os.path.join(base_dir, rel_path), "r", encoding="utf-8") as pf:
            txt = pf.read()
            txt = txt.replace("{{DATA_DICT}}", dict_str)
            txt = txt.replace("{{DATA_QUIZ}}", quiz_str)
            txt = txt.replace("{{DATA_TIPS}}", tips_str)
            combined_text.append(txt)

    final_bytes = "".join(combined_text).encode("utf-8")
    with open(out_file, "wb") as out:
        out.write(final_bytes)

    h = hashlib.sha256(final_bytes).hexdigest()
    print(f"✅ ประกอบไฟล์สำเร็จ: {out_file}")
    print(f"📏 ขนาดไฟล์: {len(final_bytes):,} bytes")
    print(f"🔑 SHA-256: {h}")

if __name__ == "__main__":
    build()
'''
    with open(os.path.join(OUT_DIR, "build.py"), "w", encoding="utf-8") as f:
        f.write(build_code)

    # 6. สร้าง ARCHITECTURE.md และ CHANGELOG.md
    arch_md = """# สถาปัตยกรรมโปรเจกต์ (ARCHITECTURE.md)

## โครงสร้างโฟลเดอร์
- `manifest.txt` : ลำดับการประกอบไฟล์ (ห้ามสลับลำดับเพราะตัวแปรอยู่ใน Global Scope เดียวกัน)
- `build.py` : สคริปต์รวมไฟล์ `src/*` และ `data/*.json` ให้เป็น `color-lab.html` ไฟล์เดียว
- `data/dict.json` : พจนานุกรมคำแปลภาษาไทย-อังกฤษ (ใช้ใน `17_js_i18n_boot.js`)
- `data/quiz.json` : คลังข้อสอบสำหรับโหมด Quiz และ Speed Round (ใช้ใน `13_js_quiz.js`)
- `data/tips.json` : บทพูดและคำแนะนำของน้องแมวจิตรกรในแต่ละหน้า (ใช้ใน `15_js_npc.js`)

## โมดูลที่ใช้ร่วมกัน (Shared Modules - แก้ไขต้องระวังผลกระทบข้ามหน้า)
1. **เครื่องยนต์สี (`02_js_core.js` & `06_js_w1_wheel.js`)**: `mixK()`, `c2r()`, `rgb()`, `hx()`, `LUT` -> ถูกเรียกใช้ใน W1, W2, W3, W5 และ Analysis
2. **วงล้อสี (`06_js_w1_wheel.js`)**: `wheelSVG()` -> ถูกใช้สร้างวงล้อในหน้า W1, W3 และ W5
3. **ตัวตรวจจับเส้น (`09_js_w4_lines.js`)**: `cls()`, `dashed()`, `plen()` -> ถูกใช้ทั้งในหน้าฝึกเส้น W4, โหมด Quiz และระบบวิเคราะห์ผลงาน (`11_js_analysis.js`)
4. **ผู้ช่วยน้องแมว (`15_js_npc.js`)**: `npc()`, `npcSay()`, `npcUp()` -> ถูกเรียกแจ้งเตือนจากทุกหน้า
5. **ระบบแปลภาษา (`17_js_i18n_boot.js`)**: `T_()`, `MutationObserver` -> แปลข้อความภาษาไทยเป็นอังกฤษอัตโนมัติทั้งแอป
"""
    with open(os.path.join(OUT_DIR, "ARCHITECTURE.md"), "w", encoding="utf-8") as f:
        f.write(arch_md)

    changelog_md = """# บันทึกการเปลี่ยนแปลง (CHANGELOG.md)

## [v1.0.0-modular] - แยกโครงสร้างโมดูลเริ่มต้น
- แยกซอร์สโค้ดจาก `color-lab.html` ออกเป็น 18 โมดูลย่อยในโฟลเดอร์ `src/`
- แยกข้อมูล `dict.json`, `quiz.json`, `tips.json` ลงในโฟลเดอร์ `data/`
- สร้างระบบ `build.py` และ `manifest.txt` โดยไม่เปลี่ยนแปลงพฤติกรรม UI/UX เดิม
"""
    with open(os.path.join(OUT_DIR, "CHANGELOG.md"), "w", encoding="utf-8") as f:
        f.write(changelog_md)

    # 7. ทดสอบรัน build.py ทันที
    import subprocess, sys
    subprocess.run([sys.executable, os.path.join(OUT_DIR, "build.py")], check=True)
    print("🎉 สร้างโฟลเดอร์ color_lab_modular/ เสร็จสมบูรณ์พร้อมใช้งาน!")

if __name__ == "__main__":
    main()
