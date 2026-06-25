import { useRef, useMemo } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars, Cloud } from '@react-three/drei'
import * as THREE from 'three'
import type { FarmProfile } from '../../types'
import { FARM_COLORS, getFarmDimensions } from './farmConfig'

interface FarmSceneProps {
  profile: FarmProfile
}

function CameraRig({ distance, height }: { distance: number; height: number }) {
  const { camera } = useThree()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.12
    camera.position.x = Math.sin(t) * distance
    camera.position.z = Math.cos(t) * distance
    camera.position.y = height + Math.sin(t * 0.5) * 1.2
    camera.lookAt(0, 0.5, 0)
  })

  return null
}

function CropRow({
  position,
  length,
  color,
  swayOffset = 0,
}: {
  position: [number, number, number]
  length: number
  color: string
  swayOffset?: number
}) {
  const group = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (!group.current) return
    const sway = Math.sin(clock.getElapsedTime() * 1.8 + swayOffset) * 0.06
    group.current.rotation.z = sway
  })

  const stalks = useMemo(() => {
    const items: { x: number; h: number }[] = []
    const count = Math.floor(length * 3)
    for (let i = 0; i < count; i++) {
      items.push({
        x: (i / count - 0.5) * length,
        h: 0.35 + Math.random() * 0.25,
      })
    }
    return items
  }, [length])

  return (
    <group ref={group} position={position}>
      {stalks.map((s, i) => (
        <mesh key={i} position={[s.x, s.h / 2, 0]}>
          <boxGeometry args={[0.06, s.h, 0.06]} />
          <meshStandardMaterial color={color} />
        </mesh>
      ))}
    </group>
  )
}

function FieldPlot({
  position,
  width,
  depth,
  cropColor,
  rowCount,
  index,
}: {
  position: [number, number, number]
  width: number
  depth: number
  cropColor: string
  rowCount: number
  index: number
}) {
  return (
    <group position={position}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color={FARM_COLORS.soilDark} />
      </mesh>
      {Array.from({ length: rowCount }).map((_, i) => (
        <CropRow
          key={i}
          position={[0, 0, (i / (rowCount - 1) - 0.5) * depth * 0.85]}
          length={width * 0.9}
          color={cropColor}
          swayOffset={index + i * 0.4}
        />
      ))}
    </group>
  )
}

function Barn({ position, scale }: { position: [number, number, number]; scale: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.6, 0]} castShadow>
        <boxGeometry args={[2.2, 1.2, 1.8]} />
        <meshStandardMaterial color={FARM_COLORS.barnRed} />
      </mesh>
      <mesh position={[0, 1.35, 0]} castShadow>
        <coneGeometry args={[1.6, 0.9, 4]} />
        <meshStandardMaterial color={FARM_COLORS.barnRoof} />
      </mesh>
      <mesh position={[1.5, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 1.8, 12]} />
        <meshStandardMaterial color={FARM_COLORS.silo} />
      </mesh>
      <mesh position={[1.5, 1.95, 0]} castShadow>
        <coneGeometry args={[0.42, 0.5, 12]} />
        <meshStandardMaterial color={FARM_COLORS.silo} />
      </mesh>
    </group>
  )
}

function Greenhouse({ position, scale }: { position: [number, number, number]; scale: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[2.5, 1, 1.5]} />
        <meshStandardMaterial color={FARM_COLORS.greenhouseFrame} />
      </mesh>
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[2.4, 0.08, 1.4]} />
        <meshStandardMaterial color={FARM_COLORS.greenhouse} transparent opacity={0.55} />
      </mesh>
      {[-0.8, 0, 0.8].map((x) => (
        <mesh key={x} position={[x, 0.5, 0]}>
          <boxGeometry args={[0.06, 1, 1.4]} />
          <meshStandardMaterial color={FARM_COLORS.greenhouseFrame} />
        </mesh>
      ))}
    </group>
  )
}

function Tractor({ radius, speed }: { radius: number; speed: number }) {
  const ref = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = clock.getElapsedTime() * speed
    ref.current.position.x = Math.cos(t) * radius
    ref.current.position.z = Math.sin(t) * radius
    ref.current.rotation.y = -t + Math.PI / 2
  })

  return (
    <group ref={ref} position={[radius, 0, 0]}>
      <mesh position={[0, 0.35, 0]} castShadow>
        <boxGeometry args={[0.9, 0.5, 0.6]} />
        <meshStandardMaterial color="#c0392b" />
      </mesh>
      <mesh position={[0.15, 0.65, 0]} castShadow>
        <boxGeometry args={[0.5, 0.35, 0.5]} />
        <meshStandardMaterial color="#2c3e50" />
      </mesh>
      {[
        [-0.3, 0.15, 0.35],
        [-0.3, 0.15, -0.35],
        [0.35, 0.15, 0.35],
        [0.35, 0.15, -0.35],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.12, 12]} />
          <meshStandardMaterial color="#1a1a1a" />
        </mesh>
      ))}
    </group>
  )
}

