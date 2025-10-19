import React, { useState } from "react";
import { Link } from "react-router-dom";

function Todo() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleAddTodo = () => {
    if (input.trim() === "") return;
    if (editIndex !== null) {
      const UpdatedTodo = todos.map((Todo, index) =>
        index === editIndex ? input : Todo
      );
      setTodos(UpdatedTodo);
      setEditIndex(null);
    } else {
      setTodos([...todos, input]);
    }
    setInput("");
  };

  const handleDelete = (index) => {
    const filteredTodos = todos.filter((_, i) => i !== index);
    setTodos(filteredTodos);
  };

  const handleEdit = (index) => {
    setInput(todos[index]);
    setEditIndex(index);
  };

  return (
    <div className="w-screen h-screen bg-black text-white flex justify-center items-center">
      {/* ************** */}
      <div className="fixed top-0 left-0 w-full flex justify-end gap-6 p-4 bg-gray-800 text-white shadow-lg z-50">
        <Link to="/home">Home</Link>
        <Link to="/todo">Todo</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </div>
      {/* ********************* */}

      <div className="w-auto h-auto bg-gradient-to-b from-white to-gray-600 rounded-2xl shadow-2xl ">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter task"
          className="bg-gray-500 p-4 border-black rounded-2xl m-10"
        />
        <button
          onClick={handleAddTodo}
          className="p-4 bg-gray-600 mr-4 rounded-xl  shadow-2xl"
        >
          {editIndex !== null ? "update" : "Add"}
        </button>
        <div className=" ">
          <ul className=" p-2 rounded-2xl ">
            {todos.map((Todo, index) => (
              <li key={index} className="mt-2">
                {Todo}

                <div className="w-[200px] h-auto  ml-96">
                  <button
                    className="bg-green-500   rounded-xl m-2 text-white p-2"
                    onClick={() => handleEdit(index)}
                  >
                    Edit
                  </button>
                  <button
                    className="bg-red-500  rounded-xl text-white p-2"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Todo;
