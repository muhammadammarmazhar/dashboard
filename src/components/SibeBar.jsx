import React, { useEffect, useRef, useState } from 'react'
import chelon from '../assets/chelon.png'
import { MdDashboard, MdPermMedia, MdSubtitles } from 'react-icons/md'
import { TbCategoryPlus } from 'react-icons/tb'
import { IoBagCheckSharp } from 'react-icons/io5'
import { FaTags } from 'react-icons/fa6'
import { MdArticle } from 'react-icons/md'
import { IoMdHome } from 'react-icons/io'
import { FaUser } from 'react-icons/fa6'
import { IoMdSettings } from 'react-icons/io'
import { Link, useLocation } from 'react-router-dom'

const menu = [
    { icon: <MdDashboard size={24} />, label: 'Dashboard', url: '/' },
    { icon: <MdPermMedia size={24} />, label: 'Media', url: '/media' },
    { icon: <TbCategoryPlus size={24} />, label: 'Categories', url: '/categories' },
    { icon: <IoBagCheckSharp size={24} />, label: 'Csuite', url: '/csuite' },
    { icon: <MdSubtitles size={24} />, label: 'Job titles', url: '/jobtitles' },
    { icon: <FaTags size={24} />, label: 'Tags', url: '/tags' },
    { icon: <MdArticle size={24} />, label: 'Articles', url: '/articles' },
    { icon: <IoMdHome size={24} />, label: 'Home Articles', url: '/homearticles' },
    { icon: <FaUser size={24} />, label: 'Users', url: '/users' },
    { icon: <IoMdSettings size={24} />, label: 'Settings', url: '/settings' },
]

const SideBar = ({ collapsed, setCollapsed }) => {
    const [screenWidth, setScreenWidth] = useState(window.innerWidth)
    const { pathname } = useLocation() // ✅ Fix 1: use the hook, not window.location
    const sidebarRef = useRef(null)

    useEffect(() => {
        const handleResize = () => setScreenWidth(window.innerWidth)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    // ✅ Fix 2: close sidebar when clicking outside (mobile only)
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                screenWidth < 1200 &&
                !collapsed &&
                sidebarRef.current &&
                !sidebarRef.current.contains(e.target)
            ) {
                console.log(sidebarRef.current)
                setCollapsed(true)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [screenWidth, collapsed/*, setCollapsed*/])
    console.log(screenWidth)

    let sideBarClasses =
        `flex h-screen flex-col px-4 border-r border-gray-200 transition-all duration-300 bg-white ${collapsed ? 'w-20' : 'w-82'}`

    if (screenWidth < 1200) {
        sideBarClasses += collapsed
            ? ' fixed left-[-20rem] top-0 z-50'
            : ' fixed left-0 top-0 z-50'
    }

    return (
        <div ref={sidebarRef} className={sideBarClasses}>
            <img src={chelon} width={150} height={40} alt="Chelon" className="py-7 cursor-pointer" />
            <div className="flex flex-col gap-2">
                <div className="text-[12px] uppercase text-gray-500">Menu</div>
                <div className="flex flex-col gap-1 capitalize">
                    {menu.map((item, index) => (
                        <Link
                            key={index}
                            to={item.url}
                            className={`flex gap-4 items-center py-2 px-3 rounded-lg cursor-pointer ${pathname === item.url // ✅ using hook value
                                ? 'text-[#f26419] bg-[#f26419]/10'
                                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
                                }`}
                        >
                            {item.icon}
                            {!collapsed && <div className="text-[14px]">{item.label}</div>}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default SideBar