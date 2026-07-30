import Sidebar from "./components/Sidebar"
import Head from "./components/Top"
import Taskboard from "./components/TaskBoard"
import './index.css'
import MySnackBar from "./components/MySnackBar"
import { ToastContext } from "./components/ToastContex"
import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([])
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  function showHideToast(message) {
    setMessage(message)
    setOpen(true);
    setTimeout(() => {
      setOpen(false)
    }, 2000);
  }

  const total = tasks.length;
  const completedCount = tasks.filter((task) => task.isCompleted).length;
  const active = tasks.filter(task => !task.isCompleted).length;
  const nextTask = tasks.find(task => !task.isCompleted);

  {/* filter handler */ }



  //grid grid-cols-1 lg:grid-cols-3 gap-8 items-start

  return (
    <> <ToastContext.Provider value={{ showHideToast }}>
      <div className="min-h-screen flex flex-col  gap-6  bg-[#F5F3EF]">
        <Head />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12  gap-7">
          <MySnackBar open={open} message={message} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-17 items-start">

            <Sidebar total={total} completedcount={completedCount} active={active} nextTask={nextTask} />

            <Taskboard tasks={tasks} setTasks={setTasks} />
          </div>
        </main>
      </div>
    </ToastContext.Provider>
    </>


  )

}

export default App;
