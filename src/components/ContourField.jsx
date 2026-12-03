import { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Color, Vector2 } from 'three'

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

// Linhas de nível sobre um campo de ruído: lembra mapa topográfico / traçado de onda cerebral.
const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime, uDensity, uAspect, uStrength, uOverlay;
  uniform vec2 uMouse;
  uniform vec3 uBg, uLine, uAccent;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.02 + vec2(3.1, 1.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = vUv;
    p.x *= uAspect;
    float t = uTime * 0.035;
    vec2 q = p * 1.45;
    vec2 w = vec2(fbm(q + vec2(0.0, t)), fbm(q + vec2(5.2, 1.3) - t));
    float n = fbm(q + 1.9 * w + t * 0.5);

    vec2 m = uMouse;
    m.x *= uAspect;
    float d = distance(p, m);
    n += uStrength * 0.16 * exp(-d * d * 7.0);

    float f = n * uDensity;
    float aa = fwidth(f);
    float dist = 0.5 - abs(fract(f) - 0.5);
    float line = 1.0 - smoothstep(0.0, aa * 1.25, dist);
    float idx = floor(f + 0.5);
    float major = 1.0 - step(0.5, mod(idx, 5.0));

    vec3 col = uBg;
    col = mix(col, uLine, line * (0.42 + 0.58 * major));
    col = mix(col, uAccent, line * major * 0.75);

    float vig = smoothstep(1.25, 0.15, length(vUv - 0.5) * 1.35);
    col = mix(uBg * 0.7, col, vig);
    float a = line * (0.3 + 0.55 * major) * smoothstep(1.3, 0.25, length(vUv - 0.5) * 1.5);
    gl_FragColor = uOverlay > 0.5 ? vec4(uLine * a, a) : vec4(col, 1.0);
  }
`

function Plane({ density, colors, reduced, pointer, overlay }) {
  const { size, invalidate } = useThree()
  const target = useRef(new Vector2(0.5, 0.5))
  const uniforms = useMemo(
    () => ({
      uTime: { value: 14 },
      uDensity: { value: density },
      uAspect: { value: 1 },
      uStrength: { value: 0 },
      uOverlay: { value: overlay ? 1 : 0 },
      uMouse: { value: new Vector2(0.5, 0.5) },
      uBg: { value: new Color(colors.bg) },
      uLine: { value: new Color(colors.line) },
      uAccent: { value: new Color(colors.accent) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  useEffect(() => {
    uniforms.uOverlay.value = overlay ? 1 : 0
    invalidate()
  }, [overlay, uniforms, invalidate])

  useFrame((_, dt) => {
    if (!reduced) uniforms.uTime.value += Math.min(dt, 0.05)
    uniforms.uAspect.value = size.width / size.height
    const p = pointer.current
    target.current.set(p.x, p.y)
    uniforms.uMouse.value.lerp(target.current, 0.06)
    uniforms.uStrength.value += ((p.active ? 1 : 0) - uniforms.uStrength.value) * 0.05
  })

  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} transparent />
    </mesh>
  )
}

class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function ContourField({
  density = 9,
  colors = { bg: '#2a3420', line: '#dcc58c', accent: '#b9953f' },
  className = '',
  overlay = false,
}) {
  const wrap = useRef(null)
  const pointer = useRef({ x: 0.5, y: 0.5, active: false })
  const [visible, setVisible] = useState(true)
  const reduced = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    [],
  )

  useEffect(() => {
    const el = wrap.current
    if (!el) return undefined
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 })
    io.observe(el)
    const move = (ev) => {
      const r = el.getBoundingClientRect()
      const inside = ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top && ev.clientY <= r.bottom
      pointer.current = {
        x: (ev.clientX - r.left) / r.width,
        y: 1 - (ev.clientY - r.top) / r.height,
        active: inside,
      }
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return (
    <div ref={wrap} className={`contour ${className}`} aria-hidden="true" style={{ background: overlay ? 'transparent' : colors.bg }}>
      <Boundary>
        <Canvas
          dpr={[1, 1.5]}
          frameloop={reduced ? 'demand' : visible ? 'always' : 'never'}
          gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
          onCreated={({ gl }) => gl.setClearColor(0x000000, 0)}
          flat
          legacy
        >
          <Plane density={density} colors={colors} reduced={reduced} pointer={pointer} overlay={overlay} />
        </Canvas>
      </Boundary>
    </div>
  )
}