function Windmill({ position }: { position: [number, number, number] }) {
  const blades = useRef<THREE.Group>(null)

  useFrame(({ clock }) => {
    if (blades.current) blades.current.rotation.z = clock.getElapsedTime() * 0.8
  })

  return (
    <group position={position}>
      <mesh position={[0, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.12, 2.4, 8]} />
        <meshStandardMaterial color={FARM_COLORS.fence} />
      </mesh>
      <group ref={blades} position={[0, 2.2, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]} position={[0.6, 0, 0]}>
            <boxGeometry args={[1.2, 0.06, 0.15]} />
            <meshStandardMaterial color="#f5f5f5" />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function FarmWorld({ profile }: { profile: FarmProfile }) {
  const dims = getFarmDimensions(profile)
  const s = dims.fieldScale

  const cropColor =
    profile.farmType === 'grain' ? FARM_COLORS.cropGold :
    profile.farmType === 'vegetable' ? FARM_COLORS.cropGreen :
    profile.farmType === 'specialty' ? FARM_COLORS.cropYellow :
    FARM_COLORS.cropGold

  const plots = useMemo(() => {
    const items: { pos: [number, number, number]; w: number; d: number }[] = []
    const plotW = 2.8 * s
    const plotD = 2.2 * s
    const cols = Math.ceil(Math.sqrt(dims.plotCount))
    let placed = 0
    for (let row = 0; row < cols && placed < dims.plotCount; row++) {
      for (let col = 0; col < cols && placed < dims.plotCount; col++) {
        const x = (col - (cols - 1) / 2) * (plotW + 0.6)
        const z = (row - (cols - 1) / 2) * (plotD + 0.6) - 1
        items.push({ pos: [x, 0, z], w: plotW, d: plotD })
        placed++
      }
    }
    return items
  }, [dims.plotCount, s])

  const groundSize = 12 + s * 8

  return (
    <>
      <CameraRig distance={dims.cameraDistance} height={dims.cameraHeight} />

      <ambientLight intensity={0.45} />
      <directionalLight
        position={[8, 14, 6]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <hemisphereLight args={['#87ceeb', FARM_COLORS.grass, 0.35]} />

      <Stars radius={80} depth={40} count={1200} factor={3} fade speed={0.5} />
      <Cloud position={[-8, 10, -12]} speed={0.15} opacity={0.35} />
      <Cloud position={[10, 11, 8]} speed={0.1} opacity={0.25} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[groundSize * 2, groundSize * 2]} />
        <meshStandardMaterial color={FARM_COLORS.grass} />
      </mesh>

      {plots.map((plot, i) => (
        <FieldPlot
          key={i}
          position={plot.pos}
          width={plot.w}
          depth={plot.d}
          cropColor={cropColor}
          rowCount={dims.rowCount}
          index={i}
        />
      ))}

      {(profile.farmType === 'grain' || profile.farmType === 'mixed') && (
        <Barn position={[-groundSize * 0.55, 0, -groundSize * 0.35]} scale={dims.barnScale} />
      )}

      {profile.farmType === 'specialty' && (
        <Greenhouse position={[-groundSize * 0.5, 0, -groundSize * 0.3]} scale={dims.barnScale} />
      )}

      {profile.farmType === 'vegetable' && (
        <>
          <Greenhouse position={[-groundSize * 0.45, 0, -groundSize * 0.35]} scale={dims.barnScale * 0.85} />
          <mesh position={[groundSize * 0.4, 0.15, -groundSize * 0.3]}>
            <boxGeometry args={[1.2, 0.3, 0.8]} />
            <meshStandardMaterial color={FARM_COLORS.wood} />
          </mesh>
        </>
      )}

      {profile.farmType === 'mixed' && (
        <Tractor radius={3.5 * s} speed={0.35} />
      )}

      <Windmill position={[groundSize * 0.55, 0, groundSize * 0.4]} />

      {profile.farmSize !== 'small' && (
        <mesh position={[0, -0.01, groundSize * 0.65]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[groundSize * 1.2, 2]} />
          <meshStandardMaterial color={FARM_COLORS.water} transparent opacity={0.75} />
        </mesh>
      )}
    </>
  )
}

export function FarmScene({ profile }: FarmSceneProps) {
  return (
    <Canvas
      shadows
      camera={{ position: [15, 12, 15], fov: 45, near: 0.1, far: 200 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <FarmWorld profile={profile} />
    </Canvas>
  )
}
