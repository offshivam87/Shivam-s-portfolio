// Bronze dot grid that ripples like fabric (Origin reel background).
uniform vec2 uRes;
uniform float uTime;
uniform float uWave;
uniform float uAlpha;
uniform vec3 uColor;
varying vec2 vUv;

void main() {
  vec2 p = vUv * uRes;
  float cell = 15.0;
  vec2 g = floor(p / cell);
  vec2 f = fract(p / cell) - 0.5;

  float h = sin(g.x * 0.16 + uTime * 0.55) * 0.5
          + sin(g.y * 0.21 - uTime * 0.42 + g.x * 0.06) * 0.35
          + sin((g.x + g.y) * 0.09 + uTime * 0.3) * 0.15;   // -1..1
  float k = h * 0.5 + 0.5;

  vec2 shifted = f + vec2(0.0, h * 0.3 * uWave);
  float r = 0.08 + 0.2 * k;
  float d = length(shifted);
  float a = smoothstep(r, r - 0.07, d);

  // fade toward the edges so it sits behind the portrait like light on cloth
  float edge = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.7, vUv.y);
  float side = smoothstep(0.0, 0.2, vUv.x) * smoothstep(1.0, 0.8, vUv.x);

  gl_FragColor = vec4(uColor * (0.45 + 0.75 * k), a * edge * side * uAlpha);
}
