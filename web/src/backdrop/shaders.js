export const MAX_TOWERS = 32
export const SPACING = 1.12

export const VERTEX = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }
`

const HEAD = `
precision highp float;
uniform vec2 u_size;
uniform float u_time;
uniform float u_fade;
uniform vec3 u_color;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

void finish(vec3 color) {
  color += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) / 160.0;
  gl_FragColor = vec4(color, u_fade);
}
`

export const WAVES = `${HEAD}
float crest(float x, float layer) {
  float t = u_time;
  return 0.135 * sin(x * 2.05 + t * 0.16 + layer * 0.34)
    + 0.060 * sin(x * 3.9 - t * 0.12 + layer * 0.80)
    + 0.016 * sin(x * 7.9 + t * 0.19 + layer * 1.6);
}

void main() {
  vec2 p = gl_FragCoord.xy / u_size;
  float wide = u_size.x / u_size.y;
  float open = smoothstep(0.7, 1.5, wide);
  float x = p.x * mix(0.95, 1.75, open) + 0.3;
  float pixel = 1.3 / u_size.y;

  float lit = 1.0 - smoothstep(0.0, 1.15, length((p - vec2(0.42, 0.30)) * vec2(0.85, 1.05)));
  vec3 color = u_color * mix(0.20, 1.05, lit * lit * 0.55 + lit * 0.45);

  float sheet = 0.0;
  float line = 0.0;
  for (int i = 0; i < 6; i++) {
    float n = float(i);
    float y = mix(0.31, 0.33, open) + n * 0.013 + crest(x, n);
    float side = mod(n, 3.0) < 1.5 ? 1.0 : -1.0;
    float d = (y - p.y) * side;
    float twist = 0.5 + 0.5 * sin(x * 1.7 + n * 1.15 - u_time * 0.10);
    float depth = mix(0.018, 0.24, twist);
    float inside = smoothstep(-pixel, pixel, d);
    sheet += inside * exp(-d / depth) * mix(0.34, 0.15, twist);
    line += (1.0 - smoothstep(0.0, pixel * 1.5, abs(d))) * mix(0.55, 0.16, twist);
  }

  vec3 light = mix(u_color * 2.1, vec3(1.0), 0.20);
  sheet = 1.0 - exp(-sheet * 1.25);
  color = mix(color, light, sheet * 0.62);
  color += mix(light, vec3(1.0), 0.5) * min(line, 1.0) * 0.34;
  color *= mix(0.80, mix(0.60, 1.0, smoothstep(0.05, 0.55, p.x)), open);
  finish(color);
}
`

export const TOWERS = `${HEAD}
uniform vec4 u_towers[${MAX_TOWERS}];

float edgeOf(vec2 uv, vec2 size, float width) {
  vec2 d = min(uv, size - uv);
  return 1.0 - smoothstep(0.0, width, min(d.x, d.y));
}

vec3 mist(vec3 from, vec3 dir) {
  float t = u_time * 0.05;
  float total = 0.0;
  for (int i = 0; i < 3; i++) {
    float level = 0.4 + float(i) * 1.1;
    float hit = (level - from.y) / min(dir.y, -0.02);
    vec2 q = (from + dir * hit).xz * 0.32;
    float puff = noise(q + t + float(i) * 7.0) * 0.6 + noise(q * 2.3 - t * 1.4) * 0.4;
    total += smoothstep(0.38, 0.95, puff) * exp(-hit * 0.045);
  }
  return vec3(0.10, 0.20, 0.44) * total * 0.42;
}

vec3 field(vec3 from, vec3 dir) {
  float hit = (-1.6 - from.y) / min(dir.y, -0.02);
  vec2 q = (from + dir * hit).xz / ${SPACING.toFixed(3)};
  vec2 cell = floor(q + 0.5);
  vec2 inner = abs(q - cell);
  float soft = hit * 1.6 / u_size.y;
  float square = 1.0 - smoothstep(0.37 - soft, 0.37 + soft, max(inner.x, inner.y));
  float glow = hash(cell + 11.0);
  return vec3(0.16, 0.27, 0.55) * square * (0.10 + 0.34 * glow * glow) * exp(-max(hit - 7.0, 0.0) * 0.17);
}

