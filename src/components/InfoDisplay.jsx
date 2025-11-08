import { useSimulationStore } from '../store/simulationStore';

export default function InfoDisplay() {
  const { currentElement, showLabels } = useSimulationStore();

  if (!showLabels) return null;

  return (
    <div className="absolute top-4 right-4 bg-gray-900/90 backdrop-blur-sm text-white p-6 rounded-lg shadow-2xl max-w-xs z-10">
      <h2 className="text-xl font-bold mb-4" style={{ color: currentElement.color }}>
        {currentElement.name}
      </h2>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">Symbol:</span>
          <span className="font-mono text-lg font-bold">{currentElement.symbol}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">Atomic Number:</span>
          <span className="font-mono font-semibold">{currentElement.atomicNumber}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">Atomic Mass:</span>
          <span className="font-mono font-semibold">{currentElement.atomicMass.toFixed(3)} u</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">Electrons:</span>
          <span className="font-mono font-semibold">{currentElement.electrons}</span>
        </div>

        <div className="pt-3 border-t border-gray-700">
          <span className="text-gray-400 text-sm block mb-2">Electron Configuration:</span>
          <div className="flex gap-2 flex-wrap">
            {currentElement.shells.map((count, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-blue-600/30 rounded text-xs font-mono border border-blue-500/50"
              >
                Shell {index + 1}: {count}e⁻
              </span>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-gray-700">
          <div className="text-xs text-gray-400">
            Protons: <span className="text-red-400 font-semibold">{currentElement.atomicNumber}</span>
            {' • '}
            Neutrons: <span className="text-blue-400 font-semibold">
              {Math.round(currentElement.atomicMass - currentElement.atomicNumber)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
