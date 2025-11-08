import { create } from 'zustand';
import { elements } from '../data/elements';

export const useSimulationStore = create((set) => ({
  // Current element
  currentElement: elements.C,

  // Simulation settings
  simulationSpeed: 1.0,
  showOrbits: true,
  showElectronPaths: true,
  rotationSpeed: 0.5,

  // View settings
  showLabels: true,
  showNucleus: true,
  showElectrons: true,

  // Actions
  setElement: (symbol) => set({ currentElement: elements[symbol] }),
  setSimulationSpeed: (speed) => set({ simulationSpeed: speed }),
  toggleOrbits: () => set((state) => ({ showOrbits: !state.showOrbits })),
  toggleElectronPaths: () => set((state) => ({ showElectronPaths: !state.showElectronPaths })),
  toggleLabels: () => set((state) => ({ showLabels: !state.showLabels })),
  toggleNucleus: () => set((state) => ({ showNucleus: !state.showNucleus })),
  toggleElectrons: () => set((state) => ({ showElectrons: !state.showElectrons })),
  setRotationSpeed: (speed) => set({ rotationSpeed: speed }),
}));
