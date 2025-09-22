import { Calendar, LogOut, User, Users } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

function Aside() {
  return (
    <aside className="w-[16%] h-[35vw] bg-white border-r border-gray-100 rounded-3xl shadow-sm flex flex-col justify-between">
        <nav className="w-full h-auto mt-3 p-4">
            <Link to="/events" className="w-full h-auto text-sm text-gray-700 flex items-center justify-start gap-4 py-3 px-4 rounded-xl hover:bg-gray-50">
                <span> <Calendar className="w-4 h-4 text-gray-500" /> </span>
                Evenements
            </Link>
            <Link to="/users" className="w-full h-auto text-sm text-gray-700 flex items-center justify-start gap-4 py-3 px-4 rounded-xl hover:bg-slate-50">
                <span> <User className="w-4 h-4 text-gray-500" /> </span>
                Utilisateurs
            </Link>
            <Link to="" className="w-full h-auto text-sm text-gray-700 flex items-center justify-start gap-4 py-3 px-4 rounded-xl hover:bg-gray-50">
                <span> <Users className="w-4 h-4 text-gray-500" /> </span>
                Participants
            </Link>
        </nav>
        <div className='w-ful h-auto p-4 flex items-center justify-center'>
            <button className='w-full h-auto flex items-center justify-start gap-2 px-4 py-3 rounded-xl hover:bg-gray-50'>
                <LogOut className='w-4 h-4 text-gray-600' />
                <span className='text-sm text-gray-600'>Déconnexion</span>
            </button>
        </div>
    </aside>
  )
}

export default Aside