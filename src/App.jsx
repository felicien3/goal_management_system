import React, { useState } from "react";
import "./App.css";
import GoalInput from "./components/GoalInput";
import GoalList from "./components/GoalList";
import Statistics from "./components/Statistics";

export default function GoalManagementApp() {
  const [goals, setGoals] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const addGoal = () => {
    if (!inputValue.trim()) {
      setError("Please enter a goal");
      return;
    }

    // Check for duplicate goals
    const isDuplicate = goals.some(
      (goal) => goal.text.toLowerCase() === inputValue.trim().toLowerCase()
    );

    if (isDuplicate) {
      setError("This goal already exists");
      return;
    }

    const newGoal = {
      id: Date.now(),
      text: inputValue.trim(),
      achieved: false,
    };

    setGoals([...goals, newGoal]);
    setInputValue("");
    setError("");
  };

  const toggleAchieved = (id) => {
    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, achieved: !goal.achieved } : goal
      )
    );
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter((goal) => goal.id !== id));
  };

  const startEdit = (goal) => {
    setEditingId(goal.id);
    setEditValue(goal.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const saveEdit = (id) => {
    if (!editValue.trim()) {
      return;
    }

    // Check for duplicate goals (excluding the current goal being edited)
    const isDuplicate = goals.some(
      (goal) =>
        goal.id !== id &&
        goal.text.toLowerCase() === editValue.trim().toLowerCase()
    );

    if (isDuplicate) {
      return;
    }

    setGoals(
      goals.map((goal) =>
        goal.id === id ? { ...goal, text: editValue.trim() } : goal
      )
    );
    setEditingId(null);
    setEditValue("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addGoal();
    }
  };

  const handleEditKeyPress = (e) => {
    if (e.key === "Enter") {
      const editingGoal = goals.find((goal) => goal.id === editingId);
      if (editingGoal) {
        saveEdit(editingGoal.id);
      }
    }
    if (e.key === "Escape") {
      cancelEdit();
    }
  };

  return (
    <div className="app-container">
      <div className="app-wrapper">
        <div className="app-card">
          <div className="app-header">
            <h1>Goal Management Management</h1>
            <p>Track and achieve your personal goals</p>
          </div>

          <GoalInput
            inputValue={inputValue}
            onInputChange={(e) => {
              setInputValue(e.target.value);
              setError("");
            }}
            onAddGoal={addGoal}
            onKeyPress={handleKeyPress}
            error={error}
          />

          <GoalList
            goals={goals}
            editingId={editingId}
            editValue={editValue}
            onToggleAchieved={toggleAchieved}
            onStartEdit={startEdit}
            onSaveEdit={saveEdit}
            onCancelEdit={cancelEdit}
            onDeleteGoal={deleteGoal}
            onEditValueChange={(e) => setEditValue(e.target.value)}
            onEditKeyPress={handleEditKeyPress}
          />

          <Statistics goals={goals} />
        </div>
      </div>
    </div>
  );
}
