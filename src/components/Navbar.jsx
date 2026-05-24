import { RiMenu2Line } from 'react-icons/ri'
import { FaCircleUser, FaAngleUp, FaAngleDown } from 'react-icons/fa6'
import { useState } from 'react'
import { PiSignOutFill } from 'react-icons/pi'

const Navbar = ({ collapsed, setCollapsed }) => {
    const [arrowOpen, setArrowOpen] = useState(false)
    return (
        <div className="flex item-center justify-between py-4 px-6 border-b border-gray-200 relative">
            <button type="button" onClick={() => setCollapsed(!collapsed)} className="w-[44px] h-[44px] flex items-center justify-center rounded-lg border border-gray-200 cursor-pointer">
                <RiMenu2Line size={24} className="" />
            </button>
            <div className="flex items-center gap-2">
                <FaCircleUser size={30} className="text-gray-300" />
                <div className="flex items-center gap-2">
                    Super Admin <span onClick={() => setArrowOpen(!arrowOpen)} className="cursor-pointer">{arrowOpen ? <FaAngleUp size={20} /> : <FaAngleDown size={20} />}</span>
                </div>
            </div>
            <div className={`absolute right-6 top-17 mt-2 w-[234px] p-3 bg-white rounded-2xl shadow-lg border border-gray-200 ${arrowOpen ? 'block' : 'hidden'}`}>
                <div>
                    <div>Super Admin</div>
                    <div className="text-gray-500 text-sm">superadmin@aichelon.com</div>
                </div>
                <div className="px-3 py-4 text-md text-gray-700 cursor-pointer hover:bg-gray-100 flex items-center gap-2 border-b border-gray-200">
                    <FaCircleUser size={20} />
                    Edit Profile
                </div>
                <div className="px-3 py-4 text-md text-gray-700 cursor-pointer hover:bg-gray-100 flex items-center gap-2">
                    <PiSignOutFill size={20} />
                    Sign out
                </div>
            </div>
        </div>
    )
}

export default Navbar