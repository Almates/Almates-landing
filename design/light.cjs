// Procedural backdrop for the web stage. Run with Node and sharp 0.35.
const sharp = require('sharp');
const { join } = require('node:path');
const width = 2880,
  height = 1700;
const pixels = Buffer.alloc(width * height * 3);
const { sin, cos, exp, abs, pow } = Math;
let seed = 71;
function rand() {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
}
const falloff = (d) => 1 / (1 + d * d);
const soft = (d) => exp(-d * d);
function optic(z) {
  return 1 - exp(-z);
}
for (let i = 0; i < width; i++) {
  const x = (i + 0.5) / width;
  const t = 2 * x - 1,
    a = abs(t),
    s = t < 0 ? -1 : 1;
  const y0 = 0.82 - 0.49 * t * t + 0.047 * sin(7 * t) - 0.036 * cos(12 * t) - 0.026 * t;
  const y1 = 0.837 - 0.34 * t * t - 0.09 * cos(6 * t) - 0.04 * sin(9 * t);
  const y2 = 0.78 - 0.55 * t * t + 0.067 * cos(5 * t) - 0.055 * sin(9 * t);
  const lamp = 0.83 - 0.14 * a * a;
  for (let j = 0; j < height; j++) {
    const y = (j + 0.5) / height;
    const fade = soft((y - 0.62) / 0.39);
    let ocean = 0,
      light = 0,
      cold = 0;
    for (let k = 0; k < 3; k++) {
      const d = y - [y0, y1, y2][k];
      const turn = [0.2, 0.1, -0.17][k] * cos(t * 7 + 2 * k);
      const u = d / (0.19 + 0.08 * cos(6 * t + 2 * k) + a * 0.07);
      const ridge = u + 0.13 * sin(3 * u + t * 10 + s * k) * sin(3 * u);
      const thread = ridge + 0.003 * sin(ridge * 80 + 12 * t);
      const silk = pow(0.5 + 0.5 * cos(102 * thread + 2.5 * sin(23 * ridge)), 4);
      const filament = pow(0.5 + 0.5 * sin(400 * thread), 6);
      const sheen = 0.56 + 0.28 * cos(9 * t + 4 * ridge + 4 * k) + turn;
      const glow = [0.97, 0.65, 0.36][k] * (0.25 + 0.75 * a) * sheen;
      const inner = ridge < 0 ? exp(11 * ridge) : exp(-3.6 * ridge);
      let value =
        glow *
        (0.24 * exp(-abs(u) * 1.5) +
          inner * (0.65 + silk * 0.23 + filament * 0.16) +
          0.62 * falloff(ridge * 30));
      const rim = glow * (3 * falloff(d * 900) + 1.2 * falloff(ridge * 117));
      ocean += value;
      light += rim + 0.29 * value * value;
      cold += ridge > 0 ? glow * silk * inner * 0.28 : 0;
    }
    const glow = soft((y - lamp) / 0.11) * (0.96 - 0.33 * cos(t * 7));
    ocean += glow * 1.2;
    light += glow * 0.54 + soft((y - lamp) / 0.028) * 0.81;
    const ray = (y - 0.87) / (a + 0.04);
    const pulse = soft((ray + 0.5) / 0.53);
    const rays =
      (sin(24 * ray) * 0.26 + 0.34 * cos(57 * ray + sin(ray * 21) * 2) + 0.17 * sin(145 * ray)) * 0.55;
    ocean += (0.13 + rays * 0.44) * pulse;
    const f = Math.min(1, 0.18 + pow(y * 1.6, 3)) * fade;
    const grain = (rand() + rand() - 1) * 5.5;
    const ind = (j * width + i) * 3;
    const haze = soft((y - 0.42) / 0.41) * soft((t + 0.17) / 0.92);
    const rgb = [
      5 + 3 * haze + 248 * optic(f * (0.019 * ocean + 0.37 * light + cold)),
      9 + 10 * haze + 234 * optic(f * (0.145 * ocean + 0.77 * light + cold)),
      21 + 24 * haze + 220 * optic(f * (1.12 * ocean + 0.76 * light)),
    ];
    for (let c = 0; c < 3; c++) pixels[ind + c] = Math.min(255, Math.max(0, rgb[c] + grain));
  }
}
const stage = sharp(pixels, { raw: { width, height, channels: 3 } });
stage.clone().webp({ quality: 90 }).toFile(join(__dirname, '../dist/assets/luz.webp'));
stage
  .clone()
  .resize(1000, 1240, { fit: 'fill' })
  .webp({ quality: 93 })
  .toFile(join(__dirname, '../dist/assets/luz-movil.webp'));
