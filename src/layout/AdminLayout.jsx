import SideBar from '../components/SibeBar'
import Navbar from '../components/Navbar'
import { useState } from 'react'

const AdminLayout = ({ children }) => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
        
    return (
        <div className="max-w-[1330px] mx-auto">
            <div className="flex">
                <SideBar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
                <div className="w-full ">
                    <Navbar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed}/>
                    <div className="p-6 bg-[#e4e7ec]/30">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AdminLayout