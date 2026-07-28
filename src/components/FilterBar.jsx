import { useState } from 'react';
function FilterBar({ filter, setFilter }) {


    return (
        <>

            <div className="flex w-full lg:w-[720px] justify-between items-center gap-2 p-1 bg-white rounded-full mt-5 mb-5">
                {["All", "Active", "Completed"].map((type) => {



                    return (
                        <button value={type}
                            key={type}
                            onClick={() => { setFilter(type) }}


                            className={`w-full rounded-full px-3 py-2 text-sm sm:text-lg font-normal text-gray-500
                                   ${filter === type
                                    ? "bg-purple-500 text-white"
                                    : "hover:bg-purple-300 hover:text-white"
                                }`}
                        >
                            {type}
                        </button>
                    );
                })}




                {/* <button className=' rounded-lg bg-amber-200 '>
                    All
                </button>
                <button className='rounded-lg bg-amber-200 '>
                    Active
                </button>
                <button className='rounded-lg bg-amber-200 '>
                    Completed
                </button> */}
                <div />

            </div>




        </>



    )

}
export default FilterBar;

