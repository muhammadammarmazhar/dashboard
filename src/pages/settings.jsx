import React from 'react'
import AdminLayout from '../layout/AdminLayout'
import { FiUserPlus } from 'react-icons/fi'
import { CiSearch } from 'react-icons/ci'
import { FaCircleUser } from 'react-icons/fa6'
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from 'react-icons/md'

const settings = () => {
    return (
        <AdminLayout>
            <div className="py-6 flex flex-col gap-8">
                <div className='text-3xl font-bold'>Setting</div>
                <div className='flex items-center gap-10 border-b border-gray-300 px-4 py-4'>
                    <button className=' rounded-lg  '>General</button>
                    <button className=' rounded-lg  '>Footer</button>
                    <button className=' rounded-lg  '>Terms & Privacy</button>
                    <button className=' rounded-lg  '>Tracking Scripts</button>
                </div>
                <div className="bg-white p-4 rounded-xl">
                    <div>Logos & Branding</div>
                </div>
            </div>
        </AdminLayout >
    )
}

export default settings