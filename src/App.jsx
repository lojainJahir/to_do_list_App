import Sidebar from "./components/Sidebar"
import Head from "./components/Top"
import Taskboard from "./components/Taskboard"
import './index.css'
import FilterBar from "./components/FilterBar"

import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([])

  const total = tasks.length;
  const completedCount = tasks.filter((task) => task.isCompleted).length;
  const active = tasks.filter(task => !task.isCompleted).length;
  const nextTask = tasks.find(task => !task.isCompleted);
  {/* filter handler */ }



  return (
    <><div className="min-h-screen flex flex-col  gap-6  bg-gray-100">
      <Head />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12  gap-7">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-17 items-start">
          <Sidebar total={total} completedcount={completedCount} active={active} nextTask={nextTask} />

          <Taskboard tasks={tasks} setTasks={setTasks} />
        </div>
      </main>
    </div>

    </>

  )

}

export default App;
