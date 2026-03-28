import ScenarioCard from './ScenarioCard';
import { scenarios } from '../data/scenarios';

export default function Dashboard({ onSelectScenario }) {
  return (
    <div className="dashboard">
      <header className="hero">
        <div className="hero-badge">
          <span className="hero-badge-dot" />
          Simulation Platform
        </div>
        <h1>FutureScape</h1>
        <p className="hero-subtitle">
          Explore what Earth could look like if today's greatest crises go
          unchecked. Select a scenario to generate an immersive AI-powered world
          simulation of our possible future.
        </p>
      </header>

      <div className="scenario-grid">
        {scenarios.map((scenario) => (
          <ScenarioCard
            key={scenario.id}
            scenario={scenario}
            onClick={onSelectScenario}
          />
        ))}
      </div>

      <footer className="dashboard-footer">
        <p className="footer-text">
          Powered by{' '}
          <a
            href="https://worldlabs.ai"
            target="_blank"
            rel="noopener noreferrer"
          >
            World Labs Marble
          </a>{' '}
          · Built for education and awareness
        </p>
      </footer>
    </div>
  );
}
