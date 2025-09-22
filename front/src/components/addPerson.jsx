import { XIcon } from "lucide-react"
import { IMAGES } from "../../process.env"

const AddPerson = ({ isOpen, onClose }) => {
    return (
        <div id="modal" className={`${isOpen ? "opacity-1" : "opacity-0 pointer-events-none"} transition-opacity duration-300`}>
            <form action="" id="modalContent" className={`${isOpen ? "opacity-1 scale-1" : "opacity-0 pointer-events-none scale-[0.8]"} transition-all duration-300`}>
                <div className="w-full flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Ajouter utilisateur</h3>
                    <button type="button" onClick={onClose} className="btnClose">
                        <XIcon className="w-5 h-5" />
                    </button>
                </div>
                <div className="w-full flex gap-7 items-stretch">
                    <div className="w-[50%] flex flex-col py-4 gap-4">
                        <div className="w-full flex items-center justify-between gap-2">
                            <div className="w-full flex flex-col items-start justify-center gap-1">
                                <label htmlFor="" className="text-sm">Nom</label>
                                <input type="text" placeholder="Entrez votre email"
                                    className="input-text" />
                            </div>
                            <div className="w-full flex flex-col items-start justify-center gap-1">
                                <label htmlFor="" className="text-sm">Prénom</label>
                                <input type="text" placeholder="Entrez votre email"
                                    className="input-text" />
                            </div>
                        </div>
                        <div className="w-full flex flex-col items-start justify-center gap-1">
                            <label htmlFor="" className="text-sm">Email</label>
                            <input type="email" placeholder="Entrez votre mot de passe"
                                className="input-text" />
                        </div>
                        <div className="w-full flex flex-col items-start justify-center gap-1">
                            <label htmlFor="" className="text-sm">Mot de passe</label>
                            <input type="text" placeholder="Entrez votre email"
                                className="input-text" />
                        </div>
                        <div className="w-full flex flex-col items-start justify-center gap-1">
                            <label htmlFor="" className="text-sm">Confirmation mot de passe</label>
                            <input type="text" placeholder="Entrez votre email"
                                className="input-text" />
                        </div>
                    </div>
                    <div className="w-[50%] h-auto flex flex-col gap-4 items-center justify-center overflow-hidden rounded-xl bg-gray-50">
                        <img src={`${IMAGES}/profil.jpg`} alt="" className="w-[15vw] h-[15vw] rounded-full object-cover shadow-lg border-4 border-white" />
                        <button className="bg-white shadow-md border border-green-300 py-3 px-6 rounded-xl text-sm hover:bg-green-300">Importer image</button>
                    </div>
                </div>
                <div className="w-full mt-6 flex justify-center">
                    <button className="w-[25%] h-auto px-4 py-3 rounded-md bg-green-600 text-sm text-white">Ajouter</button>
                </div>
            </form>
        </div>
    )
}

export default AddPerson