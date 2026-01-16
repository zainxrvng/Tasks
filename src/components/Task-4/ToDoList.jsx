const ToDoList = ({ tasks, line, Del, SetValue, Add, ToggleTask, value }) => {
  return (
    <div className="min-h-screen min-w-[99vw] bg-black flex items-center justify-center">
      <div className="bg-black shadow-2xl rounded-2xl w-full max-w-md p-6">
        <h1 className="text-2xl font-bold text-center text-red-500 mb-4">
          📝 To-Do List
        </h1>
        <div className="flex mb-4">
          <input
            type="text"
            id="taskInput"
            required
            value={value}
            onChange={(e) => SetValue(e.target.value)}
            placeholder="Enter a task"
            className="grow p-2 rounded-l-md border border-neutral-700 bg-neutral-900 text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <button
            onClick={Add}
            className="bg-red-600 text-white px-4 py-2 rounded-r-md hover:bg-red-700"
          >
            Add
          </button>
        </div>

        <ul id="taskList" className="space-y-2">
          {tasks.map((e) => (
            <li
              key={e.id}
              onClick={() => ToggleTask(e.id)}
              className={`group ${
                e.comp ? "line-through" : ""
              } flex items-center justify-between gap-3 px-4 py-3 rounded-xl 
                bg-neutral-900 border border-neutral-800 hover:border-neutral-700 transition`}
            >
              <span
                className={`${
                  line ? "line-through" : ""
                } text-neutral-100 text-sm font-medium truncate`}
              >
                {e.task}
              </span>
              <button
                onClick={() => Del(e.id)}
                className="transition flex items-center justify-center h-8 w-8 rounded-lg
                  bg-red-500/10 hover:bg-red-500/20 text-red-500 hover:text-red-400"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ToDoList;
