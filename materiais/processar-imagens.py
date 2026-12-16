"""Gera as imagens otimizadas do site a partir dos materiais originais.
Uso (na raiz do projeto):  python materiais/processar-imagens.py

Tratamento aplicado às fotos do Instagram, sem alterar a aparência real das obras:
- quadros de vídeo: escolhe o quadro mais nítido e faz a média de quadros vizinhos
  (quando a câmera está parada) para tirar o ruído de compressão;
- redução de ruído leve, contraste local suave (CLAHE), nitidez (unsharp mask);
- exporta em resolução cheia (720/1080 px nos vídeos, 800/1400 px nas fotos).
Requer: Pillow, opencv-python, numpy.
O vídeo original da obra de molduras (reel-1080p.mp4) fica só na máquina local (.gitignore).
"""
import glob, json, os, re, shutil
import cv2
import numpy as np
from PIL import Image

OUT = 'assets/img/obras'


def enhance(bgr, denoise=4, clahe=1.4, sat=1.04, sharp=0.55):
    """Limpeza leve: ruído, contraste local, saturação e nitidez."""
    if denoise:
        bgr = cv2.fastNlMeansDenoisingColored(bgr, None, denoise, denoise, 7, 21)
    lab = cv2.cvtColor(bgr, cv2.COLOR_BGR2LAB)
    l, a, b = cv2.split(lab)
    l = cv2.createCLAHE(clipLimit=clahe, tileGridSize=(8, 8)).apply(l)
    bgr = cv2.cvtColor(cv2.merge((l, a, b)), cv2.COLOR_LAB2BGR)
    if sat != 1:
        hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV).astype(np.float32)
        hsv[..., 1] = np.clip(hsv[..., 1] * sat, 0, 255)
        bgr = cv2.cvtColor(hsv.astype(np.uint8), cv2.COLOR_HSV2BGR)
    blur = cv2.GaussianBlur(bgr, (0, 0), 1.3)
    return cv2.addWeighted(bgr, 1 + sharp, blur, -sharp, 0)


def to_pil(bgr):
    return Image.fromarray(cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB))


def save(im, base, widths, q=82):
    """Salva base-<w>.webp para cada largura; amplia com Lanczos quando preciso."""
    im = im.convert('RGB')
    for w in widths:
        h = round(im.height * w / im.width)
        r = im if im.width == w else im.resize((w, h), Image.LANCZOS)
        r.save(f'{base}-{w}.webp', 'WEBP', quality=q, method=6)


def trim_black(bgr):
    rows = bgr.mean(axis=(1, 2))
    keep = np.where(rows > 14)[0]
    return bgr[keep[0]:keep[-1] + 1] if len(keep) else bgr


def sharpness(f):
    return cv2.Laplacian(cv2.cvtColor(f, cv2.COLOR_BGR2GRAY), cv2.CV_64F).var()


def best_frame(cap, center, span=24):
    """Quadro mais nítido perto de `center`, com média dos vizinhos se a câmera estiver parada."""
    n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    best, idx = -1, center
    for f in range(max(0, center - span), min(n - 3, center + span), 2):
        cap.set(cv2.CAP_PROP_POS_FRAMES, f)
        ok, fr = cap.read()
        if ok and (s := sharpness(fr)) > best:
            best, idx = s, f
    cap.set(cv2.CAP_PROP_POS_FRAMES, max(0, idx - 2))
    frames = [fr for ok, fr in (cap.read() for _ in range(5)) if ok]
    ref = frames[min(2, len(frames) - 1)]
    still = [f for f in frames if np.abs(f.astype(np.int16) - ref).mean() < 3.0]
    return np.median(np.stack(still), axis=0).astype(np.uint8) if len(still) >= 3 else ref


