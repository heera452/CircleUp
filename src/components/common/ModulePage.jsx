import { Construction } from "lucide-react";

function ModulePage({ title, description, features = [] }) {
  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </div>

      <div className="module-card">
        <div className="module-icon">
          <Construction size={30} />
        </div>

        <h2>{title}</h2>
        <p>This module is part of the CircleUp application.</p>

        <h3>Planned features</h3>
        <ul>
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <span className="status-label">Frontend development in progress</span>
      </div>
    </div>
  );
}

export default ModulePage;