import os, json, hashlib

def build():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    manifest_path = os.path.join(base_dir, "manifest.txt")
    # ส่งออกไฟล์ไปที่ index.html ที่หน้าแรกของ Repo เพื่อให้ GitHub Pages อัปเดตอัตโนมัติ
    out_file = os.path.abspath(os.path.join(base_dir, "..", "index.html"))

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