def stills(video, name, fractions, crop_top=0.0, out_widths=(720, 1080)):
    cap = cv2.VideoCapture(video)
    n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    for i, fr in enumerate(fractions, 1):
        img = trim_black(best_frame(cap, int(n * fr)))
        if crop_top:
            img = img[int(img.shape[0] * crop_top):]
        img = enhance(img, denoise=3, clahe=1.12, sharp=0.5)
        save(to_pil(img), f'{OUT}/{name}-{i}', widths=out_widths)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    for f in glob.glob(f'{OUT}/*.webp'):
        os.remove(f)

    # Imagem do banner (escolhida pelo cliente: "essa aqui"), recebida pelo WhatsApp em 1024 px
    hd = enhance(cv2.imread('materiais/cabecalho-ferramentas-original.jpg'), denoise=6, clahe=1.2, sat=1.03, sharp=0.35)
    up = cv2.resize(hd, (1600, 1600), interpolation=cv2.INTER_LANCZOS4)
    up = cv2.addWeighted(up, 1.35, cv2.GaussianBlur(up, (0, 0), 1.6), -0.35, 0)
    to_pil(cv2.resize(hd, (800, 800), interpolation=cv2.INTER_AREA)).save('assets/img/cabecalho-ferramentas-800.webp', 'WEBP', quality=84, method=6)
    to_pil(hd).save('assets/img/cabecalho-ferramentas-1024.webp', 'WEBP', quality=84, method=6)
    to_pil(up).save('assets/img/cabecalho-ferramentas-1600.webp', 'WEBP', quality=84, method=6)

    # Obra nova 1: Cozinha Betania (Instagram, 3 fotos de 1440 px)
    for i in (1, 2, 3):
        im = cv2.cvtColor(np.array(Image.open(f'materiais/instagram/cozinha-betania/foto-{i}.webp').convert('RGB')), cv2.COLOR_RGB2BGR)
        save(to_pil(enhance(im, denoise=3, clahe=1.2, sat=1.02, sharp=0.45)), f'{OUT}/cozinha-betania-{i}', widths=(800, 1400))

    # Obra nova 2: Apartamento com molduras (reel 1080 x 1920)
    reel = 'materiais/instagram/molduras/reel-1080p.mp4'
    stills(reel, 'molduras', [0.09, 0.2, 0.33, 0.4, 0.47, 0.6, 0.85])

    # Fotos das obras que só tinham vídeo (vídeos de 720 px)
    stills('assets/video/apartamento-marcenaria.mp4', 'marcenaria-adega', [0.12, 0.35, 0.55, 0.78])
    stills('assets/video/obra-comercial-etapas.mp4', 'espaco-comercial', [0.08, 0.4, 0.7, 0.95], crop_top=0.2)
    stills('assets/video/pintura-residencial.mp4', 'pintura-residencial', [0.15, 0.4, 0.65, 0.88])
    stills('assets/video/envernizacao-portao.mp4', 'envernizacao-portao', [0.15, 0.45, 0.8])
    stills('assets/video/fachada-pintura.mp4', 'fachada-muro', [0.12, 0.45, 0.8])

    # Capa do vídeo da obra de molduras
    cap = cv2.VideoCapture(reel)
    poster = enhance(best_frame(cap, int(cap.get(cv2.CAP_PROP_FRAME_COUNT) * 0.33)), denoise=3, clahe=1.12)
    to_pil(cv2.resize(poster, (720, 1280), interpolation=cv2.INTER_AREA)).save('assets/video/apartamento-molduras.webp', 'WEBP', quality=80, method=6)

    # Manifesto com larguras e proporções disponíveis (lido por scripts/build.mjs)
    man = {}
    for f in sorted(glob.glob('assets/img/**/*.webp', recursive=True)) + sorted(glob.glob('assets/video/*.webp')):
        f = f.replace('\\', '/')
        m = re.match(r'(.+)-(\d+)\.webp$', f)
        base, w = (m.group(1), int(m.group(2))) if m else (f[:-5], None)
        im = Image.open(f)
        e = man.setdefault(base, {'widths': [], 'ratio': round(im.width / im.height, 4)})
        e['widths'].append(w or im.width)
        if not m:
            e['single'] = True
    for e in man.values():
        e['widths'].sort()
    json.dump(man, open('src/data/imagens.json', 'w'), indent=1)
    print('ok,', len(man), 'imagens no manifesto')
