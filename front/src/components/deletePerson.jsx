import { XIcon } from 'lucide-react'
import React from 'react'

function DeletePerson({ isOpen, onClose }) {
    return (
        <>
            <div id="modal" className={`${isOpen ? "opacity-1" : "opacity-0 pointer-events-none"} transition-opacity duration-300`}>
                <div id="modalContDelTask" className={`${isOpen ? "opacity-1 scale-1" : "opacity-0 pointer-events-none scale-[0.8]"} transition-all duration-300`}>
                    <div className="w-full flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold">Suppression</h3>
                        <button type="button" id="btnClose" onClick={onClose} className="btnClose">
                            <XIcon className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="w-full flex flex-col py-4 gap-4">
                        <p className="text-sm text-gray-600 text-center">Voulez vous vraiment supprimer cet Utilisateurs?</p>
                    </div>
                    <div className="w-full flex items-center justify-between gap-2">
                        <button className="mt-4 w-full h-auto px-4 py-3 rounded-xl bg-gray-100 text-sm text-gray-900" onClick={onClose}>Annuler</button>
                        <button className="btnConfirmDel mt-4 w-full h-auto px-4 py-3 rounded-xl bg-red-600 text-sm text-white">Supprimer</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default DeletePerson