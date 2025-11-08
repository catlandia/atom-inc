import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useSimulationStore } from '../store/simulationStore';
import {
  generateElectronOrbits,
  updateElectronPositions,
  generateNucleusParticles,
  calculateOrbitPath
} from '../utils/physics';

// Nucleus component
function Nucleus({ element, show }) {
  const meshRef = useRef();
  const particles = useMemo(() => generateNucleusParticles(element.atomicNumber), [element]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
      meshRef.current.rotation.x += 0.001;
    }
  });

  if (!show) return null;

  return (
    <group ref={meshRef}>
      {particles.map((particle) => (
        <mesh key={particle.id} position={particle.position}>
          <sphereGeometry args={[0.15, 16, 16]} />
          <meshStandardMaterial
            color={particle.isProton ? '#FF6B6B' : '#A8DADC'}
            emissive={particle.isProton ? '#FF3333' : '#6BB6BD'}
            emissiveIntensity={0.3}
            metalness={0.3}
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Nucleus glow */}
      <mesh>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshBasicMaterial
          color={element.nucleusColor}
          transparent
          opacity={0.1}
        />
      </mesh>
    </group>
  );
}

// Electron component
function Electron({ position, color }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[0.12, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        metalness={0.8}
        roughness={0.2}
      />

      {/* Electron glow */}
      <mesh>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.2}
        />
      </mesh>
    </mesh>
  );
}

// Orbital path component
function OrbitPath({ electron, show }) {
  const points = useMemo(
    () => calculateOrbitPath(electron.radius, electron.tiltAxis, electron.tiltAngle),
    [electron.radius, electron.tiltAxis, electron.tiltAngle]
  );

  const lineGeometry = useMemo(() => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    return geometry;
  }, [points]);

  if (!show) return null;

  return (
    <line geometry={lineGeometry}>
      <lineBasicMaterial
        color={electron.color}
        transparent
        opacity={0.3}
        linewidth={1}
      />
    </line>
  );
}

// Main Atom component
export default function Atom3D() {
  const {
    currentElement,
    simulationSpeed,
    showOrbits,
    showNucleus,
    showElectrons,
    showElectronPaths
  } = useSimulationStore();

  const electronsRef = useRef([]);

  // Generate electron orbits when element changes
  useEffect(() => {
    electronsRef.current = generateElectronOrbits(currentElement);
  }, [currentElement]);

  // Update electron positions each frame
  useFrame((state, delta) => {
    updateElectronPositions(electronsRef.current, delta, simulationSpeed);
  });

  return (
    <group>
      {/* Nucleus */}
      <Nucleus element={currentElement} show={showNucleus} />

      {/* Orbital paths */}
      {showOrbits && electronsRef.current.map((electron) => (
        <OrbitPath key={`orbit-${electron.id}`} electron={electron} show={showElectronPaths} />
      ))}

      {/* Electrons */}
      {showElectrons && electronsRef.current.map((electron) => (
        <Electron
          key={`electron-${electron.id}`}
          position={electron.position}
          color={electron.color}
        />
      ))}
    </group>
  );
}
