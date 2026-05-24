import React from 'react'
import AdminLayout from '../layout/AdminLayout'
import { CiSearch } from 'react-icons/ci'
import { MdOutlineDelete, MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from 'react-icons/md'
import { FiEdit3 } from 'react-icons/fi'
import { HiDotsVertical } from 'react-icons/hi'

const aritcles = () => {
  const articles = [
    {
      title: "The Financial Accountability Gap Inside AI Driven Cloud Cost Optimization Systems",
      slug: "the-financial-accountability-gap-inside-ai-driven-cloud-cost-optimization-systems",
      category: "EVALUATION",
      secondaryCategory: "Role-Level Decision Fit",
      status: "Published",
      publishedAt: "5/5/2026"
    },
    {
      title: "ROI Mirage Report 2",
      slug: "roi-mirage-report-2",
      category: "Aichelon Exclusives",
      secondaryCategory: null,
      status: "Published",
      publishedAt: "5/2/2026"
    },
    {
      title: "ROI Mirage Report",
      slug: "roi-mirage-report",
      category: "Aichelon Exclusives",
      secondaryCategory: null,
      status: "Published",
      publishedAt: "5/2/2026"
    },
    {
      title: "RAG Frameworks Look Cheap Until You Scale in 2025",
      slug: "rag-frameworks-look-cheap-until-you-scale-in-2025",
      category: "EVALUATION",
      secondaryCategory: "ROI & Spend Justification",
      status: "Published",
      publishedAt: "5/1/2026"
    },
    {
      title: "RAG Frameworks Look Cheap Until You Scale in 2026",
      slug: "rag-frameworks-look-cheap-until-you-scale-in-2026",
      category: "EVALUATION",
      secondaryCategory: "ROI & Spend Justification",
      status: "Published",
      publishedAt: "5/1/2026"
    }
  ];
  return (
    <AdminLayout>
      <div className="py-6 flex flex-col gap-8">
        <div className='flex items-center justify-between'>
          <div className='text-3xl font-bold'>Articles</div>
          <button className='bg-[#f26419] text-white px-4 py-2 rounded-lg'>Add Article</button>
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
            <table className="w-full text-left mt-3 text-sm">
              <thead>
                <tr className="bg-gray-100 text-gray-600 text-sm">
                  <th className="py-2 px-4 uppercase">Title</th>
                  <th className="py-2 px-4 uppercase">CAtegory</th>
                  <th className="py-2 px-4 uppercase">Secondary Category</th>
                  <th className="py-2 px-4 uppercase">Status</th>
                  <th className="py-2 px-4 uppercase">Published At</th>
                  <th className="py-2 px-4 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {articles.map((articles) => (
                  <tr key={articles.id} className=''>
                    <td className="py-3 px-4 truncate max-w-xs border-b border-gray-100 flex flex-col">
                      <td className='font-lightbold'>{articles.title}</td>
                      <td className='text-sm text-gray-600'>{articles.slug}</td>
                    </td>
                    <td className="py-3 px-4 text-gray-500 truncate max-w-xs border-b border-gray-100">{articles.category}</td>
                    <td className="py-3 px-4 text-gray-500 truncate max-w-xs border-b border-gray-100">{articles.secondaryCategory}</td>
                    <td className="py-3 px-4 text-gray-500 truncate max-w-xs border-b border-gray-100 text-green-800 "><span className='text-xs bg-green-100 py-0.5 px-2 rounded-lg'>{articles.status}</span></td>
                    <td className="py-3 px-4 text-gray-500 truncate max-w-xs border-b border-gray-100">{articles.publishedAt}</td>
                    <td className="py-3 px-4 flex items-center gap-5 text-gray-500 justify-center">
                      <HiDotsVertical size={20} />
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
                <button className="px-2 py-1 rounded-lg cursor-pointer"><MdOutlineKeyboardArrowRight /></button>
              </span>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}

export default aritcles