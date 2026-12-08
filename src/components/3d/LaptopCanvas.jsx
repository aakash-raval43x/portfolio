import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, RoundedBox, Sparkles, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'

function useIsLightTheme() {
  const [isLight, setIsLight] = useState(
    () => typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light',
  )

  useEffect(() => {
    const root = document.documentElement
    const update = () => setIsLight(root.getAttribute('data-theme') === 'light')
    update()

    const observer = new MutationObserver(update)
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] })
    return () => observer.disconnect()
  }, [])

  return isLight
}

/* ------------------------------------------------------------------ */
/*  IDE-style code texture drawn to a canvas (zero external assets)    */
/* ------------------------------------------------------------------ */
function useCodeTexture() {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 640
    const ctx = canvas.getContext('2d')

    // Editor background + subtle top glow
    ctx.fillStyle = '#0b1120'
    ctx.fillRect(0, 0, 1024, 640)
    const glow = ctx.createLinearGradient(0, 0, 0, 220)
    glow.addColorStop(0, 'rgba(56,189,248,0.10)')
    glow.addColorStop(1, 'rgba(56,189,248,0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, 1024, 220)

    // Title bar dots
    ctx.beginPath()
    ctx.arc(44, 40, 9, 0, Math.PI * 2)
    ctx.fillStyle = '#f87171'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(72, 40, 9, 0, Math.PI * 2)
    ctx.fillStyle = '#fbbf24'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(100, 40, 9, 0, Math.PI * 2)
    ctx.fillStyle = '#4ade80'
    ctx.fill()

    ctx.font = "500 22px 'Fira Code', monospace"
    ctx.fillStyle = '#64748b'
    ctx.fillText('developer.js', 128, 47)

    // Tokenized code lines: [text, color]
    const tokens = [
      [{ t: 'const', c: '#c084fc' }, { t: ' developer', c: '#7dd3fc' }, { t: ' = {', c: '#64748b' }],
      [{ t: '  name:', c: '#7dd3fc' }, { t: " 'Aakash'", c: '#4ade80' }, { t: ',', c: '#64748b' }],
      [{ t: '  role:', c: '#7dd3fc' }, { t: " 'Web Developer'", c: '#4ade80' }, { t: ',', c: '#64748b' }],
      [{ t: '  stack:', c: '#7dd3fc' }, { t: " ['MERN', 'React', 'Three.js']", c: '#fbbf24' }, { t: ',', c: '#64748b' }],
      [{ t: '  status:', c: '#7dd3fc' }, { t: " 'openToWork'", c: '#4ade80' }, { t: ':', c: '#64748b' }, { t: ' true', c: '#fbbf24' }, { t: ',', c: '#64748b' }],
      [{ t: '};', c: '#c084fc' }],
    ]

    ctx.font = "500 28px 'Fira Code', monospace"
    tokens.forEach((line, i) => {
      let x = 48
      const y = 160 + i * 62
      line.forEach(({ t, c }) => {
        ctx.fillStyle = c
        ctx.fillText(t, x, y)
        x += ctx.measureText(t).width
      })
    })

    const tex = new THREE.CanvasTexture(canvas)
    tex.anisotropy = 4
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])

  useEffect(() => () => texture.dispose(), [texture])

  return texture
}

/* ------------------------------------------------------------------ */
/*  Keyboard — one instanced draw call for all keycaps                 */
/* ------------------------------------------------------------------ */
const KEY_ROWS = [12, 12, 11, 11, 8]

function KeyboardKeys() {
  const ref = useRef()
  const count = KEY_ROWS.reduce((a, b) => a + b, 0)

  const slots = useMemo(() => {
    const out = []
    let i = 0
    KEY_ROWS.forEach((keys, r) => {
      const z = -0.86 + r * 0.31
      const startX = -((keys - 1) * 0.235) / 2
      for (let k = 0; k < keys; k++) {
        out.push({ x: startX + k * 0.235, z, index: i++ })
      }
    })
    return out
  }, [])

  useLayoutEffect(() => {
    const dummy = new THREE.Object3D()
    slots.forEach(({ x, z, index }) => {
      dummy.position.set(x, 0, z)
      dummy.updateMatrix()
      ref.current.setMatrixAt(index, dummy.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
  }, [slots])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <boxGeometry args={[0.2, 0.028, 0.2]} />
      <meshStandardMaterial color="#1e293b" metalness={0.55} roughness={0.45} />
    </instancedMesh>
  )
}

/* ------------------------------------------------------------------ */
/*  Glowing ring under the laptop                                      */
/* ------------------------------------------------------------------ */
function GlowRing({ radius, color, opacity, speed, offset = 0, isLight = false }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) ref.current.rotation.z = state.clock.elapsedTime * speed + offset
  })
  return (
    <mesh ref={ref} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.72, 0]}>
      <torusGeometry args={[radius, 0.02, 16, 100]} />
      <meshBasicMaterial
        color={color}
        transparent
        opacity={opacity}
        blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
      />
    </mesh>
  )
}

/* ------------------------------------------------------------------ */
/*  Screen glow pulse                                                  */
/* ------------------------------------------------------------------ */
function ScreenGlow({ color }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      ref.current.material.opacity = 0.07 + Math.sin(state.clock.elapsedTime * 1.6) * 0.035
    }
  })
  return (
    <mesh ref={ref} position={[0, 1.15, 0.008]}>
      <planeGeometry args={[3.42, 2.32]} />
      <meshBasicMaterial color={color} transparent opacity={0.07} blending={THREE.AdditiveBlending} />
    </mesh>
  )
}

