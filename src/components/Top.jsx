import { Moon } from 'lucide-react';
import logo from '../assets/logo.png';
function Top() {
    return (

        <header className="w-full flex items-center justify-between px-4 sm:px-8 py-2 border-b border-gray-400/60 bg-gray-100 ">
            <div className="flex  items-center  gap-3">
                <div className="p-2 bg-[#5B4FCF] rounded-full shadow-lg">
                    <img src={logo} alt="logo" className="w-8 h-8" />

                </div>
                <span className="font-bold text-black">MyTasks</span>
            </div>
            <button className="p-2 rounded-full border border-gray-800 text-gray-400 hover:bg-gray-800">
                <Moon size={18} />
            </button>

        </header>

    )





}
export default Top;