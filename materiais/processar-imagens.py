"""Gera as imagens otimizadas do site a partir dos materiais originais.
Uso: python materiais/processar-imagens.py  (na raiz do projeto)"""
import cv2, glob, os
from PIL import Image, ImageEnhance, ImageFilter

OUT = 'assets/img/obras'

def save(im, base, widths=(800, 1400), q=80):
    im = im.convert('RGB')
    for w in widths:
        if im.width < w * 0.9 and w != widths[0]:
            continue
        r = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(f'{base}-{w}.webp', 'WEBP', quality=q, method=6)

def polish(im, contrast=1.04, sharp=True):
    im = ImageEnhance.Contrast(im).enhance(contrast)
    if sharp:
        im = im.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60, threshold=2))
    return im

def sharpest(cap, center, span):
    best, frame = -1, None
    for f in range(max(0, center - span), center + span, 3):
        cap.set(1, f); ok, fr = cap.read()
        if not ok: continue
        v = cv2.Laplacian(cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY), cv2.CV_64F).var()
        if v > best: best, frame = v, fr
    return Image.fromarray(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))

def trim_black(im):
    g = im.convert('L'); w, h = g.size
    rows = [sum(g.crop((0, y, w, y + 1)).getdata()) / w for y in range(h)]
    top = next(y for y in range(h) if rows[y] > 14)
    bot = next(y for y in range(h - 1, -1, -1) if rows[y] > 14)
    return im.crop((0, top, w, bot + 1))

def stills(video, name, fractions, span=18, crop_top=0.0):
    cap = cv2.VideoCapture(video); n = int(cap.get(7))
    for i, fr in enumerate(fractions, 1):
        im = trim_black(sharpest(cap, int(n * fr), span))
        if crop_top:
            im = im.crop((0, int(im.height * crop_top), im.width, im.height))
        save(polish(im), f'{OUT}/{name}-{i}', widths=(540, 1080))

# Cabeçalho (imagem escolhida pelo cliente: "essa aqui")
hd = Image.open('materiais/cabecalho-ferramentas-original.jpg')
up = hd.resize((1600, 1600), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.6, percent=55, threshold=3))
save(hd, 'assets/img/cabecalho-ferramentas', widths=(1024,), q=82)
up.convert('RGB').save('assets/img/cabecalho-ferramentas-1600.webp', 'WEBP', quality=80, method=6)
hd.resize((800, 800), Image.LANCZOS).convert('RGB').save('assets/img/cabecalho-ferramentas-800.webp', 'WEBP', quality=80, method=6)

# Obra nova 1: Cozinha Betania (Instagram, 3 fotos 1440 px)
for i in (1, 2, 3):
    save(polish(Image.open(f'materiais/instagram/cozinha-betania/foto-{i}.webp'), 1.03), f'{OUT}/cozinha-betania-{i}')

# Obra nova 2: Apartamento com molduras (reel 1080x1920)
stills('materiais/instagram/molduras/reel-1080p.mp4', 'molduras', [0.09, 0.2, 0.33, 0.4, 0.47, 0.6, 0.85])

# Fotos extras das obras que só tinham vídeo
stills('assets/video/apartamento-marcenaria.mp4', 'marcenaria-adega', [0.12, 0.35, 0.55, 0.78])
stills('assets/video/obra-comercial-etapas.mp4', 'espaco-comercial', [0.08, 0.4, 0.7, 0.95], crop_top=0.2)
stills('assets/video/pintura-residencial.mp4', 'pintura-residencial', [0.15, 0.4, 0.65, 0.88])
stills('assets/video/envernizacao-portao.mp4', 'envernizacao-portao', [0.15, 0.45, 0.8])
stills('assets/video/fachada-pintura.mp4', 'fachada-muro', [0.12, 0.45, 0.8])

# Vídeo e capa da obra de molduras
import shutil
shutil.copy('materiais/instagram/molduras/reel-540p.mp4', 'assets/video/apartamento-molduras.mp4')
cap = cv2.VideoCapture('materiais/instagram/molduras/reel-1080p.mp4')
p = sharpest(cap, int(cap.get(7) * 0.33), 18).resize((540, 960), Image.LANCZOS)
p.save('assets/video/apartamento-molduras.webp', 'WEBP', quality=78)
print('ok')

# Manifesto com larguras e proporções disponíveis (lido por scripts/build.mjs)
import json, re
man = {}
for f in sorted(glob.glob('assets/img/**/*.webp', recursive=True)) + sorted(glob.glob('assets/video/*.webp')):
    f = f.replace('\\', '/')
    m = re.match(r'(.+)-(\d+)\.webp$', f)
    base, w = (m.group(1), int(m.group(2))) if m else (f[:-5], None)
    im = Image.open(f)
    e = man.setdefault(base, {'widths': [], 'ratio': round(im.width / im.height, 4)})
    e['widths'].append(w or im.width)
    if not m: e['single'] = True
for e in man.values(): e['widths'].sort()
json.dump(man, open('src/data/imagens.json', 'w'), indent=1)
print('manifesto', len(man))