vec4 shade(vec4 tower, vec3 from, vec3 dir, vec2 hit, vec3 lamp) {
  vec3 at = from + dir * hit.x;
  float w = tower.z;
  float h = tower.w;
  vec3 local = vec3(at.x - tower.x + w, at.y, at.z - tower.y + w);
  float soft = hit.x * 2.2 / u_size.y;
  float rim;
  float face;
  if (abs(at.y - h) < 0.003) {
    rim = edgeOf(local.xz, vec2(2.0 * w), 0.035 + soft);
    face = 0.80;
  } else {
    bool sideX = min(local.x, 2.0 * w - local.x) < min(local.z, 2.0 * w - local.z);
    vec2 uv = vec2(sideX ? local.z : local.x, local.y);
    rim = edgeOf(vec2(uv.x, h - uv.y), vec2(2.0 * w, 100.0), 0.022 + soft);
    face = sideX ? 0.46 : 0.24;
  }
  float rise = exp((at.y - h) * 0.42);
  float near = 1.0 / (1.0 + dot(at - lamp, at - lamp) * 0.16);
  float thick = 1.0 - exp(-(hit.y - hit.x) * 0.9);
  vec3 glass = mix(vec3(0.030, 0.060, 0.150), vec3(0.42, 0.55, 0.80), face * rise);
  glass *= 0.26 + 0.16 * thick + 1.35 * near;
  glass += vec3(0.55, 0.70, 0.95) * rim * rise * (0.16 + 0.85 * near);
  float haze = exp(-max(hit.x - 8.0, 0.0) * 0.07);
  glass = mix(vec3(0.012, 0.028, 0.075), glass, haze);
  float cover = smoothstep(0.0, soft * 2.4, hit.y - hit.x);
  return vec4(glass, cover * mix(0.0, 0.80, smoothstep(0.05, 0.80, rise)));
}

