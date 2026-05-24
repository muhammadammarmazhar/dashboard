import React from 'react'
import AdminLayout from '../layout/AdminLayout'
import { TiTick } from 'react-icons/ti'
import grid from '../assets/grid.jpeg'
import { CiSearch } from 'react-icons/ci'

const homearticles = () => {
    const heroarticles = [
        {
            id: 1,
            title: 'RAG Frameworks Look Cheap Until You Scale in 2025',
            image: grid,
        },
        {
            id: 2,
            title: 'RAG Frameworks Look Cheap Until You Scale in 2025',
            image: grid,
        },
        {
            id: 3,
            title: 'RAG Frameworks Look Cheap Until You Scale in 2025',
            image: grid
        },
        {
            id: 4,
            title: 'RAG Frameworks Look Cheap Until You Scale in 2025',
            image: grid
        }
    ]
    const latestarticles = [
        {
            id: 1,
            title: 'RAG Frameworks Look Cheap Until You Scale in 2025',
            image: grid,
        },
        {
            id: 2,
            title: 'RAG Frameworks Look Cheap Until You Scale in 2025',
            image: grid,
        },
        {
            id: 3,
            title: 'RAG Frameworks Look Cheap Until You Scale in 2025',
            image: grid
        },
        {
            id: 4,
            title: 'RAG Frameworks Look Cheap Until You Scale in 2025',
            image: grid
        }
    ]
    const aichelonexclusives = [
        {
            id: 1,
            title: 'RAG Frameworks Look Cheap Until You Scale in 2025',
            image: grid,
        },
        {
            id: 2,
            title: 'RAG Frameworks Look Cheap Until You Scale in 2025',
            image: grid,
        },
        {
            id: 3,
            title: 'RAG Frameworks Look Cheap Until You Scale in 2025',
            image: grid
        },
    ]
    return (
        <AdminLayout>
            <div className="py-6 flex flex-col gap-8">
                <div className='flex items-center justify-between'>
                    <div className='text-3xl font-bold'>Home Articles</div>
                    <button className='bg-[#f26419] text-white px-4 py-2 rounded-lg flex items-center gap-2'><TiTick />Save Changes</button>
                </div>
                <div className='bg-white rounded-xl px-5 '>
                    <div className='flex flex-col gap-1 py-4 border-b border-gray-200'>
                        <div className='text-2xl font-bold'>Hero Articles</div>
                        <div className='text-gray-500'>Select up to 4 articles. Mark one as the main (featured) hero.</div>
                    </div>
                    {/* i want to add background color on just 1st card */}
                    <div className='relative py-6 grid grid-cols-4 gap-4 shadow-md'>
                        {heroarticles.map((item, index) => (
                            <div key={item.id} className={`${index === 0 ? 'bg-[#f26419]/10 border border-[#f26419]/90' : 'border border-gray-300'} rounded-lg p-4 p-1 flex flex-col gap-2`}>
                                <div>
                                    <img src={item.image} alt="grid" className='h-32 w-full object-cover rounded-lg object-center' />
                                </div>
                                <div className='text-sm font-medium mt-2 line-clamp-2'>{item.title}</div>
                                <button className='w-full px-2 py-1 bg-white border border-gray-200 rounded-lg text-sm flex items-center justify-center gap-2 '><CiSearch />Change</button>
                                <div className='flex items-center gap-2 w-full'>
                                    <button className='border border-[#ffa574]/90 px-2 py-1 rounded-lg text-sm w-full'>Set as Main</button>
                                    <button className='border border-[#ffa574]/90 px-2 py-1 rounded-lg text-sm w-full'>Remove</button>
                                </div>
                            </div>
                        ))}
                        <div className='absolute left-2 top-3.5 bg-[#f26419] uppercase text-xs px-2 py-0.5 rounded-xl text-white'>main</div>
                    </div>
                </div>
                <div className='bg-white rounded-xl px-5 '>
                    <div className='flex flex-col gap-1 py-4 border-b border-gray-200'>
                        <div className='text-2xl font-bold'>Latest Articles</div>
                        <div className='text-gray-500'>Select up to 4 articles to display in the Latest section.</div>
                    </div>
                    {/* i want to add background color on just 1st card */}
                    <div className='relative py-6 grid grid-cols-4 gap-4 shadow-md'>
                        {latestarticles.map((item, index) => (
                            <div key={item.id} className={`rounded-lg p-4 p-1 flex border border-gray-300 flex-col gap-2`}>
                                <div>
                                    <img src={item.image} alt="grid" className='h-32 w-full object-cover rounded-lg object-center' />
                                </div>
                                <div className='text-sm font-medium mt-2 line-clamp-2'>{item.title}</div>
                                <button className='w-full px-2 py-1 bg-white border border-gray-200 rounded-lg text-sm flex items-center justify-center gap-2 '><CiSearch />Change</button>
                                <button className='border border-[#ffa574]/90 px-2 py-1 rounded-lg text-sm w-full'>Remove</button>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='bg-white rounded-xl px-5 '>
                    <div className='flex flex-col gap-1 py-4 border-b border-gray-200'>
                        <div className='text-2xl font-bold'>Aichelon Exclusives</div>
                        <div className='text-gray-500'>Select up to 3 articles to display in the Aichelon Exclusives section.</div>
                    </div>
                    {/* i want to add background color on just 1st card */}
                    <div className='relative py-6 grid grid-cols-3 gap-4 shadow-md'>
                        {aichelonexclusives.map((item, index) => (
                            <div key={item.id} className={`rounded-lg p-4 p-1 flex border border-gray-300 flex-col gap-2`}>
                                <div>
                                    <img src={item.image} alt="grid" className='h-32 w-full object-cover rounded-lg object-center' />
                                </div>
                                <div className='text-sm font-medium mt-2 line-clamp-2'>{item.title}</div>
                                <button className='w-full px-2 py-1 bg-white border border-gray-200 rounded-lg text-sm flex items-center justify-center gap-2 '><CiSearch />Change</button>
                                <button className='border border-[#ffa574]/90 px-2 py-1 rounded-lg text-sm w-full'>Remove</button>
                            </div>
                        ))}
                    </div>
                </div>
                
            </div>
        </AdminLayout>
    )
}

export default homearticles