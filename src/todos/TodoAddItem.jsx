import Button from "../Button";
import { useRef } from "react";

function TodoItemAdd(props) {
  const addItem = useRef();

  const handleAddClick = () => {
    if (addItem.current.value.trim()) {
      props.addItemClick(addItem.current.value);
      addItem.current.value = "";
      addItem.current.focus();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddClick();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex gap-3">
        <input
          ref={addItem}
          type="text"
          placeholder="Add a new task..."
          onKeyPress={handleKeyPress}
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 text-gray-700"
        />
        <Button label="Add" buttonClick={handleAddClick} buttonSize="medium" />
      </div>
    </div>
  );
}

export default TodoItemAdd;
