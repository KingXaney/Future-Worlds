import { useState } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Dashboard from './components/Dashboard';
import SimulationView from './components/SimulationView';

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedScenario, setSelectedScenario] = useState(null);

  const handleSelectScenario = (scenario) => {
    setSelectedScenario(scenario);
    setCurrentView('simulation');
  };

  const handleBack = () => {
    setSelectedScenario(null);
    setCurrentView('dashboard');
  };

  return (
    <>
      <ParticleBackground />
      <div className="app-container">
        {currentView === 'dashboard' && (
          <Dashboard onSelectScenario={handleSelectScenario} />
        )}
        {currentView === 'simulation' && selectedScenario && (
          <SimulationView scenario={selectedScenario} onBack={handleBack} />
        )}
      </div>
    </>
  );
}
