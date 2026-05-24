import { MdOutlineDelete, MdOutlineKeyboardArrowLeft, MdOutlineKeyboardArrowRight } from 'react-icons/md';
import AdminLayout from '../layout/AdminLayout'
import { FiEdit3 } from 'react-icons/fi';
import { CiSearch } from 'react-icons/ci';

const Jobtitles = () => {
  const jobTitles = [
    {
      name: "Analytics Product Owner / BI Platform Lead",
      slug: "analytics-product-owner-bi-platform-lead",
      parentJobTitle: "Data & Analytics Operations"
    },
    {
      name: "Business Operations & Enterprise Systems",
      slug: "business-operations-enterprise-systems",
      parentJobTitle: null
    },
    {
      name: "Cloud Infrastructure & Ops Automation",
      slug: "cloud-infrastructure-ops-automation",
      parentJobTitle: null
    },
    {
      name: "Cybersecurity & Threat Operations",
      slug: "cybersecurity-threat-operations",
      parentJobTitle: null
    },
    {
      name: "Data & Analytics Operations",
      slug: "data-analytics-operations",
      parentJobTitle: null
    },
    {
      name: "Deputy CISO / Director of SecOps",
      slug: "deputy-ciso-director-of-secops",
      parentJobTitle: "Cybersecurity & Threat Operations"
    },
    {
      name: "Director of CRM Strategy / Customer Systems",
      slug: "director-of-crm-strategy-customer-systems",
      parentJobTitle: "Business Operations & Enterprise Systems"
    },
    {
      name: "Director of Data Science / AI Labs",
      slug: "director-of-data-science-ai-labs",
      parentJobTitle: "Data & Analytics Operations"
    },
    {
      name: "Director of Identity & Access Management (IAM)",
      slug: "director-of-identity-access-management-iam",
      parentJobTitle: "Cybersecurity & Threat Operations"
    },
    {
      name: "Director of Learning & Development / Training Tech",
      slug: "director-of-learning-development-training-tech",
      parentJobTitle: "Workforce Enablement & HR Operations"
    }
  ];
  return (
    <AdminLayout>
      <div className="py-6 flex flex-col gap-8">
        <div className='flex items-center justify-between'>
          <div className='text-3xl font-bold'>Job Titles</div>
          <button className='bg-[#f26419] text-white px-4 py-2 rounded-lg'>Add Job Title</button>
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
                {jobTitles.map((jobTitle) => (
                  <tr key={jobTitle.id} className=''>
                    <td className="py-3 px-4 truncate max-w-xs">{jobTitle.name}</td>
                    <td className="py-3 px-4 text-gray-500 truncate max-w-xs">{jobTitle.slug}</td>
                    <td className="py-3 px-4 text-gray-500 truncate max-w-xs">{jobTitle.parentJobTitle}</td>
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

export default Jobtitles