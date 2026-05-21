import { useRef, useEffect } from 'react';
import * as THREE from 'three';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  precision highp float;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;

  #define u_charSpeed 0.2
  #define u_charSize 0.08
  #define u_streamSpeed 0.6
  #define u_waveSpeed 0.4
  #define u_waveFreq 3.0
  #define u_waveAmp 0.15
  #define u_glitchFreq 0.25
  #define u_glitchAmp 0.3
  #define u_mouseForce 0.6
  #define u_trailLength 0.45
  #define u_fadeSpeed 0.8
  #define u_glowIntensity 0.7
  #define u_colorShift 0.15
  #define u_resolution vec2(0.5, 0.5)
  #define u_rainSpeed 0.4

  vec3 u_theme[8];
  float u_pixels[36];

  float hash(float n) {
    return fract(sin(n) * 43758.5453123);
  }

  float hash2(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash2(i), hash2(i + vec2(1.0, 0.0)), f.x),
      mix(hash2(i + vec2(0.0, 1.0)), hash2(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float getChar(vec2 blockIndex, float time) {
    float charState = hash(blockIndex.x * 100.0 + blockIndex.y * 37.0 + floor(time * 0.3) * 17.0);
    float cycle = mod(floor(time * u_charSpeed + charState * 6.28), 4.0);
    if (cycle == 0.0) return 65.0 + floor(charState * 26.0);
    else if (cycle == 1.0) return 97.0 + floor(charState * 26.0);
    else if (cycle == 2.0) return 48.0 + floor(charState * 10.0);
    else return 33.0 + floor(charState * 14.0);
  }

  float charBit(float charCode, vec2 pixel) {
    float charData = 0.0;
    if (charCode < 48.0) {
      // symbols
      if (charCode < 36.0) charData = 22730.0;
      else if (charCode < 40.0) charData = 4.0;
      else if (charCode < 44.0) charData = 17408.0;
      else charData = 544.0;
    } else if (charCode < 58.0) {
      // digits
      float d = charCode - 48.0;
      if (d < 0.5) charData = 31471.0;
      else if (d < 1.5) charData = 1040.0;
      else if (d < 2.5) charData = 29675.0;
      else if (d < 3.5) charData = 29691.0;
      else if (d < 4.5) charData = 23426.0;
      else if (d < 5.5) charData = 31183.0;
      else if (d < 6.5) charData = 31727.0;
      else if (d < 7.5) charData = 288.0;
      else if (d < 8.5) charData = 31727.0;
      else charData = 31183.0;
    } else if (charCode < 65.0) {
      charData = 0.0;
    } else if (charCode < 91.0) {
      // uppercase
      float d = charCode - 65.0;
      if (d < 0.5) charData = 31325.0;
      else if (d < 1.5) charData = 29843.0;
      else if (d < 2.5) charData = 29615.0;
      else if (d < 3.5) charData = 27565.0;
      else if (d < 4.5) charData = 31135.0;
      else if (d < 5.5) charData = 31727.0;
      else if (d < 6.5) charData = 31326.0;
      else if (d < 7.5) charData = 23453.0;
      else if (d < 8.5) charData = 29847.0;
      else if (d < 9.5) charData = 1040.0;
      else if (d < 10.5) charData = 27534.0;
      else if (d < 11.5) charData = 23421.0;
      else if (d < 12.5) charData = 31131.0;
      else if (d < 13.5) charData = 31131.0;
      else if (d < 14.5) charData = 31599.0;
      else if (d < 15.5) charData = 27533.0;
      else if (d < 16.5) charData = 27535.0;
      else if (d < 17.5) charData = 23437.0;
      else if (d < 18.5) charData = 29847.0;
      else if (d < 19.5) charData = 23392.0;
      else if (d < 20.5) charData = 31143.0;
      else if (d < 21.5) charData = 23453.0;
      else if (d < 22.5) charData = 23575.0;
      else if (d < 23.5) charData = 23461.0;
      else if (d < 24.5) charData = 23453.0;
      else charData = 23213.0;
    } else {
      // lowercase
      float d = charCode - 97.0;
      if (d < 0.5) charData = 27575.0;
      else if (d < 1.5) charData = 29847.0;
      else if (d < 2.5) charData = 27575.0;
      else if (d < 3.5) charData = 27575.0;
      else if (d < 4.5) charData = 23463.0;
      else if (d < 5.5) charData = 31143.0;
      else if (d < 6.5) charData = 31358.0;
      else if (d < 7.5) charData = 23211.0;
      else if (d < 8.5) charData = 1040.0;
      else if (d < 9.5) charData = 23176.0;
      else if (d < 10.5) charData = 23421.0;
      else if (d < 11.5) charData = 31358.0;
      else if (d < 12.5) charData = 29391.0;
      else if (d < 13.5) charData = 23277.0;
      else if (d < 14.5) charData = 23453.0;
      else if (d < 15.5) charData = 27535.0;
      else if (d < 16.5) charData = 25235.0;
      else if (d < 17.5) charData = 27534.0;
      else if (d < 18.5) charData = 27543.0;
      else if (d < 19.5) charData = 29847.0;
      else if (d < 20.5) charData = 23453.0;
      else if (d < 21.5) charData = 27543.0;
      else if (d < 22.5) charData = 23453.0;
      else if (d < 23.5) charData = 23213.0;
      else if (d < 24.5) charData = 29347.0;
      else charData = 29347.0;
    }
    return mod(floor(charData / pow(2.0, clamp(pixel.x + pixel.y * 3.0, 0.0, 8.0))), 2.0);
  }

  float getPixelSize(vec2 blockIndex) {
    return u_pixels[int(mod(blockIndex.x * 7.0 + blockIndex.y * 13.0, 36.0))];
  }

  float waveOffset(float x, float time) {
    return sin(x * u_waveFreq + time * u_waveSpeed) * u_waveAmp + sin(x * u_waveFreq * 2.3 + time * u_waveSpeed * 1.4) * u_waveAmp * 0.5;
  }

  void main() {
    u_theme[0] = vec3(0.05, 0.05, 0.05);
    u_theme[1] = vec3(0.15, 0.15, 0.15);
    u_theme[2] = vec3(0.8, 0.8, 0.8);
    u_theme[3] = vec3(1.0, 1.0, 1.0);
    u_theme[4] = vec3(1.0, 0.0, 0.0);
    u_theme[5] = vec3(1.0, 0.92, 0.8);
    u_theme[6] = vec3(0.2, 0.0, 0.0);
    u_theme[7] = vec3(0.0, 0.0, 0.0);

    u_pixels[0] = 0.5; u_pixels[1] = 0.6; u_pixels[2] = 0.3;
    u_pixels[3] = 0.7; u_pixels[4] = 0.4; u_pixels[5] = 0.8;
    u_pixels[6] = 0.2; u_pixels[7] = 0.9; u_pixels[8] = 0.1;
    u_pixels[9] = 0.5; u_pixels[10] = 0.6; u_pixels[11] = 0.3;
    u_pixels[12] = 0.7; u_pixels[13] = 0.4; u_pixels[14] = 0.8;
    u_pixels[15] = 0.2; u_pixels[16] = 0.9; u_pixels[17] = 0.1;
    u_pixels[18] = 0.5; u_pixels[19] = 0.6; u_pixels[20] = 0.3;
    u_pixels[21] = 0.7; u_pixels[22] = 0.4; u_pixels[23] = 0.8;
    u_pixels[24] = 0.2; u_pixels[25] = 0.9; u_pixels[26] = 0.1;
    u_pixels[27] = 0.5; u_pixels[28] = 0.6; u_pixels[29] = 0.3;
    u_pixels[30] = 0.7; u_pixels[31] = 0.4; u_pixels[32] = 0.8;
    u_pixels[33] = 0.2; u_pixels[34] = 0.9; u_pixels[35] = 0.1;

    vec2 uv = gl_FragCoord.xy / uResolution.xy;
    uv.x *= uResolution.x / uResolution.y;

    vec2 mouse = uMouse;
    mouse.x *= uResolution.x / uResolution.y;
    mouse.y = (uResolution.y / uResolution.y) - mouse.y;

    float ripple = u_mouseForce * (0.5 + 0.5 * sin(-distance(uv, mouse) * 12.0 + uTime * 3.0)) * smoothstep(0.5, 0.0, distance(uv, mouse));

    float glitchTime = floor(uTime * u_glitchFreq) / u_glitchFreq;
    vec2 glitchOffset = vec2((hash(glitchTime * 73.0) - 0.5) * u_glitchAmp, (hash(glitchTime * 127.0) - 0.5) * u_glitchAmp);

    vec2 gridUV = uv + glitchOffset;
    float streamOffset = waveOffset(gridUV.x, uTime) + ripple;

    vec2 blockIndex = vec2(floor((gridUV.x + ripple * 0.3) / u_charSize), floor((gridUV.y + uTime * u_streamSpeed + streamOffset) / u_charSize));

    float pixelSize = getPixelSize(blockIndex);

    vec2 pixel = floor(mod((gridUV + vec2(ripple * 0.3, uTime * u_streamSpeed + streamOffset)) / (u_charSize * pixelSize), 3.0));

    float charVal = charBit(getChar(blockIndex, uTime), pixel);
    float charLine = smoothstep(0.1, 0.9, charVal);

    float fade = smoothstep(0.0, 1.0, fract((gridUV.y + streamOffset) / uResolution.y + uTime * u_fadeSpeed));

    vec3 color = u_theme[0];
    color = mix(color, u_theme[1], fade * 0.3);
    color = mix(color, u_theme[2], charLine * 0.5);
    color = mix(color, u_theme[3], charLine * fade * 0.5);

    float accentPulse = 0.5 + 0.5 * sin(uTime * 2.0 + blockIndex.x * 0.5 + blockIndex.y * 0.3);
    color = mix(color, u_theme[4] + u_theme[5] * accentPulse, charLine * fade * accentPulse * 0.3);

    float mouseInfluence = smoothstep(0.4, 0.0, distance(uv, mouse));
    color += u_theme[6] * mouseInfluence * 0.15;
    color += u_theme[7] * ripple * 0.2;

    float glitchBand = smoothstep(0.02, 0.0, abs(fract((gridUV.y + uTime * u_streamSpeed * 2.0) * 20.0) - 0.5) - 0.01) * (hash(floor(gridUV.y * 50.0) + uTime * 10.0) > 0.95 ? 1.0 : 0.0);
    color += u_theme[4] * glitchBand * 0.5;

    color += u_theme[5] * (exp(-distance(uv, mouse) * distance(uv, mouse) * 8.0) * u_glowIntensity) * (0.5 + 0.5 * sin(uTime * 3.0));

    color *= 1.0 - smoothstep(0.0, u_trailLength, fract((gridUV.y + streamOffset) / u_resolution.y)) * 0.3;
    color *= 0.95 + 0.05 * sin(gridUV.y * u_resolution.y * 0.5 + uTime * 10.0);
    color *= 1.0 - smoothstep(0.5, 1.5, length(uv - vec2(uResolution.x / uResolution.y * 0.5, 0.5))) * 0.3;

    gl_FragColor = vec4(pow(color, vec3(0.95, 1.0, 1.05)), 1.0);
  }
`;

export default function GiltchThreadMatrix() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const smoothMouseRef = useRef({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({ antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0.0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const clock = new THREE.Clock();
    let animationId: number;

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      smoothMouseRef.current.x += (mouseRef.current.x - smoothMouseRef.current.x) * 0.05;
      smoothMouseRef.current.y += (mouseRef.current.y - smoothMouseRef.current.y) * 0.05;

      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uMouse.value.set(smoothMouseRef.current.x, smoothMouseRef.current.y);

      renderer.render(scene, camera);
    };
    animate();

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX / window.innerWidth;
      mouseRef.current.y = e.clientY / window.innerHeight;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
      }}
    />
  );
}
