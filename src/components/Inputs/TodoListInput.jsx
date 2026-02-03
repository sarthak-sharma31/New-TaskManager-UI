import React, { useState } from "react";
import { HiMiniPlus, HiOutlineTrash } from "react-icons/hi2";

export default function TodoListInput({ todoList, setTodoList }) {
  const [option, setOption] = useState("");

  // Add a new todo
  const handleAddOption = () => {
    if (!option.trim()) return;

    setTodoList([
      ...todoList,
      {
        id: Date.now(),
        text: option.trim(),
      },
    ]);

    setOption("");
  };

  // Delete a todo
  const handleDeleteOption = (id) => {
    setTodoList(todoList.filter((item) => item.id !== id));
  };

  return (
    <div>
      {/* Todo List */}
      {todoList.map((item, index) => (
        <div
          key={item.id}
          className="flex justify-between bg-gray-50 border border-gray-100 px-3 py-2 rounded-md mb-3 mt-2"
        >
          <p className="text-xs text-black">
            <span className="text-xs text-gray-400 font-semibold mr-2">
              {index < 9 ? `0${index + 1}` : index + 1}
            </span>
            {item.text}
          </p>

          <button
            className="cursor-pointer"
            onClick={() => handleDeleteOption(item.id)}
          >
            <HiOutlineTrash className="text-lg text-red-500" />
          </button>
        </div>
      ))}

      {/* Input + Button */}
      <div className="flex items-center gap-3 mt-4">
        <input
          type="text"
          placeholder="Enter Task"
          value={option}
          onChange={(e) => setOption(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddOption()}
          className="w-full text-[13px] text-black outline-none bg-white border border-gray-100 px-3 py-2 rounded-md"
        />

        <button
          className="card-btn text-nowrap flex items-center gap-1"
          onClick={handleAddOption}
        >
          <HiMiniPlus className="text-lg" />
          Add
        </button>
      </div>
    </div>
  );
}
