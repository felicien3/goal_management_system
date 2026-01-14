import React from "react";
import GoalItem from "./GoalItem";

export default function GoalList({
  goals,
  editingId,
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
    <div className="goals-list">
      {goals.length === 0 ? (
        <p className="no-goals-message">
          No goals yet. Add your first goal above!
        </p>
      ) : (
        goals.map((goal) => (
          <GoalItem
            key={goal.id}
            goal={goal}
            isEditing={editingId === goal.id}
            editValue={editValue}
            onToggleAchieved={onToggleAchieved}
            onStartEdit={onStartEdit}
            onSaveEdit={onSaveEdit}
            onCancelEdit={onCancelEdit}
            onDeleteGoal={onDeleteGoal}
            onEditValueChange={onEditValueChange}
            onEditKeyPress={onEditKeyPress}
          />
        ))
      )}
    </div>
  );
}
