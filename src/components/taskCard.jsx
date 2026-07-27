

function TaskCard({ tasks, handleComClick, handleDelete }) {
    console.log(tasks);

    return (
        <>
            {tasks.map((task, index) => {
                const buttonColor = task.isCompleted
                    ? "bg-purple-500"
                    : "bg-white";
                const priorityColor = task.priority === "Low"
                    ? "bg-green-200 text-green-700"
                    : task.priority === "Medium"
                        ? "bg-yellow-200 text-yellow-700"
                        : task.priority === "High"
                            ? "bg-red-200 text-red-700"
                            : "";
                const cardColor = task.isCompleted ? "opacity-25 shadow-null" : "opacity-100";


                return (
                    <div
                        key={index}
                        className={`flex text-lg mt-3 gap-4 rounded-xl border border-amber-50 shadow-2xl bg-white w-180 px-4 py-4 ${cardColor}`}
                    >
                        <button onClick={() => { handleComClick(index) }}
                            className={`rounded-full w-8 h-8 border text-white border-gray-300 ${buttonColor}`}
                        >
                            {task.isCompleted == true ? "✓" : ""}
                        </button>
                        <div className="flex flex-col flex-1">

                            <p className="font-medium">{task.text}</p>
                            <span className={` self-start rounded-full text-pink-400 ${priorityColor}  inline-flex items-center justify-center gap-2 mt-2 px-3 py-1`} >
                                {task.priority} </span>


                        </div>

                        <button
                            onClick={() => handleDelete(index)}
                            className="ml-auto text-red-500 hover:text-red-700 "
                        >
                            🗑️ remove
                        </button>


                    </div>
                );
            })}
        </>
    );
}

export default TaskCard;