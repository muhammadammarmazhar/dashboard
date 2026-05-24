import { IoCloudUploadOutline } from "react-icons/io5"
import AdminLayout from "../layout/AdminLayout"
import { CiSearch } from "react-icons/ci"
import { MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md"

const Media = () => {
    return (
        <AdminLayout>
            <div>
                <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold">Media Manager</div>
                    <button className="flex items-center gap-2 bg-[#f26419] text-white px-4 py-2 rounded-lg"><IoCloudUploadOutline size={20} /> <spam>Upload Files</spam></button>
                </div>
                <div className="bg-white p-4 rounded-xl">
                    <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                        <div className="flex items-center gap-2 text-gray-600">
                            <span>Show</span>
                            <span>
                                <select name="cars" id="cars">
                                    <option value="10">10</option>
                                    <option value="20">20</option>
                                    <option value="30">30</option>
                                </select>
                            </span>
                            <span>entries</span>
                        </div>
                        <div className="relative">
                            <CiSearch size={20} className="absolute left-2.5 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input type="text" placeholder="Search categories..." className="border border-gray-300 rounded-lg pl-9 pr-4 py-2.5 w-lg" />
                        </div>
                    </div>
                    <div className="min-h-[400px] border-b border-gray-300"></div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-gray-600 py-3 px-4 ">
                            <span>Show</span>
                            <span>
                                <select name="cars" id="cars">
                                    <option value="10">10</option>
                                    <option value="20">20</option>
                                    <option value="30">30</option>
                                    <option value="100">100</option>
                                </select>
                            </span>
                            <span>entries</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div>Showing 1 to 10 of 29 results</div>
                            <span className="border border-gray-500 rounded-lg flex items-center">
                                <button className="px-2 py-1 rounded-lg cursor-pointer"><MdOutlineKeyboardArrowLeft /></button>
                                <button className="px-2 py-1 rounded-lg cursor-pointer">1</button>
                                <button className="px-2 py-1 rounded-lg cursor-pointer">2</button>
                                <button className="px-2 py-1 rounded-lg cursor-pointer">3</button>
                                <button className="px-2 py-1 rounded-lg cursor-pointer"><MdOutlineKeyboardArrowRight /></button>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <Popup />
        </AdminLayout>
    )
}

export default Media