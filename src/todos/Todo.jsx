import { useEffect, useState } from "react";
import TodoItem from "./TodoItem";
import TodoFilter from "./TodoFilter";
import Paginationbtn from "../pagination";
import TodoItemAdd from "./TodoAddItem";

function Todo() {
  const [todo, setTodo] = useState([]);
  const [todoFiltered, setTodoFiltered] = useState([]);
  const [pages, setpages] = useState(0);
  const [currentpage, setcurrentpage] = useState(0);
  const [loading, setLoading] = useState(true);

  const getData = async () => {
    try {
      setLoading(true);
      const data = await fetch("http://localhost:3000/todo?_page=1");
      const todoData = await data.json();
      setTodo(todoData.data);
      setTodoFiltered(todoData.data);
      setpages(todoData.pages);
      setcurrentpage(1);
    } finally {
      setLoading(false);
    }
  };

  const pendingButtonClick = () => {
    setTodoFiltered(todo.filter((item) => !item.completed));
  };

  const completedButtonClick = () => {
    setTodoFiltered(todo.filter((item) => item.completed));
  };

  const allButtonClick = () => {
    setTodoFiltered(todo);
  };

  const searchTodoList = (text) => {
    const filteredItem = todo.filter((item) => {
      return item.title.includes(text);
    });
    setTodoFiltered(filteredItem);
  };

  useEffect(() => {
    getData();
  }, []);

  const deleteTodo = async (id) => {
    await fetch("http://localhost:3000/todo/" + id, {
      method: "DELETE",
    });
    await getData();
  };

  const addTodoItem = async (text) => {
    await fetch("http://localhost:3000/todo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: 1,
        title: text,
        completed: false,
      }),
    });
    await getData();
  };

  const updateTodo = async (id, title, completed) => {
    await fetch("http://localhost:3000/todo/" + id, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        completed: completed,
      }),
    });
    await getData();
  };

  const buttonClickEvent = async (id) => {
    const data = await fetch("http://localhost:3000/todo?_page=" + id);
    const todoData = await data.json();
    setTodo(todoData.data);
    setTodoFiltered(todoData.data);
    setpages(todoData.pages);
    setcurrentpage(id);
  };

  const completedCount = todo.filter((item) => item.completed).length;
  const pendingCount = todo.filter((item) => !item.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative z-10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="mb-12 text-center">
            <div className="inline-block mb-4">
              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-blue-500/20 text-blue-300 border border-blue-400/30">
                ✓ Task Manager
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              My Tasks
            </h1>
            <p className="text-lg text-gray-400">
              Organize, track, and complete your daily tasks efficiently
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all duration-300">
              <p className="text-gray-300 text-sm font-medium mb-2">
                Total Tasks
              </p>
              <p className="text-3xl font-bold text-white">{todo.length}</p>
            </div>
            <div className="backdrop-blur-md bg-green-500/20 border border-green-400/30 rounded-xl p-6 hover:bg-green-500/30 transition-all duration-300">
              <p className="text-green-200 text-sm font-medium mb-2">
                Completed
              </p>
              <p className="text-3xl font-bold text-green-300">
                {completedCount}
              </p>
            </div>
            <div className="backdrop-blur-md bg-orange-500/20 border border-orange-400/30 rounded-xl p-6 hover:bg-orange-500/30 transition-all duration-300">
              <p className="text-orange-200 text-sm font-medium mb-2">
                Pending
              </p>
              <p className="text-3xl font-bold text-orange-300">
                {pendingCount}
              </p>
            </div>
          </div>

          {/* Add Todo Section */}
          <div className="mb-8 backdrop-blur-md">
            <TodoItemAdd addItemClick={addTodoItem} />
          </div>

          {/* Filter Section */}
          <div className="mb-8">
            <TodoFilter
              allButtonClick={allButtonClick}
              pendingButtonClick={pendingButtonClick}
              completedButtonClick={completedButtonClick}
              searchTodoList={searchTodoList}
            />
          </div>

          {/* Todo Items Container */}
          <div className="mb-8">
            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                <p className="text-gray-400 mt-4">Loading tasks...</p>
              </div>
            ) : todoFiltered.length > 0 ? (
              <div className="space-y-3">
                {todoFiltered.map((item) => (
                  <TodoItem
                    key={item.id}
                    todo={item}
                    updateTodo={updateTodo}
                    deleteTodo={deleteTodo}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📭</div>
                <p className="text-gray-400 text-lg">No tasks found</p>
                <p className="text-gray-500 text-sm mt-2">
                  Start by adding a new task
                </p>
              </div>
            )}
          </div>

          {/* Pagination Section */}
          {pages > 1 && (
            <div className="border-t border-gray-700 pt-8">
              <Paginationbtn
                count={pages}
                currentpage={currentpage}
                buttonClickEvent={buttonClickEvent}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Todo;
