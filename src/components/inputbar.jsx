import { useState, useEffect } from "react";
import { useContext } from "react";
import { ToastContext } from "./ToastContex";
function Inputbar({ tasks, setTasks, priority }) {
    const { showHideToast } = useContext(ToastContext)

    useEffect(() => {
        const storageTasks = JSON.parse(localStorage.getItem("tasks")) || [];
        setTasks(storageTasks);
        // console.log("reloaded");
    }, []);

    const [input, setInput] = useState("");

    function handleInput(event) {
        setInput(event.target.value);
    }

    function handleAddTasks() {

        if (input.trim() === "") return;
        const updatedTasks = [...tasks, { text: input, isCompleted: false, priority: priority, },]

        setTasks(updatedTasks);
        localStorage.setItem("tasks", JSON.stringify(updatedTasks));
        setInput("");
        showHideToast("task Added successfully");


    }

    return (
        <div className="flex gap-2 w-full">
            <div className="rounded-full bg-[#EEEAE3] flex-1 p-3 mt-3">
                <input
                    className="outline-none text-lg w-full bg-transparent"
                    type="text"
                    value={input}
                    onChange={handleInput}
                    placeholder="What do you want to do?"
                />
            </div>

            <button
                onClick={handleAddTasks}
                className="rounded-full py-4 px-5 mt-3 shrink-0 bg-purple-500 text-white font-extrabold"
            >
                +
            </button>
        </div>
    );
}

export default Inputbar;