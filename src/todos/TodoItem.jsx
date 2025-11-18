import { useState } from "react";
import Button from "../Button";

function TodoItem({ todo, deleteTodo, updateTodo }) {
  let [isEditMode, setIsEditMode] = useState(false);
  let [text, setText] = useState("");
  let [isCompleted, setIsCompleted] = useState(todo.completed);

  const updateText = (e) => {
    setText(e);
  };

  const toggleTaskStatus = async () => {
    const newStatus = !isCompleted;
    setIsCompleted(newStatus);
    await updateTodo(todo.id, todo.title, newStatus);
  };

  const showButtons = () => {
    if (isEditMode) {
      // edit mode
      return (
        <div className="flex items-center gap-3 w-full">
          <input
            className="flex-1 px-4 py-2 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            type="text"
            value={text}
            onChange={(e) => updateText(e.target.value)}
            placeholder="Edit task..."
            autoFocus
          />
          <Button
            label="Save"
            buttonSize="small"
            buttonClick={() => {
              setIsEditMode(false);
              updateTodo(todo.id, text, isCompleted);
            }}
          />
          <Button
            label="Cancel"
            buttonClick={() => setIsEditMode(false)}
            buttonType="primary"
            buttonSize="small"
          />
        </div>
      );
    }
    // normal mode
    return (
      <div className="flex items-center justify-between gap-4 w-full">
        <div className="flex items-center gap-4 flex-1">
          {/* Status Indicator - Clickable */}
          <button
            onClick={toggleTaskStatus}
            className="flex-shrink-0 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500 rounded-full transition-all duration-300"
            title="Click to toggle task status"
          >
            <div
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-active:scale-95 ${
                isCompleted
                  ? "bg-green-500/30 border-green-400 shadow-lg shadow-green-500/20 group-hover:shadow-green-500/40 group-hover:bg-green-500/40"
                  : "border-orange-400 bg-orange-500/10 shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 group-hover:bg-orange-500/20"
              }`}
            >
              {isCompleted && (
                <span className="text-green-300 text-sm font-bold animate-bounce">
                  ✓
                </span>
              )}
            </div>
          </button>

          {/* Task Info */}
          <div className="flex-1">
            <p
              className={`text-lg font-medium transition-all duration-200 ${
                isCompleted ? "text-gray-400 line-through" : "text-white"
              }`}
            >
              {todo.title}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {isCompleted ? "✓ Completed" : "⏱ Pending"}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <Button
            label="Edit"
            buttonSize="small"
            buttonClick={() => {
              setText(todo.title);
              setIsEditMode(true);
            }}
          />
          <Button
            buttonClick={() => deleteTodo(todo.id)}
            label="Delete"
            buttonType="primary"
            buttonSize="small"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-5 hover:bg-white/15 hover:shadow-xl transition-all duration-300 shadow-lg">
      {showButtons()}
    </div>
  );
}

export default TodoItem;