/* ------------------------------------------------------------------ */
/*  The laptop itself                                                  */
/* ------------------------------------------------------------------ */
function LaptopModel({ mouse, reduced, isLight }) {
  const groupRef = useRef()
  const texture = useCodeTexture()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (!groupRef.current) return
    const targetY = reduced ? 0 : (mouse.current.x * Math.PI) / 9 + Math.sin(t * 0.4) * 0.09
    const targetX = reduced ? 0.05 : (mouse.current.y * Math.PI) / 14 + Math.cos(t * 0.4) * 0.04 + 0.06
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05)
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05)
  })

  const chassisColor = isLight ? '#334155' : '#0f172a'
  const trackpadColor = isLight ? '#475569' : '#334155'
  const hingeColor = isLight ? '#64748b' : '#475569'

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={0.22} floatIntensity={0.7}>
        {/* BASE CHASSIS */}
        <RoundedBox args={[3.4, 0.14, 2.4]} radius={0.06} smoothness={6} position={[0, 0, 0]}>
          <meshStandardMaterial
            color={chassisColor}
            metalness={isLight ? 0.65 : 0.85}
            roughness={isLight ? 0.3 : 0.25}
          />
        </RoundedBox>

        {/* KEYBOARD + TRACKPAD */}
        <KeyboardKeys />
        <mesh position={[0, 0.075, 0.62]}>
          <boxGeometry args={[0.82, 0.014, 0.55]} />
          <meshStandardMaterial color={trackpadColor} metalness={0.8} roughness={0.3} />
        </mesh>

        {/* HINGE */}
        <mesh position={[0, 0.02, -1.16]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.085, 0.085, 3.3, 20]} />
          <meshStandardMaterial color={hingeColor} metalness={0.9} roughness={0.15} />
        </mesh>

        {/* SCREEN ASSEMBLY (tilted open) */}
        <group position={[0, 0.0, -1.15]} rotation={[-0.24, 0, 0]}>
          <RoundedBox args={[3.4, 2.32, 0.1]} radius={0.05} smoothness={6} position={[0, 1.15, -0.04]}>
            <meshStandardMaterial
              color={chassisColor}
              metalness={isLight ? 0.65 : 0.95}
              roughness={isLight ? 0.28 : 0.12}
            />
          </RoundedBox>
          <mesh position={[0, 1.15, 0.006]}>
            <boxGeometry args={[3.18, 2.1, 0.015]} />
            <meshStandardMaterial color="#010409" metalness={0.1} roughness={0.9} />
          </mesh>
          {/* LIVE CODE SCREEN */}
          <mesh position={[0, 1.15, 0.018]}>
            <planeGeometry args={[3.02, 1.92]} />
            <meshBasicMaterial map={texture} toneMapped={false} />
          </mesh>
          <ScreenGlow color="#38bdf8" />
          {/* GLOW STRIP */}
          <mesh position={[0, 0.24, 0.02]}>
            <boxGeometry args={[2.2, 0.02, 0.02]} />
            <meshBasicMaterial color="#22d3ee" toneMapped={false} />
          </mesh>
        </group>
      </Float>
    </group>
  )
}

/* ------------------------------------------------------------------ */
/*  Canvas wrapper                                                     */
/* ------------------------------------------------------------------ */
export default function LaptopCanvas({ reduced = false }) {
  const mouse = useRef({ x: 0, y: 0 })
  const isLight = useIsLightTheme()

  const handleMouseMove = (e) => {
    mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
    mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
  }

  return (
    <div
      className="relative h-full w-full cursor-grab select-none active:cursor-grabbing"
      onMouseMove={handleMouseMove}
      role="img"
      aria-label="3D laptop with a live code editor and orbiting tech glow"
    >
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.35, 5.4], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={isLight ? 1.15 : 0.45} />
        {isLight && <hemisphereLight args={['#f8fafc', '#94a3b8', 0.65]} />}
        <directionalLight
          position={[4, 6, 5]}
          intensity={isLight ? 1.85 : 1.6}
          color={isLight ? '#ffffff' : '#e8f6ff'}
        />
        <directionalLight position={[-4, 3, -2]} intensity={isLight ? 1.0 : 0.8} color="#818cf8" />
        <pointLight position={[0, 2.6, 3]} intensity={1.1} decay={0} color="#2dd4bf" />
        <pointLight position={[-3, -1, -2.5]} intensity={0.8} decay={0} color="#a855f7" />

        <LaptopModel mouse={mouse} reduced={reduced} isLight={isLight} />

        <GlowRing
          radius={2.25}
          color={isLight ? '#0891b2' : '#38bdf8'}
          opacity={isLight ? 0.42 : 0.28}
          speed={0.25}
          isLight={isLight}
        />
        <GlowRing
          radius={1.55}
          color={isLight ? '#4f46e5' : '#818cf8'}
          opacity={isLight ? 0.34 : 0.22}
          speed={-0.35}
          offset={0.8}
          isLight={isLight}
        />

        <Sparkles
          count={70}
          scale={[7, 4.5, 4]}
          size={1.6}
          speed={0.35}
          color={isLight ? '#0891b2' : '#7dd3fc'}
          opacity={isLight ? 0.45 : 0.65}
        />

        <ContactShadows
          position={[0, -0.86, 0]}
          opacity={isLight ? 0.28 : 0.5}
          scale={9}
          blur={2.6}
          far={2.6}
          color={isLight ? '#334155' : '#020617'}
        />
      </Canvas>
    </div>
  )
}
