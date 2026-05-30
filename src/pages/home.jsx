import { HiUsers } from "react-icons/hi"
import AdminLayout from "../layout/AdminLayout"
import { MdOutlineArticle, MdPermMedia } from "react-icons/md"
import { LuTags } from "react-icons/lu"
import { FiPlus } from "react-icons/fi"
import { IoCloudUploadOutline, IoPersonAddOutline } from "react-icons/io5"
import { GoDotFill } from "react-icons/go"

const Home = () => {

    const stats = [
        {
            title: "Total Users",
            value: 1,
            icon: <HiUsers size={24} className="text-blue-600" />,
            bgColor: "bg-blue-100",
            subtitle: ""
        },
        {
            title: "Articles",
            value: 1,
            icon: <MdOutlineArticle size={24} className="text-blue-600" />,
            bgColor: "bg-red-100",
            subtitle: "5 Published"
        },
        {
            title: "Media Assets",
            value: 1,
            icon: <MdPermMedia size={24} className="text-blue-600" />,
            bgColor: "bg-blue-100",
            subtitle: ""
        },
        {
            title: "Categories & Tags",
            value: 1,
            icon: <LuTags size={24} className="text-blue-400" />,
            bgColor: "bg-blue-100",
            subtitle: "29 Categories + 87 Tags"
        }
    ]
    const actions = [
        {
            title: "Create New Article",
            icon: <FiPlus size={18} className="text-[#F03815]" />,
            bgColor: "bg-[#F03815]/10",
            url: "/createarticles"
        },
        {
            title: "Upload Media",
            icon: <IoCloudUploadOutline size={18} className="text-blue-600" />,
            bgColor: "bg-blue-100",
            url: "/uploadmedia"
        },
        {
            title: "Add New User",
            icon: <IoPersonAddOutline size={18} className="text-[#9810fa]" />,
            bgColor: "bg-[#9810fa]/10",
            url: "/adduser"
        },
        {
            title: "Add New Category",
            icon: <IoPersonAddOutline size={18} className="text-[#9810fa]" />,
            bgColor: "bg-[#9810fa]/10",
            url: "/addcategory"
        },
        {
            title: "Add New Tag",
            icon: <IoPersonAddOutline size={18} className="text-[#9810fa]" />,
            bgColor: "bg-[#9810fa]/10",
            url: "/addtag"
        }
    ]
    const articles = [
        {
            title: "The Financial Accountability Gap Inside AI Driven Cloud Cost Optimization Systems",
            category: "EVALUATION",
            status: "Published",
            date: "May 05, 2026",
        },
        {
            title: "ROI Mirage Report 2",
            category: "Aichelon Exclusives",
            status: "Published",
            date: "May 02, 2026",
        },
        {
            title: "ROI Mirage Report",
            category: "Aichelon Exclusives",
            status: "Published",
            date: "May 02, 2026",
        },
        {
            title: "RAG Frameworks Look Cheap Until You Scale in 2025",
            category: "EVALUATION",
            status: "Pending",
            date: "May 01, 2026",
        },
        {
            title: "RAG Frameworks Look Cheap Until You Scale in 2026",
            category: "EVALUATION",
            status: "Published",
            date: "May 01, 2026",
        },
    ];

    return (
        <AdminLayout>
            <div className=" flex flex-col gap-7 ">
                <div className="py-6 text-4xl font-bold">Dashboard Overview</div>
                <div className="px-8 py-8 bg-gradient-to-r from-[#f03815] to-[#9e2218] flex flex-col gap-2 rounded-2xl">
                    <div className="text-3xl font-bold text-white">Good Afternoon, Super Admin!</div>
                    <div className="text-white text-xl">Here's what's happening with your site today.</div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {stats.map((items, index) => (
                        <div key={index} className="bg-white p-4 rounded-xl relative shadow-md ">
                            <div >
                                <div className="text-[#667085] text-sm font-bold">{items.title}</div>
                                <div className="text-3xl font-bold">{items.value}</div>
                                {items.subtitle && <div className="text-sm text-gray-500">{items.subtitle}</div>}
                            </div>
                            <div className={`${items.bgColor} absolute top-6 right-5 p-2 rounded-xl`}>
                                {items.icon}
                            </div>
                        </div>
                    ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="col-span-8 bg-white px-6 rounded-xl shadow-md">
                        <div className="flex justify-between items-center py-4 border-b border-gray-300">
                            <div className="font-bold text-xl">Recent Articles</div>
                            <div className="text-[#f03815] text-md cursor-pointer">View All</div>
                        </div>
                        <table className="w-full overflow-x-auto">
                            <thead className="text-left border-b border-gray-50">
                                <tr className="">
                                    <th className="py-4 pr-4">Article</th>
                                    <th className="py-4 pr-4">Category</th>
                                    <th className="py-4 pr-4">Status</th>
                                    <th className="py-4 pr-4">Date</th>
                                </tr>
                            </thead>
                            <tbody>
                                {articles.map((article, index) => (
                                    <tr key={index} className="">
                                        <td className="py-4 pr-4 text-sm font-semibold truncate max-w-[200px]">{article.title}</td>
                                        <td className="py-4 pr-4 text-sm">{article.category}</td>
                                        {/* I want to change the color of dot and text on the other the word unpublished */}
                                        {article.status === 'Pending' ? (
                                            <td className="py-4 pr-4 text-sm flex items-center gap-2 text-red-600"><GoDotFill /> {article.status}</td>
                                        ) : (
                                            <td className="py-4 pr-4 text-sm flex items-center gap-2 text-green-600"><GoDotFill /> {article.status}</td>
                                        )}
                                        <td className="py-4 pr-4 text-sm">{article.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="col-span-4 bg-white rounded-xl shadow-md px-5 py-6 flex flex-col w-full">
                        <div className="font-bold text-xl mb-4">Quick Actions</div>
                        <div className="flex flex-col gap-2 cursor-pointer ">
                            {actions.map((action, index) => (
                                <a key={index} href={action.url} className={` flex items-center gap-2 border border-gray-200 py-5 px-6 rounded-lg cursor-pointer hover:bg-blue-50`}>
                                    <div className={`w-8 h-8 ${action.bgColor} rounded-md flex items-center justify-center`}>
                                        {action.icon}
                                    </div>
                                    {action.title}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout >
    )
}

export default Home