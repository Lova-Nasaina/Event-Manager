import React from 'react'
import { IMAGES } from '../../process.env'
import { Bell, ChevronDown } from 'lucide-react'

function Header() {
  return (
    <header className="w-full h-[5vw] bg-white flex items-center justify-between px-6 py-4">
        <div className='w-[20] flex justify-start items-center gap-4'>
            <img src={`${IMAGES}/image1.png`} alt="" className='w-[3vw] h-[3vw] object-cover rounded-full' />
            <h1 className='text-2xl font-semibold'><span className='text-green-600'>Event</span>Manger</h1>
        </div>
        <div className="w-[30%] h-auto">
            <input type="text" placeholder="Recherche..." className="w-full p-2 rounded-md text-sm border border-gray-100" />
        </div>
        <div className='w-auto h-full flex items-center space-x-6'>
            <div className='w-auto h-auto relative flex items-center justify-center'>
                <button> <Bell className='w-6 h-6 text-gray-600' /> </button>
                <span className='absolute top-[-1vw] left-2 bg-red-500 text-white text-xs p-[0.2vw] rounded-full flex items-center justify-center'>+9</span>
            </div>
            <div className='w-auto h-full flex gap-2'>
                <img src={`${IMAGES}/image6.jpg`} alt="" className='w-[3vw] h-[3vw] object-cover rounded-full' />
                <div className='w-auto h-auto flex flex-col'>
                    <p className='text-sm font-semibold'>Andrianiaina henri</p>
                    <small className='text-sm text-gray-400'>Administrateur</small>
                </div>
                <button className='w-auto h-auto p-2 bg-white shadow-sm border border-green-200 flex items-center justify-center rounded-md ml-4'>
                    <ChevronDown className='w-4 h-4' />
                </button>
            </div>
        </div>
    </header>
  )
}

export default Header