vec3 look(vec2 pixel) {
  float wide = u_size.x / u_size.y;
  float open = smoothstep(0.7, 1.4, wide);
  vec2 p = (pixel * 2.0 - u_size) / max(u_size.y, u_size.x * 0.62);
  p += mix(vec2(0.0, 0.42), vec2(0.50, 0.20), open);
  float turn = u_time * 0.035 + mix(0.6, 0.35, open);
  float back = mix(6.6, 4.3, open);
  float high = mix(10.6, 8.7, open);
  vec3 from = vec3(sin(turn) * back, high + sin(u_time * 0.06) * 0.4, cos(turn) * back);
  vec3 ahead = normalize(vec3(0.0, 1.0, 0.0) - from);
  vec3 right = normalize(cross(ahead, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, ahead);
  vec3 dir = normalize(ahead * mix(2.0, 1.72, open) + right * p.x + up * p.y);
  vec3 lamp = vec3(sin(u_time * 0.21) * 3.4, 3.8 + sin(u_time * 0.17), cos(u_time * 0.16) * 3.4);

  vec2 first = vec2(1e5);
  vec2 second = vec2(1e5);
  vec4 firstTower = vec4(0.0);
  vec4 secondTower = vec4(0.0);
  vec3 inv = 1.0 / dir;
  for (int i = 0; i < ${MAX_TOWERS}; i++) {
    vec4 tower = u_towers[i];
    if (tower.w <= 0.0) continue;
    vec3 a = (vec3(tower.x - tower.z, -12.0, tower.y - tower.z) - from) * inv;
    vec3 b = (vec3(tower.x + tower.z, tower.w, tower.y + tower.z) - from) * inv;
    vec3 lo = min(a, b);
    vec3 hi = max(a, b);
    vec2 hit = vec2(max(max(lo.x, lo.y), lo.z), min(min(hi.x, hi.y), hi.z));
    if (hit.y <= hit.x || hit.x <= 0.0) continue;
    if (hit.x < first.x) {
      second = first;
      secondTower = firstTower;
      first = hit;
      firstTower = tower;
    } else if (hit.x < second.x) {
      second = hit;
      secondTower = tower;
    }
  }

  vec3 color = mix(vec3(0.006, 0.012, 0.035), vec3(0.018, 0.045, 0.12), smoothstep(1.3, 0.0, length(p)));
  color += field(from, dir) + mist(from, dir);
  if (second.x < 1e4) {
    vec4 glass = shade(secondTower, from, dir, second, lamp);
    color = mix(color, glass.rgb, glass.a);
  }
  if (first.x < 1e4) {
    vec4 glass = shade(firstTower, from, dir, first, lamp);
    color = mix(color, glass.rgb, glass.a);
  }
  return color;
}

void main() {
  vec3 color = look(gl_FragCoord.xy + vec2(0.25, 0.12)) + look(gl_FragCoord.xy - vec2(0.25, 0.12));
  finish(color * 0.5);
}
`

export const DISC = `${HEAD}
uniform sampler2D u_scan;

void main() {
  vec2 p = gl_FragCoord.xy / u_size.y;
  float wide = u_size.x / u_size.y;
  float reach = mix(1.18, 1.62, smoothstep(0.6, 1.6, wide));
  vec2 q = p - vec2(wide * 0.10, -0.30);
  float r = length(q) / reach;
  float angle = atan(q.y, q.x);
  float edge = 1.6 / (u_size.y * reach);

  float spin = u_time * 0.05;
  mat2 turn = mat2(cos(spin), -sin(spin), sin(spin), cos(spin));
  vec3 scan = texture2D(u_scan, 0.5 + turn * q / reach * 0.497).rgb;

  float tilt = 1.02 + 0.16 * sin(u_time * 0.13);
  float off = angle - tilt;
  float groove = 0.86 + 0.14 * noise(vec2(r * 900.0, 3.0)) + 0.10 * noise(vec2(r * 130.0, 9.0));
  float track = smoothstep(0.375, 0.392, r) * (1.0 - smoothstep(0.955, 0.965, r));
  float written = 1.0 - 0.32 * smoothstep(0.792, 0.797, r);

  float core = exp(-off * off * 130.0);
  float veil = exp(-off * off * 11.0);
  vec3 split = 0.5 + 0.5 * cos(6.2831 * (vec3(0.02, 0.36, 0.68) + off * 1.9 + r * 0.55));
  vec3 violet = vec3(0.20, 0.17, 0.42);
  vec3 sheen = mix(violet, split * vec3(0.55, 0.42, 0.80), 0.55) * veil * 0.62 + vec3(0.62, 0.60, 0.86) * core * 0.34;

  vec3 disc = vec3(0.010, 0.009, 0.020) + min(scan, vec3(0.12)) * (0.8 + 1.1 * veil);
  disc += sheen * groove * written * track;
  disc += vec3(0.40, 0.38, 0.62) * (1.0 - smoothstep(0.0, edge * 2.0 + 0.0016, abs(r - 0.383))) * (0.10 + 0.6 * veil);

  float body = 1.0 - smoothstep(1.0 - edge, 1.0 + edge, r);
  float rim = (1.0 - smoothstep(0.0, 0.004, abs(r - 0.996))) * (0.10 + 0.75 * veil);
  vec3 table = vec3(0.020, 0.020, 0.030) * (0.6 + 0.4 * smoothstep(1.5, 1.0, r)) * smoothstep(1.0, 1.05, r);
  vec3 color = mix(table, disc, body) + vec3(0.45, 0.43, 0.62) * rim;
  finish(color);
}
`
