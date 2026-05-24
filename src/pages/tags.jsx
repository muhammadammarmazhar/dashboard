import { CiSearch } from 'react-icons/ci'
import { MdOutlineDelete, MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from 'react-icons/md'
import AdminLayout from '../layout/AdminLayout';
import { FiEdit3 } from 'react-icons/fi';

const Tags = () => {
    const tags = [
  {
    name: "Active Evaluation",
    slug: "active-evaluation",
    parentTag: "Intent Strength"
  },
  {
    name: "Adoption Stall",
    slug: "adoption-stall",
    parentTag: "Failure Surface"
  },
  {
    name: "AI Control & Policy",
    slug: "ai-control-policy",
    parentTag: "Operator Playbooks"
  },
  {
    name: "AI Performance & Monitoring",
    slug: "ai-performance-monitoring",
    parentTag: "Operator Playbooks"
  },
  {
    name: "AI Spend & Budget",
    slug: "ai-spend-budget",
    parentTag: "Operator Playbooks"
  },
  {
    name: "Architecture Fit Doubt",
    slug: "architecture-fit-doubt",
    parentTag: "Pre-buy Intent"
  },
  {
    name: "Authority Inversion",
    slug: "authority-inversion",
    parentTag: "Field Patterns"
  },
  {
    name: "Bias Echo",
    slug: "bias-echo",
    parentTag: "Field Patterns"
  },
  {
    name: "Budget Approval",
    slug: "budget-approval",
    parentTag: "Primary Buyer Moment"
  },
  {
    name: "Budget Defense",
    slug: "budget-defense",
    parentTag: "Content Utility Signal"
  }
];
  return (
    <AdminLayout>
      <div className="py-6 flex flex-col gap-8">
        <div className='flex items-center justify-between'>
          <div className='text-3xl font-bold'>Tags</div>
          <button className='bg-[#f26419] text-white px-4 py-2 rounded-lg'>Add Tag</button>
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
                {tags.map((tag) => (
                  <tr key={tag.id} className=''>
                    <td className="py-3 px-4 truncate max-w-xs">{tag.name}</td>
                    <td className="py-3 px-4 text-gray-500 truncate max-w-xs">{tag.slug}</td>
                    <td className="py-3 px-4 text-gray-500 truncate max-w-xs">{tag.parentTag}</td>
                    <td className="py-3 px-4 flex items-center gap-5">
                      <FiEdit3 size={20} className="cursor-pointer text-gray-500" />
                      <MdOutlineDelete size={20} className="cursor-pointer text-[#fd2a36]" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-gray-200 py-4 px-4">
            <div className="flex items-center gap-2 text-gray-600">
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
    </AdminLayout>
  )
}

export default Tags