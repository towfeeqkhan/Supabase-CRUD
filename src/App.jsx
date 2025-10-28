import { useEffect, useState } from "react";
import { supabase } from "./supabase-client";
function App() {
  const [todoList, setTodoList] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  // Read
  const fetchTodos = async () => {
    const { data, error } = await supabase.from("TodoList").select("*");

    if (error) {
      console.log("Error fetching todos: ", error);
    } else {
      setTodoList(data);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  // Create
  const addTodo = async () => {
    if (!newTodo.trim()) return;

    const newTodoData = {
      name: newTodo,
      isCompleted: false,
    };

    const { data, error } = await supabase
      .from("TodoList")
      .insert([newTodoData])
      .select()
      .single();

    if (error) {
      console.log("Error adding todo: ", error);
    } else {
      setTodoList((prev) => [...prev, data]);
      setNewTodo("");
    }
  };

  // Update
  const completeTask = async (id, isCompleted) => {
    const { _data, error } = await supabase
      .from("TodoList")
      .update({ isCompleted: !isCompleted })
      .eq("id", id);

    if (error) {
      console.log("Error updating task: ", error);
    } else {
      const updateTodoList = todoList.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !isCompleted } : todo
      );
      setTodoList(updateTodoList);
    }
  };

  // Delete
  const deleteTask = async (id) => {
    const { _data, error } = await supabase
      .from("TodoList")
      .delete()
      .eq("id", id);

    if (error) {
      console.log("Error deleting task: ", error);
    } else {
      setTodoList((prev) => prev.filter((todo) => todo.id !== id));
    }
  };

  return (
    <div className="App">
      <h1>Todo List</h1>
      <div>
        <input
          type="text"
          placeholder="Todo"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button onClick={addTodo}>Add Todo</button>
      </div>
      <div className="items-div">
        <ul>
          {todoList.map((todo) => (
            <li key={todo.id}>
              <p>{todo.name}</p>
              <button onClick={() => completeTask(todo.id, todo.isCompleted)}>
                {todo.isCompleted ? "undo" : "Complete Task"}
              </button>
              <button onClick={() => deleteTask(todo.id)}>Delete Task</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
