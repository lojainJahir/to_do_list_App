import Inputbar from "./inputbar"
import { useState, useMemo } from "react";
import FilterBar from "./FilterBar";
import Tasks from "./taskCard";
import { useContext } from "react";
import { ToastContext } from "./ToastContex";
function Taskboard({ tasks, setTasks }) {

  const [priority, setPriority] = useState("")
  const {showHideToast} = useContext(ToastContext)

  function handleComClick(index) {
    const updatedTasks = [...tasks];

    updatedTasks[index].isCompleted = !updatedTasks[index].isCompleted;

    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    showHideToast("The task marked Completed");
  }
  function handleDelete(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    showHideToast("The task removed Successfully");
  }
  {/* filter*/ }
  const [filter, setFilter] = useState("All");


  const completedTasks = useMemo(() => {
    return tasks.filter((task) => { return task.isCompleted; });
  }, [tasks]);



  const activeTasks = useMemo(() => {
    return tasks.filter((task) => {
      return !task.isCompleted;
    });
  }, [tasks]);

  let tasksToBeRendered = tasks;

  if (filter == "Completed") { tasksToBeRendered = completedTasks }
  else if (filter == "Active") { tasksToBeRendered = activeTasks }
  else { tasksToBeRendered = tasks }


  {/* filter*/ }
  return (
    <div className="flex flex-col justify-between ">

      <div className="flex justify-between flex-col gap-0.5 rounded-xl border border-amber-50 shadow-sm bg-white w-full lg:w-[720px] px-4 py-4">
        <span className="font-semibold text-lg text-gray-500 ">
          NEW TASKS
        </span>

        <div className="flex flex-wrap gap-2 p-1 mt-3">
          {["Low", "Medium", "High"].map((type) => {

            const priorityColor =
              type === "Low"
                ? "bg-green-200 text-green-700"
                : type === "Medium"
                  ? "bg-yellow-200 text-yellow-700"
                  : "bg-red-200 text-red-700";

            return (
              <button
                key={type}
                onClick={() => setPriority(type)}
                className={`px-4 py-1.5 rounded-full border border-gray-400 text-lg font-medium
        ${priority === type
                    ? priorityColor
                    : "text-gray-400 hover:text-blue-500 hover:shadow-lg hover:bg-amber-100"
                  }`}
              >
                {type}
              </button>
            );
          })}
        </div>
        <div className="flex  justify-between">
          <Inputbar tasks={tasks} setTasks={setTasks} priority={priority} />

        </div>




      </div>
      <FilterBar filter={filter} setFilter={setFilter} />
      {/* the task  tabs*/}
      <Tasks tasks={tasksToBeRendered} handleComClick={handleComClick} handleDelete={handleDelete} />

    </div>
  );
}

export default Taskboard;