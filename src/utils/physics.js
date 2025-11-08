import * as THREE from 'three';

/**
 * Generate electron positions and velocities for accurate orbital mechanics
 * Uses simplified Bohr model with quantum shell radii
 */
export function generateElectronOrbits(element) {
  const electrons = [];
  let electronIndex = 0;

  // Shell radii in Bohr model (scaled for visualization)
  const shellRadii = [1.5, 3.0, 4.5, 6.0, 7.5];

  element.shells.forEach((count, shellIndex) => {
    const radius = shellRadii[shellIndex];
    const angleIncrement = (Math.PI * 2) / count;

    // Randomize starting orbital phase
    const phaseOffset = Math.random() * Math.PI * 2;

    for (let i = 0; i < count; i++) {
      const angle = angleIncrement * i + phaseOffset;

      // Random orbital plane tilt for 3D effect
      const tiltAngle = (Math.random() - 0.5) * Math.PI * 0.3;
      const tiltAxis = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).normalize();

      electrons.push({
        id: electronIndex++,
        shellIndex,
        radius,
        angle,
        speed: 0.5 / (shellIndex + 1), // Outer shells move slower
        tiltAngle,
        tiltAxis,
        position: new THREE.Vector3(),
        color: element.color
      });
    }
  });

  return electrons;
}

/**
 * Update electron positions based on orbital mechanics
 */
export function updateElectronPositions(electrons, deltaTime, speedMultiplier) {
  electrons.forEach(electron => {
    // Update angle based on orbital speed
    electron.angle += electron.speed * speedMultiplier * deltaTime;

    // Calculate position in orbital plane
    const x = Math.cos(electron.angle) * electron.radius;
    const y = Math.sin(electron.angle) * electron.radius;
    const z = 0;

    // Create position vector
    const position = new THREE.Vector3(x, y, z);

    // Apply orbital tilt
    position.applyAxisAngle(electron.tiltAxis, electron.tiltAngle);

    electron.position.copy(position);
  });
}

/**
 * Generate nucleus particles (protons and neutrons)
 */
export function generateNucleusParticles(atomicNumber) {
  const particles = [];
  const totalParticles = atomicNumber * 2; // Approximate neutrons ≈ protons

  // Pack particles in a sphere using Fibonacci sphere algorithm
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  const angleIncrement = Math.PI * 2 * goldenRatio;

  for (let i = 0; i < totalParticles; i++) {
    const t = i / totalParticles;
    const inclination = Math.acos(1 - 2 * t);
    const azimuth = angleIncrement * i;

    const radius = 0.4 + Math.random() * 0.2; // Small random variation

    const x = radius * Math.sin(inclination) * Math.cos(azimuth);
    const y = radius * Math.sin(inclination) * Math.sin(azimuth);
    const z = radius * Math.cos(inclination);

    particles.push({
      id: i,
      position: new THREE.Vector3(x, y, z),
      isProton: i < atomicNumber
    });
  }

  return particles;
}

/**
 * Calculate orbital path points for visualization
 */
export function calculateOrbitPath(radius, tiltAxis, tiltAngle, segments = 64) {
  const points = [];

  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const z = 0;

    const point = new THREE.Vector3(x, y, z);
    point.applyAxisAngle(tiltAxis, tiltAngle);
    points.push(point);
  }

  return points;
}
