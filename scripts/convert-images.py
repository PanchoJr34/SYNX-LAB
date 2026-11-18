"""Convierte imágenes generadas (Gemini/ChatGPT) a WebP optimizado y las mueve a su ruta final.
Uso: python scripts/convert-images.py  (edita MAPPING para nuevas imágenes)"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public/images/gemini images"
MAPPING = {
    "1bzk8j1bzk8j1bzk": ("process/step-1-diagnostico.webp", 512),
    "4klo364klo364klo": ("process/step-2-propuesta.webp", 512),
    "fmfcfjfmfcfjfmfc": ("process/step-3-diseno.webp", 512),
    "sairk1sairk1sair": ("process/step-4-desarrollo.webp", 512),
    "q2s7njq2s7njq2s7": ("process/step-5-lanzamiento.webp", 512),
    "jlm57djlm57djlm5": ("projects/proy-crm.webp", 1200),
    "fomk4efomk4efomk": ("projects/proy-rrhh.webp", 1200),
    "vof6d0vof6d0vof6": ("projects/proy-nom059.webp", 1200),
    "wc965twc965twc96": ("projects/proy-erp-bot.webp", 1200),
    "3gby9e3gby9e3gby": ("projects/proy-logistica.webp", 1200),
    "clwle6clwle6clwl": ("projects/proy-agente-ia.webp", 1200),
    "cr216vcr216vcr21": ("mentorias/mentoria-tesis.webp", 1200),
    "b4t5tcb4t5tcb4t5": ("mentorias/mentoria-codigo.webp", 1200),
    "un920hun920hun92": ("subpages/ar-muebles.webp", 1200),
    "lq2mtvlq2mtvlq2m": ("subpages/soporte-db.webp", 1200),
}

ok = 0
for key, (dest, max_w) in MAPPING.items():
    src = SRC / f"Gemini_Generated_Image_{key}.jpg"
    if not src.exists():
        print("FALTA", src.name); continue
    out = ROOT / "public/images" / dest
    out.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as im:
        im = im.convert("RGB")
        if im.width > max_w:
            im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
        im.save(out, "WEBP", quality=85, method=6)
    with Image.open(out) as chk:
        chk.verify()
    print(f"OK {src.name} -> {dest} ({out.stat().st_size // 1024} KB)")
    ok += 1
print(f"{ok}/{len(MAPPING)} convertidas")
