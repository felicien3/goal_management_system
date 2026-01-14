import React from "react";
import { Plus } from "lucide-react";

export default function GoalInput({
  inputValue,
  onInputChange,
  onAddGoal,
  onKeyPress,
  error,
}) {
  return (
    <div className="goal-input-section">
      <div className="goal-input-wrapper">
        <input
          type="text"
          value={inputValue}
          onChange={onInputChange}
          onKeyPress={onKeyPress}
          placeholder="Enter your goal..."
        />
        <button className="goal-add-btn" onClick={onAddGoal}>
          <Plus size={20} />
          Add Goal
        </button>
      </div>
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}
