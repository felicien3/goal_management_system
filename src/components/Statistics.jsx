import React from "react";

export default function Statistics({ goals }) {
  const totalGoals = goals.length;
  const achievedGoals = goals.filter((g) => g.achieved).length;
  const pendingGoals = goals.filter((g) => !g.achieved).length;

  return (
    <div className="statistics-section">
      <h2>Goal Statistics</h2>
      <div className="statistics-grid">
        <div className="stat-item">
          <p className="stat-number">{totalGoals}</p>
          <p className="stat-label">Total Goals</p>
        </div>
        <div className="stat-item">
          <p className="stat-number">{achievedGoals}</p>
          <p className="stat-label">Achieved</p>
        </div>
        <div className="stat-item">
          <p className="stat-number">{pendingGoals}</p>
          <p className="stat-label">Pending</p>
        </div>
      </div>
    </div>
  );
}
