export const surfaceVert = /* glsl */ `
varying vec2 vUv; varying vec3 vPos; varying vec3 vView; varying vec3 vN;
void main() {
  vUv = uv; vPos = normalize(position); vN = normalize(normalMatrix * normal);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`

export const surfaceFrag = /* glsl */ `
precision highp float;
varying vec2 vUv; varying vec3 vPos; varying vec3 vView; varying vec3 vN;
uniform sampler2D tSurface, tMarble, tTerrA, tTerrB;
uniform float uTerrMix, uTerrOn, uFlood, uIce, uLava, uReveal;
uniform vec3 uOrigin;
struct Pal { vec3 sea; vec3 seaDeep; vec3 land; vec3 landHi; vec3 edge; float marble; float lights; float lines; };
uniform Pal uFrom, uTo;

float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { return noise(p) * 0.55 + noise(p * 2.1) * 0.28 + noise(p * 4.3) * 0.17; }

vec3 paint(Pal p, float relief, float land, float coast, float shore, float night, vec4 terr, vec3 marble) {
  // Water: deep in the middle, pale by the coast, with the ripple lines engravers drew around land.
  vec3 sea = mix(p.seaDeep, p.sea, smoothstep(0.0, 0.42, coast));
  sea *= 0.86 + 0.28 * relief;
  float ripple = smoothstep(0.62, 0.95, abs(fract(coast * 9.0) - 0.5) * 2.0) * smoothstep(0.03, 0.16, coast) * (1.0 - smoothstep(0.44, 0.5, coast));
  sea = mix(sea, p.edge, ripple * p.lines * 0.34);
  // Land: relief decides both the tint and the light.
  float r = smoothstep(0.42, 0.95, relief);
  vec3 ground = mix(p.landHi, p.land, r);
  ground = mix(ground, terr.rgb / max(terr.a, 0.001), terr.a * 0.62 * uTerrOn);
  ground *= 0.62 + 0.52 * smoothstep(0.2, 0.95, relief);
  vec3 c = mix(sea, ground, land);
  c = mix(c, mix(marble * 1.25, c, land * terr.a * 0.55 * uTerrOn), p.marble * mix(0.45, 1.0, land));
  c = mix(c, p.edge, shore * 0.7);
  c += vec3(1.0, 0.82, 0.5) * pow(night, 1.35) * 2.1 * p.lights;
  return c;
}

void main() {
  vec3 s = texture2D(tSurface, vUv).rgb;
  float land = smoothstep(0.35, 0.65, s.g);
  float coast = (textureLod(tSurface, vUv, 4.0).g + textureLod(tSurface, vUv, 5.5).g) * 0.5;
  float shore = 1.0 - smoothstep(0.0, 1.0, abs(s.g - 0.5) / max(fwidth(s.g) * 1.2, 0.08));
  vec4 terr = mix(texture2D(tTerrA, vUv), texture2D(tTerrB, vUv), uTerrMix) * land;
  vec3 marble = texture2D(tMarble, vUv).rgb;

  // New pigment bleeds outward from where you are looking, with a wet, uneven edge.
  float d = acos(clamp(dot(vPos, uOrigin), -1.0, 1.0)) / 3.14159;
  float bleed = d + (fbm(vPos * 5.0) - 0.5) * 0.34 + (noise(vPos * 38.0) - 0.5) * 0.045;
  float front = uFlood * 1.45 - 0.2;
  float wet = 1.0 - smoothstep(front - 0.03, front, bleed);
  vec3 c = wet <= 0.0 ? paint(uFrom, s.r, land, coast, shore, s.b, terr, marble)
         : wet >= 1.0 ? paint(uTo, s.r, land, coast, shore, s.b, terr, marble)
         : mix(paint(uFrom, s.r, land, coast, shore, s.b, terr, marble), paint(uTo, s.r, land, coast, shore, s.b, terr, marble), wet);
  float rim = smoothstep(0.045, 0.0, abs(bleed - front)) * step(0.001, uFlood) * (1.0 - step(0.999, uFlood));
  c = mix(c, uTo.edge, rim * 0.45);

  if (uIce > 0.001) { // Ice Age sheets over Canada and northern Europe, drawn by latitude and so only approximate
    float lat = asin(vPos.y) * 57.2958, lon = (vUv.x - 0.5) * 360.0;
    float na = smoothstep(-135.0, -115.0, lon) * (1.0 - smoothstep(-65.0, -50.0, lon));
    float eu = smoothstep(-12.0, 0.0, lon) * (1.0 - smoothstep(35.0, 60.0, lon));
    float gl = smoothstep(-60.0, -50.0, lon) * (1.0 - smoothstep(-25.0, -12.0, lon));
    float limit = 90.0 - uIce * max(max(na * 46.0, eu * 36.0), gl * 30.0) + (fbm(vPos * 9.0) - 0.5) * 9.0;
    float ice = smoothstep(limit, limit + 2.0, lat);
    c = mix(c, vec3(0.93, 0.965, 0.98) * (0.78 + 0.3 * s.r), ice * 0.94);
  }
  if (uLava > 0.001) { // the molten young Earth
    float v = abs(fbm(vPos * 6.0) - 0.5) + abs(noise(vPos * 17.0) - 0.5) * 0.18;
    c = mix(c, vec3(0.07, 0.045, 0.04), uLava * 0.93);
    c += vec3(1.0, 0.36, 0.06) * smoothstep(0.1, 0.0, v) * 1.5 * uLava + vec3(0.5, 0.08, 0.0) * smoothstep(0.25, 0.0, v) * uLava;
  }

  float f = clamp(dot(vView, normalize(vN)), 0.0, 1.0);
  c *= mix(0.5, 1.0, smoothstep(0.0, 0.62, f));
  c += uTo.sea * pow(1.0 - f, 3.0) * 0.55;
  gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`

export const haloVert = /* glsl */ `
varying vec3 vN; varying vec3 vView;
void main() { vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position, 1.0); vView = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`
export const haloFrag = /* glsl */ `
varying vec3 vN; varying vec3 vView; uniform vec3 uColor; uniform float uPower;
void main() { float f = clamp(dot(vView, -vN), 0.0, 1.0); gl_FragColor = vec4(uColor, pow(f, 3.2) * uPower);
  #include <colorspace_fragment>
}`
