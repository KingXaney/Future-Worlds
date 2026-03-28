import { useRef } from 'react';

export default function ScenarioCard({ scenario, onClick }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    cardRef.current.style.setProperty('--mouse-x', `${x}%`);
    cardRef.current.style.setProperty('--mouse-y', `${y}%`);
  };

  return (
    <div
      ref={cardRef}
      className="scenario-card"
      style={{
        '--card-accent': scenario.color,
        '--card-accent-rgb': scenario.colorRgb,
      }}
      onClick={() => onClick(scenario)}
      onMouseMove={handleMouseMove}
      id={`scenario-${scenario.id}`}
    >
      <span className="card-icon">{scenario.icon}</span>
      <h3 className="card-title">{scenario.title}</h3>
      <p className="card-subtitle">{scenario.subtitle}</p>
      <p className="card-description">{scenario.description}</p>

      <div className="card-stats">
        {scenario.stats.map((stat, i) => (
          <div className="stat-item" key={i}>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>

      <button className="card-cta" type="button">
        Simulate Future <span className="cta-arrow">→</span>
      </button>
    </div>
  );
}
