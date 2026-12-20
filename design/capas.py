"""Separa la foto de arquitectura de la marca en tres capas con transparencia.

Cada capa contiene un nivel del edificio y lo que queda debajo. La zona que tapa
el nivel siguiente se rellena con su sombra, para que no aparezca un borde
duplicado cuando las capas se mueven a distinta velocidad.

Uso, desde la carpeta landing:  python design/capas.py
Requiere Pillow y numpy.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

base = Path(__file__).resolve().parents[1]
source = base.parent / "identidad/recursos/arquitectura.png"
target = base / "dist/assets"
photo = Image.open(source).convert("RGB")
W, H = photo.size
pixels = np.asarray(photo).astype(float)

# Borde superior de cada nivel, en píxeles de la foto original.
edges = [
    [(592, 913), (1392.6, 60), (1537, 269)],
    [(517, 1026), (1397.3, 275), (1537, 435)],
    [(684, 1026), (1401.7, 629), (1537, 779)],
]


def mask(points, scale=4):
    big = Image.new("L", (W * scale, H * scale))
    ImageDraw.Draw(big).polygon([(x * scale, (y + 1.2) * scale) for x, y in points], fill=255)
    return big.resize((W, H), Image.LANCZOS)


def region(i):
    if i == 0:
        # Une el nivel superior con el área que queda detrás del segundo.
        return mask(edges[0] + [(W + 1, H + 1), (700, H + 1), (700, 868), (629, 927.5)])
    return mask(edges[i] + [(W + 1, H + 1), (edges[i][0][0], H + 1)])


def shade(i):
    """Prolonga hacia abajo el color que hay justo encima del nivel siguiente."""
    (x0, y0), (x1, y1), (x2, y2) = edges[i + 1]
    xs = np.arange(W)
    line = np.interp(xs, [x0, x1, x2], [y0, y1, y2])
    strip = np.zeros((W, 3))
    for x in xs:
        bottom = int(np.clip(line[x] - 3, 30, H - 1))
        strip[x] = pixels[bottom - 26 : bottom, x].mean(0)
    kernel = np.hanning(91)
    kernel /= kernel.sum()
    strip = np.stack([np.convolve(np.pad(strip[:, c], 45, mode="edge"), kernel, "valid") for c in range(3)], 1)
    depth = np.clip((np.arange(H)[:, None] - line[None]) / 190, 0, 1)
    out = strip[None] * (1 - 0.72 * depth[..., None])
    return out, mask([(x0, y0 - 3), (x1, y1 - 4), (x2, y2 - 4), (W + 1, H + 1), (x0, H + 1)])


for i in range(3):
    layer = pixels.copy()
    if i < 2:
        fill, where = shade(i)
        a = np.asarray(where.filter(ImageFilter.GaussianBlur(0.8))).astype(float)[..., None] / 255
        layer = layer * (1 - a) + fill * a
    result = Image.fromarray(layer.clip(0, 255).astype("uint8")).convert("RGBA")
    result.putalpha(region(i))
    name = target / f"nivel-{i + 1}.webp"
    result.save(name, quality=84, method=6)
    print(name.name, name.stat().st_size // 1024, "KB")
