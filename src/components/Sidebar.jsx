import progressicon from "../assets/progressIcon.png"
import CountCard from "./countCard";
function Sidebar({ total,
  completedcount, active, nextTask }) {

  const progressPercentage = total > 0 ? Math.floor((completedcount / total) * 100) : 0;

  return (
    //the prograss bar
    <div className="flex flex-col justify-around gap-4">
      <div className="flex flex-col justify-between shadow-2xl rounded-xl bg-[#5B4FCF] px-4 py-4 w-full">
        <div className="flex justify-between">
          <div className="flex justify-between flex-col  ">

            <span className="text-semibold text-gray-200">
              PROGRESS
            </span>
            <p className="font-extrabold  text-2xl text-white">
              {progressPercentage}%
            </p>
            <p className="text-base text-gray-200 ">
              {completedcount} of {total} completed
            </p>

          </div>

          <div>
            <img src={progressicon} alt=" progress Icon " className="w-7 h-7" />
          </div>

        </div>
        <div className="w-full h-5px bg-gray-400 rounded-full mt-2">
          <div
            className="h-full bg-white "
            style={{ width: `${progressPercentage}%` }}
          />

        </div>

      </div>
      {/* the task count tabs*/}

      <div className="grid grid-cols-3 gap-3 ">
        <CountCard value={total} countName={"total"} />
        <CountCard value={active} countName={"active"} />
        <CountCard value={completedcount} countName={"completed"} />

      </div>
      <div>

        <div className="rounded-xl bg-white shadow-lg p-4 mt-4">
          <h2 className=" text-gray-400">
            UP NEXT
          </h2>

          {nextTask ? (
            <>
              <p className="mt-3 font-lg">
                {nextTask.text}
              </p>

              <span className="mt-1 inline-flex rounded-full px-3 py-1 text-sm bg-purple-100 text-purple-700">
                {nextTask.priority}
              </span>
            </>
          ) : (
            <p className="mt-3 text-gray-500">
              🎉 No upcoming tasks
            </p>
          )}
        </div>
      </div>
    </div>



  )


}
export default Sidebar;
