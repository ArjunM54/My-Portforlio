import { useEffect, useRef } from 'react';
import type { Theme } from '../hooks/useTheme';
import { useReducedMotion } from '../hooks/useScrollAnimation';

interface HeroCanvasProps {
  theme: Theme;
}

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

// Sculpted monochrome silk ribbon + lower-horizon orb inspired by References 2 & 3
const FRAGMENT_SHADER = `
  precision highp float;

  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_theme; // 0.0 = light, 1.0 = dark

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.9;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    float aspect = u_resolution.x / max(u_resolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    vec2 mouseOffset = (u_mouse - 0.5) * vec2(0.12, 0.08);
    vec2 q = p - mouseOffset;

    float t = u_time * 0.16;

    // Flowing silk wave confined gently to the lower half so headline stays razor-sharp
    float n1 = fbm(vec2(q.x * 1.35 + t * 0.5, q.y * 1.85 - t * 0.3));
    float n2 = fbm(vec2(q.x * 2.15 - t * 0.35 + n1 * 1.1, q.y * 2.0 + n1 * 0.8));

    float waveY = -0.22 + 0.12 * sin(q.x * 2.3 + t * 0.85 + n1 * 2.0) + (n2 - 0.5) * 0.2;
    float distToWave = abs(q.y - waveY);
    float ribbonCore = exp(-distToWave * 11.0);
    float ribbonMist = exp(-distToWave * 3.0) * (0.4 + 0.6 * n2);

    // Subtle sculptural orb anchored lower behind floating cards
    vec2 sphereCenter = vec2(0.0, -0.22) + mouseOffset * 0.35;
    float dSphere = length(p - sphereCenter);
    float sphereMask = smoothstep(0.28, 0.23, dSphere);
    float sphereRim = exp(-abs(dSphere - 0.255) * 32.0) * 0.65;
    float sphereShade = clamp((p.y - sphereCenter.y + 0.25) * 1.9, 0.0, 1.0);

    // Light theme exact background: #F8F7F3 -> vec3(0.9725, 0.9686, 0.9529)
    vec3 lightBg = vec3(0.9725, 0.9686, 0.9529);
    vec3 lightLavender = vec3(0.788, 0.772, 0.961);
    vec3 lightContour = vec3(0.87, 0.86, 0.835);
    vec3 lightInk = vec3(0.18, 0.18, 0.22);

    vec3 lightCol = lightBg;
    lightCol = mix(lightCol, lightLavender, sphereMask * (0.32 + 0.38 * sphereShade));
    lightCol = mix(lightCol, lightContour, ribbonMist * 0.55);
    lightCol = mix(lightCol, lightInk, ribbonCore * 0.1 + sphereRim * 0.14);

    // Dark theme exact background: #080808 -> vec3(0.03137, 0.03137, 0.03137)
    vec3 darkBg = vec3(0.03137, 0.03137, 0.03137);
    vec3 darkSurface = vec3(0.095, 0.095, 0.102);
    vec3 darkSilver = vec3(0.72, 0.72, 0.74);

    vec3 darkCol = darkBg;
    darkCol = mix(darkCol, darkSurface, sphereMask * (0.28 + 0.45 * sphereShade));
    darkCol = mix(darkCol, darkSurface * 1.35, ribbonMist * 0.78);
    darkCol = mix(darkCol, darkSilver, ribbonCore * 0.36 + sphereRim * 0.42);

    vec3 col = mix(lightCol, darkCol, u_theme);
    vec3 baseBg = mix(lightBg, darkBg, u_theme);

    // Keep upper 55% completely clean for high-contrast editorial typography
    float topMask = smoothstep(0.62, 0.24, uv.y);
    float edgeMask = smoothstep(0.95, 0.28, length((uv - vec2(0.5, 0.32)) * vec2(1.05, 1.35)));
    col = mix(baseBg, col, topMask * edgeMask);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function HeroCanvas({ theme }: HeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeTargetRef = useRef(theme === 'dark' ? 1 : 0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    themeTargetRef.current = theme === 'dark' ? 1 : 0;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: true,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const themeLoc = gl.getUniformLocation(program, 'u_theme');

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    let currentThemeVal = themeTargetRef.current;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const width = Math.floor(canvas.clientWidth * dpr);
      const height = Math.floor(canvas.clientHeight * dpr);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.tx = e.clientX / Math.max(window.innerWidth, 1);
      mouse.ty = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    resize();
    window.addEventListener('resize', resize);
    if (!reducedMotion) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      resize();
      const elapsed = reducedMotion ? 1.8 : (now - start) * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const delta = themeTargetRef.current - currentThemeVal;
      currentThemeVal = Math.abs(delta) < 0.004 ? themeTargetRef.current : currentThemeVal + delta * 0.24;

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, mouse.x, mouse.y);
      gl.uniform1f(themeLoc, currentThemeVal);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion || Math.abs(themeTargetRef.current - currentThemeVal) > 0.005) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    const themeCheckInterval = reducedMotion
      ? window.setInterval(() => {
          if (Math.abs(themeTargetRef.current - currentThemeVal) > 0.005) {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(render);
          }
        }, 60)
      : null;

    return () => {
      cancelAnimationFrame(rafId);
      if (themeCheckInterval) clearInterval(themeCheckInterval);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
