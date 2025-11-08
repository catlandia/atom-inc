import { useSimulationStore } from '../store/simulationStore';
import { getAllElements } from '../data/elements';

export default function ControlPanel() {
  const {
    currentElement,
    simulationSpeed,
    showOrbits,
    showElectronPaths,
    showLabels,
    showNucleus,
    showElectrons,
    setElement,
    setSimulationSpeed,
    toggleOrbits,
    toggleElectronPaths,
    toggleLabels,
    toggleNucleus,
    toggleElectrons
  } = useSimulationStore();

  const elements = getAllElements();

  return (
    <div className="absolute top-4 left-4 bg-gray-900/90 backdrop-blur-sm text-white p-6 rounded-lg shadow-2xl max-w-sm z-10">
      <h2 className="text-2xl font-bold mb-4 text-blue-400">Atom Simulation</h2>

      {/* Element Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2 text-gray-300">
          Select Element
        </label>
        <select
          value={currentElement.symbol}
          onChange={(e) => setElement(e.target.value)}
          className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {elements.map((element) => (
            <option key={element.symbol} value={element.symbol}>
              {element.name} ({element.symbol})
            </option>
          ))}
        </select>
      </div>

      {/* Simulation Speed */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2 text-gray-300">
          Simulation Speed: {simulationSpeed.toFixed(1)}x
        </label>
        <input
          type="range"
          min="0"
          max="3"
          step="0.1"
          value={simulationSpeed}
          onChange={(e) => setSimulationSpeed(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>Paused</span>
          <span>3x</span>
        </div>
      </div>

      {/* Display Options */}
      <div className="mb-4">
        <h3 className="text-sm font-medium mb-3 text-gray-300">Display Options</h3>
        <div className="space-y-2">
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showNucleus}
              onChange={toggleNucleus}
              className="mr-2 w-4 h-4 accent-blue-500"
            />
            <span className="text-sm">Show Nucleus</span>
          </label>

          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showElectrons}
              onChange={toggleElectrons}
              className="mr-2 w-4 h-4 accent-blue-500"
            />
            <span className="text-sm">Show Electrons</span>
          </label>

          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showElectronPaths}
              onChange={toggleElectronPaths}
              className="mr-2 w-4 h-4 accent-blue-500"
            />
            <span className="text-sm">Show Electron Paths</span>
          </label>

          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={showLabels}
              onChange={toggleLabels}
              className="mr-2 w-4 h-4 accent-blue-500"
            />
            <span className="text-sm">Show Labels</span>
          </label>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-6 pt-4 border-t border-gray-700">
        <h3 className="text-xs font-medium mb-2 text-gray-400">Controls</h3>
        <ul className="text-xs text-gray-400 space-y-1">
          <li>• Left click + drag to rotate</li>
          <li>• Right click + drag to pan</li>
          <li>• Scroll to zoom in/out</li>
        </ul>
      </div>
    </div>
  );
}
