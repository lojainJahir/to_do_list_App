import { useState } from 'react';
function FilterBar({ filter, setFilter }) {


    return (
        <>

            <div className="flex justify-between items-center gap-2  p-1 bg-white  rounded-full mt-5 mb-5 w-180">
                {["All", "Active", "Completed"].map((type) => {



                    return (
                        <button value={type}
                            key={type}
                            onClick={() => { setFilter(type) }}


                            className={`px-4 py-1.5 rounded-full w-full  text-lg font-medium
                                ${filter === type
                                    ? " bg-purple-500 text-white" : "hover:text-white hover:shadow-lg hover:bg-purple-300"}
                                 
        
                  `}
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
                <div className="h-4 w-1px bg-gray-800 mx-1  " />

            </div>




        </>



    )

}
export default FilterBar;

