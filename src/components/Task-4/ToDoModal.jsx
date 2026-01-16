import React from "react";
import { useState } from "react";
import ToDoList from "./ToDoList";
const ToDoModal = () => {
  const [tasks, setTasks] = useState([]);
  const [InputValue, setInputValue] = useState("");
  const addTask = () => {
    if (InputValue.trim() === "") return;
    setTasks((e) => [
      {
        id: crypto.randomUUID(),
        task: InputValue,
        comp: false,
      },
      ...e,
    ]);
    setInputValue("");
  };
  const DeleTask = (id) => {
    setTasks((e) => e.filter((e) => e.id !== id));
  };
  const ToggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, comp: !task.comp } : task
      )
    );
  };

  return (
    <>
      <div className="min-h-screen max-w-7xl">
        <ToDoList
          value={InputValue}
          SetValue={setInputValue}
          tasks={tasks}
          setTasks={setTasks}
          Add={addTask}
          Del={DeleTask}
          ToggleTask={ToggleTask}
        />
      </div>
    </>
  );
};

export default ToDoModal;
