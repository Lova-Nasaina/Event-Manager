import { Download, Plus, XCircle, XIcon } from "lucide-react"
import { APP_URL, IMAGES } from "../../process.env"
import { useForm } from "react-hook-form"
import { createEvent } from "../api/eventApi";
import { useRef, useState } from "react";

const AddEvent = ({ isOpen, onClose }) => {
    const { register, handleSubmit } = useForm();
    const [imgFile, setImgFile] = useState(null)

    const inputFile = useRef(null)
    const img = useRef(null);

    const importFile = () => {
        if(inputFile && inputFile.current){
            inputFile.current.click();
        }
    }

    const fileInput = (e) => {
        const file = e.target.files[0];
        if(file){
            if(img && img.current){
                img.current.src = URL.createObjectURL(file);
            }
            setImgFile(file)
        }
    }

    const onSubmit = (data) => {
        const formData = new FormData();
        formData.append("titre", data.titre);
        formData.append("lieu", data.lieu);
        formData.append("date_debut", data.date_debut);
        formData.append("date_fin", data.date_fin);
        formData.append("image", imgFile);
        formData.append("description", data.description);

        const dataForm = Object.fromEntries(formData.entries());
        createEvent(dataForm)
        .then((res) => {
            if(res){
                onClose();
            }
        });
    }

    return (
        <div id="modal" className={`${isOpen ? "opacity-1" : "opacity-0 pointer-events-none"}`}>
            <form onSubmit={handleSubmit(onSubmit)} id="modalContent" className={`${isOpen ? "opacity-1 scale-1" : "opacity-0 pointer-events-none scale-[0.8]"}`} encType="multipart/form-data">
                <div className="modal-header-event">
                    <h3>Ajouter nouvel évenement</h3>
                    <button type="button" onClick={onClose} className="btnClose">
                        <XIcon className="w-5 h-5" />
                    </button>
                </div>
                <div className="modal-body-event">
                    <div className="modal-left-event">
                        <div className="form-group-event">
                            <label>Titre</label>
                            <input type="text" {...register("titre")} className="input-text" placeholder="titre d'evenement"/>
                        </div>
                        <div className="form-group-event">
                            <label>Lieu</label>
                            <input type="text" {...register("lieu")} className="input-text" placeholder="titre d'evenement"/>
                        </div>
                        <div className="form-group-event">
                            <label>Date debut</label>
                            <input type="date" {...register("date_debut")} className="input-text" placeholder="titre d'evenement"/>
                        </div>
                        <div className="form-group-event">
                            <label>Date Fin</label>
                            <input type="date" {...register("date_fin")} className="input-text" placeholder="titre d'evenement"/>
                        </div>
                        {/* ... */}
                        <div className="form-group-event">
                            <label>Description</label>
                            <textarea className="textarea-event" {...register("description")} placeholder="description"></textarea>
                        </div>
                    </div>
                    <div className="modal-right-event">
                        <img src={`${IMAGES}/image9.jpg`} alt="" ref={img}/>
                        <div className="image-footer-event">
                            <span>Ajouter une couverture</span>
                            <input type="file" hidden ref={inputFile} onChange={(e) => fileInput(e)}/>
                            <button type="button" onClick={() => importFile()}>
                                <Download className="w-5 h-5 text-white" />
                            </button>
                        </div>
                    </div>
                </div>
                <div className="modal-footer-event">
                    <button className="btn-submit-event">Ajouter</button>
                </div>
            </form>
        </div>

    )
}

export default AddEvent