import { RxCross1 } from 'react-icons/rx'

const Popup = ({ showAddCategory, setShowAddCategory }) => {
  return (
    <>
      {showAddCategory && (
        <div className=" bg-white absolute w-5/12 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-xl pt-5 shadow-lg">
          <div className='px-5'>
            <div className="flex items-center justify-between border-b border-gray-200 pb-2">
              <div className="text-xl font-semibold">Add New Category</div>
              <RxCross1 onClick={() => setShowAddCategory(false)} size={20} className={`cursor-pointer`} />
            </div>
            <div className="pt-5 pb-5 flex flex-col gap-2">
              <div className="flex flex-col gap-2">
                <div className="text-gray-500">
                  Name <span className="text-red-500">*</span>
                </div>
                <input type="text" required className="border border-gray-500 rounded-lg p-2 w-full" />
              </div>
              <div className="flex flex-col gap-2">
                <div className="text-gray-500">
                  Parent Category
                </div>
                <input type="text" required className="border border-gray-500 rounded-lg p-2 w-full" />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2 bg-gray-100 rounded-b-lg py-2 px-5 w-full">
            <button className="px-4 py-2 border border-gray-200 shadow-lg rounded-lg">Cancel</button>
            <button className="px-4 py-2 bg-[#f26419] text-white rounded-lg">Save</button>
          </div>
        </div>
      )}
    </>
  )
}

export default Popup