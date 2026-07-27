import { useState } from 'react';
function FilterBar({ onFilterChange, currentFilter }) {

    return (
        <>

            <div className="flex  items-center gap-2  p-1 rounded-full  w-fit">
                {['All', 'Learned', 'Not Yet'].map((type) => (
                    <button
                        key={type}
                        onClick={() => onFilterChange(type)}
                        className={`px-4 py-1.5 rounded-full text-s font-medium ${currentFilter === type
                            ? 'bg-orange-600 text-white '
                            : 'text-gray-400 hover:text-gray-200 bg-gray-800/50'
                            }`}
                    >
                        {type}
                    </button>
                ))}
                <div className="h-4 w-1px bg-gray-800 mx-1  " />

            </div>




        </>



    )

}
export default FilterBar;

