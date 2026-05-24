import { useState } from 'react'
import AdminLayout from '../layout/AdminLayout'
import { FaPlus } from 'react-icons/fa6'
import { FaTrash } from 'react-icons/fa6'

const Createarticles = () => {
    const [slug, setSlug] = useState('')
    const [keyTakeaways, setKeyTakeaways] = useState([''])
    const [FAQs, setFAQs] = useState([{ question: '', answer: '' }])

    const generateRandomSlug = () => {
        const characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
        let result = ''
        for (let i = 0; i < 8; i++) {
            result += characters.charAt(Math.random() * characters.length)
        }
        setSlug(result)
    }

    const addKeyTakeaway = () => {
        setKeyTakeaways([...keyTakeaways, ''])
    }

    const removeKeyTakeaway = (index) => {
        const updatedKeyTakeaways = keyTakeaways.filter((_, i) => i !== index)
        setKeyTakeaways(updatedKeyTakeaways)
    }

    const handleKeyTakeawayChange = (index, value) => {
        const updatedKeyTakeaways = keyTakeaways.map((item, i) =>
            i === index ? value : item
        )
        setKeyTakeaways(updatedKeyTakeaways)
    }

    const addFAQs = () => setFAQs([...FAQs, { question: '', answer: '' }])

    const removeFAQs = (index) => setFAQs(FAQs.filter((_, i) => i !== index))

    const handleFAQChange = (index, field, value) => setFAQs(FAQs.map((faq, i) => i === index ? { ...faq, [field]: value } : faq))

    return (
        <AdminLayout>
            <div className='py-10'>
                <div className='flex items-center justify-between border-b border-gray-200 pb-4 mb-6'>
                    <div className='text-3xl font-bold text-gray-800'>Create Articles</div>
                    <div className='flex items-center gap-2 font-semibold text-sm'>
                        <button className='px-4 py-2 bg-gray-200 rounded-lg'>Cancel</button>
                        <button className='px-4 py-2 bg-[#f26419] text-white rounded-lg'>Create Article</button>
                    </div>
                </div>
                <div className="grid grid-cols-12 gap-4">
                    <div className="col-span-8 bg-white p-4 rounded-lg shadow-sm flex flex-col gap-4">
                        <div className='text-lg font-semibold'>Article Details</div>
                        <div className="flex flex-col gap-2">
                            <div>Title<span className='text-red-500'>*</span></div>
                            <input type="text" className="w-full p-1 border border-gray-300 rounded-lg shadow-sm required px-2 py-2" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <div>Slug <span>(Optional)</span></div>
                            {/* i want to auto generate a random word including numbers and alphabets by clicking the generate button and change on every click */}
                            <div className="flex items-center relative">
                                <input type="text" value={slug} placeholder='Auto-generated if empty' className="w-full p-1 border border-gray-300 rounded-lg shadow-sm px-2 py-2" />
                                <button type='button' onClick={generateRandomSlug} className='px-4 py-2 absolute right-0 rounded-r-lg border-l border-gray-300'>Generate</button>
                            </div>
                        </div>
                        <div className='flex flex-col gap-2'>
                            <div>
                                Key Takeaways
                            </div>
                            <div className='flex flex-col gap-2'>
                                {keyTakeaways.map((takeaway, index) => (
                                    <div key={index} className='flex items-center gap-2'>
                                        <input
                                            type="text"
                                            value={takeaway}
                                            onChange={(e) => handleKeyTakeawayChange(index, e.target.value)}
                                            className="flex-1 p-1 border border-gray-300 rounded-lg shadow-sm px-2 py-2"
                                            placeholder="Enter key takeaway"
                                        />
                                        <button
                                            type='button'
                                            onClick={() => removeKeyTakeaway(index)}
                                            className='p-2 text-red-500 hover:text-red-700'
                                        >
                                            <FaTrash size={15} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                            <button
                                type='button'
                                onClick={addKeyTakeaway}
                                className='flex items-center gap-2 text-[#F03815] hover:text-[#d02f10] transition-colors'
                            >
                                <FaPlus size={15} />
                                <div>Add Takeaway</div>
                            </button>
                        </div>
                        <div className='flex flex-col gap-2'>
                            <div >FAQs</div>
                            {FAQs.map((faq, index) => (
                                <div key={index} className='bg-gray-50 border border-gray-200 p-3 rounded-lg flex flex-col gap-3'>
                                    <div className='flex items-center justify-between'><span>FAQ {index + 1}</span> <span className='text-red-500 cursor-pointer' onClick={() => removeFAQs(index)}><FaTrash size={15} /></span></div>
                                    <input
                                        type="text"
                                        value={faq.question}
                                        onChange={(e) => handleFAQChange(index, 'question', e.target.value)}
                                        className="flex-1 p-1 border border-gray-300 rounded-lg shadow-sm px-2 py-1"
                                        placeholder="Question"
                                    />
                                    <textarea
                                        value={faq.answer}
                                        onChange={(e) => handleFAQChange(index, 'answer', e.target.value)}
                                        className="flex-1 p-1 border border-gray-300 rounded-lg shadow-sm px-2 py-2"
                                        placeholder="Answer"
                                    />
                                </div>
                            ))}
                            <button
                                type='button'
                                onClick={addFAQs}
                                className='flex items-center gap-2 text-[#F03815] hover:text-[#d02f10] transition-colors'
                            >
                                <FaPlus size={15} />
                                <div>Add FAQs</div>
                            </button>
                        </div>
                    </div>
                    <div className="col-span-4 bg-white p-4 rounded-lg shadow-sm">
                    </div>
                </div>
            </div>
        </AdminLayout>
    )
}

export default Createarticles