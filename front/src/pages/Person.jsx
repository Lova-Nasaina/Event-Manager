import React, { useState } from 'react'
import AddPerson from '../components/addPerson';
import { Edit2, Plus, Trash2 } from 'lucide-react';
import DeletePerson from '../components/deletePerson';

function Person() {
    const [open, setOpen] = useState({
        add: false,
        delete: false
    });
        
    const openModalAdd = () => setOpen({delete:false, add:true})
    const openModalDel = () => setOpen({add:false, delete:true})
        
    const closeModalAdd = () => {
        setOpen({add:false, delete:false})
    }

    return (
        <>  
            <AddPerson isOpen={open.add} onClose={closeModalAdd} />
            <DeletePerson isOpen={open.delete} onClose={closeModalAdd} />
            <section className="w-full h-screen pt-0 p-4 flex flex-col gap-4">
                <div className="w-full h-auto flex items-center justify-between bg-white p-3 rounded-xl shadow-sm">
                    <h2 className="text-2xl font-bold ml-4">Utilisateurs</h2>
                    <div className="w-auto h-auto">
                        <button id="btnAdd" onClick={() => openModalAdd()} className="btnAdd">
                            <span><Plus className='w-5 h-5' /> </span>
                            Ajouter employés
                        </button>
                    </div>
                </div>
                <div className="w-full flex flex-wrap items-start justify-start gap-2 bg-white rounded-md p-4">
                    <table className="w-full h-auto">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="th">Profil</th>
                                <th className="th">Nom</th>
                                <th className="th">Email</th>
                                <th className="th">Contact</th>
                                <th className="th">Action</th>
                            </tr>
                        </thead>
                        <tbody id="person-list">
                            <tr id="" className="border-b border-gray-100">
                                <td className="py-3 px-4 text-sm text-center">
                                    <img src="profil.jpg" alt="" className="w-[3vw] h-[3vw] rounded-full object-cover" />
                                </td>
                                <td className="td"> rakoto</td>
                                <td className="td"> rajo@gamiL.com </td>
                                <td className="td"> aucune</td>
                                <td className="w-[8vw] py-3 px-4 text-sm">
                                    <div className="w-full flex items-center justify-center gap-2">
                                        <button className='btn'> <Edit2 className='w-5 text-gray-500'/> </button>
                                        <button className='btn' onClick={()=>openModalDel()}> <Trash2 className='w-5 text-red-600'/> </button>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </>
    )
}

export default Person