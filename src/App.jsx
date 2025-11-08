import Scene3D from './components/Scene3D';
import ControlPanel from './components/ControlPanel';
import InfoDisplay from './components/InfoDisplay';

function App() {
  return (
    <div className="w-screen h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900">
      {/* 3D Scene */}
      <Scene3D />

      {/* Control Panel */}
      <ControlPanel />

      {/* Info Display */}
      <InfoDisplay />

      {/* Title */}
      <div className="absolute bottom-4 left-4 text-white/60 text-sm z-10">
        <p className="font-mono">3D Atom Simulation • Interactive Physics Engine</p>
      </div>
    </div>
  );
}

export default App;
