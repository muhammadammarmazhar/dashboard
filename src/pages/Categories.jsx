import { FaPlus } from "react-icons/fa6"
import AdminLayout from "../layout/AdminLayout"
import { CiSearch } from "react-icons/ci"
import { FiEdit3 } from "react-icons/fi";
import { MdOutlineDelete, MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from "react-icons/md";
import { RxCross1 } from "react-icons/rx";
import { useState } from "react";
import Popup from "../components/Popup";

const Categories = () => {
  const [showAddCategory, setShowAddCategory] = useState(false);
  const categories = [
    {
      title: "Adoption Velocity & Stall Points ",
      slug: "adoption-velocity-stall-points",
      parent: "EVALUATION",
    },
    {
      title: "Aichelon Exclusives",
      slug: "aichelon-exclusives",
      parent: "-",
    },
    {
      title: "Applied AI Insights",
      slug: "applied-ai-insights",
      parent: "-",
    },
    {
      title: "Automation Failure Signals",
      slug: "automation-failure-signals",
      parent: "DEPLOYMENT",
    },
    {
      title: "Contracts & Renewals",
      slug: "contracts-renewals",
      parent: "MARKET WATCH",
    },
    {
      title: "Cultural Integration",
      slug: "cultural-integration",
      parent: "DEPLOYMENT",
    },
    {
      title: "Customer Wins",
      slug: "customer-wins",
      parent: "MARKET WATCH",
    },
    {
      title: "Data Provenance & Trust Chains",
      slug: "data-provenance-trust-chains",
      parent: "DEPLOYMENT",
    },
    {
      title: "Decisions Briefs",
      slug: "decisions-briefs",
      parent: "Applied AI Insights",
    },
    {
      title: "demo",
      slug: "demo",
      parent: "DEPLOYMENT",
    },
  ];
  return (
    <AdminLayout className="relative">
      <div className="py-6 flex flex-col gap-8">
        <div className="flex items-center lg:justify-between">
          <div className="text-3xl font-bold">
            Categories
          </div>
          <button onClick={() => setShowAddCategory(true)} className="flex items-center gap-2 bg-[#f26419] text-white px-4 py-2 rounded-lg "><FaPlus /> <span>Add Category</span></button>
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
          <div className="overflow-x-auto">
            <table className="w-full text-left mt-3 text-md">
              <thead>
                <tr className="bg-gray-100 text-gray-600 text-sm">
                  <th className="py-2 px-4">Name</th>
                  <th className="py-2 px-4">Slug</th>
                  <th className="py-2 px-4">Parent Category</th>
                  <th className="py-2 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td className="py-3 px-4 truncate max-w-xs">{category.title}</td>
                    <td className="py-3 px-4 text-gray-500 truncate max-w-xs">{category.slug}</td>
                    <td className="py-3 px-4 text-gray-500 truncate max-w-xs">{category.parent}</td>
                    <td className="py-3 px-4 flex items-center gap-5">
                      <FiEdit3 size={20} className="cursor-pointer text-gray-500" />
                      <MdOutlineDelete size={20} className="cursor-pointer text-[#fd2a36]" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
      <Popup showAddCategory={showAddCategory} setShowAddCategory={setShowAddCategory} />
    </AdminLayout>

  )
}

export default Categories