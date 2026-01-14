import React from "react";
import { Trash2, Check, Edit2, X, Save } from "lucide-react";

export default function GoalItem({
  goal,
  isEditing,
  editValue,
  onToggleAchieved,
  onStartEdit,
  onSaveEdit,
  onCancelEdit,
  onDeleteGoal,
  onEditValueChange,
  onEditKeyPress,
}) {
  return (
    <div className={`goal-item ${goal.achieved ? "achieved" : ""}`}>
      {isEditing ? (
        <>
          <input
            type="text"
            value={editValue}
            onChange={onEditValueChange}
            onKeyPress={onEditKeyPress}
            className="goal-edit-input"
            autoFocus
          />
          <button
            onClick={() => onSaveEdit(goal.id)}
            className="goal-btn save"
            title="Save"
          >
            <Save size={20} />
          </button>
          <button
            onClick={onCancelEdit}
            className="goal-btn cancel"
            title="Cancel"
          >
            <X size={20} />
          </button>
        </>
      ) : (
        <>
          <button
            onClick={() => onToggleAchieved(goal.id)}
            className={`goal-checkbox ${goal.achieved ? "checked" : ""}`}
            title={goal.achieved ? "Mark as pending" : "Mark as achieved"}
          >
            {goal.achieved && <Check size={16} />}
          </button>
          <span className={`goal-text ${goal.achieved ? "achieved" : ""}`}>
            {goal.text}
          </span>
          <div className="goal-actions">
            <button
              onClick={() => onStartEdit(goal)}
              className="goal-btn edit"
              title="Edit goal"
            >
              <Edit2 size={20} />
            </button>
            <button
              onClick={() => onDeleteGoal(goal.id)}
              className="goal-btn delete"
              title="Delete goal"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
