function CountCard({ value, countName }) {

    return (
        <div className="rounded-lg border text-center w-full mt-3 shadow-lg border-amber-50 bg-white  py-2 px-2">
            <p className="text-bold  text-2xl text-black">
                {value}
            </p>
            <p className="text-semibold  text-gray-400 ">
                {countName}
            </p>
        </div>


    )


}
export default CountCard;