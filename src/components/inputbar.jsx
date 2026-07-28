import { useState, useEffect } from "react";

function Inputbar({ tasks, setTasks, priority }) {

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

    }

    return (
        <div className="flex justify-between gap-2">
            <div className="rounded-full bg-[#EEEAE3] w-160 p-3 mt-3">
                <input
                    className="outline-none text-lg"
                    type="text"
                    value={input}
                    onChange={handleInput}
                    placeholder="What do you want to do?"
                />
            </div>

            <button
                onClick={handleAddTasks}
                className="rounded-full py-3 px-4 mt-3 bg-purple-500 text-white font-extrabold"
            >
                +
            </button>
        </div>
    );
}

export default Inputbar;