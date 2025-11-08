# 3D Atom Simulation

An interactive 3D visualization of atomic structure with accurate orbital mechanics and physics simulation.

## Features

- **Accurate Atomic Models**: Visualize 10 different elements (H, He, Li, C, N, O, Ne, Na, Al, Ar)
- **Interactive 3D Graphics**: Powered by Three.js and React Three Fiber
- **Real-time Physics**: Electron orbital mechanics based on the Bohr model
- **Customizable Display**: Toggle nucleus, electrons, and orbital paths
- **Variable Simulation Speed**: Control from paused to 3x speed
- **Responsive Controls**: Rotate, pan, and zoom with mouse/touch
- **Detailed Element Info**: View atomic properties and electron configurations

## Physics Model

The simulation uses a simplified Bohr model with:
- Quantum shell radii proportional to n² (where n is the shell number)
- Orbital velocities inversely proportional to shell radius
- 3D orbital planes with random tilts for realistic visualization
- Fibonacci sphere packing for nucleus particles

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Controls

- **Left Click + Drag**: Rotate camera around atom
- **Right Click + Drag**: Pan camera
- **Scroll Wheel**: Zoom in/out
- **Element Selector**: Choose different atoms to visualize
- **Speed Slider**: Adjust electron orbital speed
- **Display Toggles**: Show/hide different atom components

## Technologies

- **React 18**: UI framework
- **Three.js**: 3D graphics engine
- **React Three Fiber**: React renderer for Three.js
- **React Three Drei**: Useful helpers for R3F
- **Zustand**: State management
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Styling

## Atomic Elements

The simulation includes accurate data for:
- Hydrogen (H) - 1 electron
- Helium (He) - 2 electrons
- Lithium (Li) - 3 electrons
- Carbon (C) - 6 electrons
- Nitrogen (N) - 7 electrons
- Oxygen (O) - 8 electrons
- Neon (Ne) - 10 electrons
- Sodium (Na) - 11 electrons
- Aluminum (Al) - 13 electrons
- Argon (Ar) - 18 electrons

## License

MIT
