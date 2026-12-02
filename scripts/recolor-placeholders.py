import sys, os
import numpy as np
from PIL import Image, ImageFilter
src_dir, out_dir = sys.argv[1], sys.argv[2]
COLORS = {  # nome: (tecido, tinta da estampa ou None = mantém branca)
  'areia': ('#D6C39B', '#2C4A40'), 'cru': ('#ECE4D0', '#2C4A40'), 'verde': ('#2D5A4F', None),
  'oceano': ('#3A5D8A', None), 'celeste': ('#9DB3C2', '#1F3A4F'),
}
def hx(h): return np.array([int(h[i:i+2],16) for i in (1,3,5)], dtype=np.float32)
def recolor(img, fabric, ink):
    a = np.asarray(img).astype(np.float32)
    rgb, al = a[...,:3], a[...,3]
    H = a.shape[0]
    r,g,b = rgb[...,0], rgb[...,1], rgb[...,2]
    mx, mn = rgb.max(-1), rgb.min(-1)
    sat = (mx-mn)/np.maximum(mx,1)
    lum = 0.299*r+0.587*g+0.114*b
    yy = np.arange(H)[:,None].repeat(a.shape[1],1)
    wood = (r - b > 22)
    hook = (sat < 0.10) & (yy < H*0.16)
    body = (al > 0) & ~wood & ~hook
    fabric_px = body & (b > g + 4) & (sat > 0.12)
    meanL = np.median(lum[fabric_px])
    # estampa: mais clara que o tecido; suave
    p = np.clip((lum - (meanL + 18)) / 55.0, 0, 1) * body
    p = np.asarray(Image.fromarray((p*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))).astype(np.float32)/255
    shade = np.clip(lum/meanL, 0.55, 1.35)[...,None]
    shade = np.where(p[...,None] > 0.5, 1.0, shade)
    F = np.clip(hx(fabric)[None,None,:]*shade, 0, 255)
    P = rgb if ink is None else np.clip(hx(ink)[None,None,:]*np.ones_like(rgb), 0, 255)
    new = F*(1-p[...,None]) + P*p[...,None]
    m = body[...,None]
    out = np.where(m, new, rgb)
    return Image.fromarray(np.dstack([out, al]).astype(np.uint8), 'RGBA')
for view in ['perfil','costas']:
    im = Image.open(f'{src_dir}/lavanda-{view}.png').convert('RGBA')
    im.save(f'{out_dir}/lavanda-{view}.webp', 'WEBP', quality=86, method=6)
    for name, (fab, ink) in COLORS.items():
        recolor(im, fab, ink).save(f'{out_dir}/{name}-{view}.webp', 'WEBP', quality=86, method=6)
for name in ['lavanda'] + list(COLORS):
    back = Image.open(f'{out_dir}/{name}-costas.webp').convert('RGBA')
    bg = Image.new('RGBA', back.size, (246,242,233,255)); bg.alpha_composite(back)
    bg.crop((170,230,470,530)).resize((600,600), Image.LANCZOS).convert('RGB').save(f'{out_dir}/{name}-detalhe-estampa.webp','WEBP',quality=84)
    bg.crop((215,25,415,225)).resize((600,600), Image.LANCZOS).convert('RGB').save(f'{out_dir}/{name}-detalhe-gola.webp','WEBP',quality=84)
