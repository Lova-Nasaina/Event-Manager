import React, { useEffect, useState } from 'react'
import AddEvent from '../components/addEvents';
import { Calendar, Clock, Delete, DeleteIcon, Edit2, LocationEdit, Plus, Trash2, UserPlus } from 'lucide-react';
import { APP_URL, IMAGES } from '../../process.env';
import DeleteEvents from '../components/deleteEvents';
import { getAllEvent } from '../api/eventApi';
import { io } from 'socket.io-client';

function Events() {
    const [open, setOpen] = useState({
        add: false,
        delete: false
    });
    const [listEvent, setListEvent] = useState([]);

    const socket = io(APP_URL);

    const openModalAdd = () => setOpen({ delete: false, add: true })
    const openModalDel = () => setOpen({ add: false, delete: true })

    const closeModalAdd = () => {
        setOpen({ add: false, delete: false })
    }

    //monté le composant
    //demonté le composant
    useEffect(() => {
        socket.on("addEvent", (data) => {
            console.log("liste des event ici : ", data);
            
            setListEvent((prev) => [...prev, data])
        })

        return () => {
            socket.off();
            socket.disconnect("addEvent");
        }
    },[listEvent])

    //[]  tableau de dependances

    useEffect(() => {
        getAllEvent()
        .then((data) => {
            setListEvent((prev) => [...prev, data])
            // setListEvent(data.event);
        })
        
    },[])

    return (
        <>
            <AddEvent isOpen={open.add} onClose={closeModalAdd} />
            <DeleteEvents isOpen={open.delete} onClose={closeModalAdd} />
            <section className="w-full h-screen pt-0 p-4 flex flex-col">
                <div className="w-full h-auto flex items-center justify-between bg-white p-3 rounded-xl shadow-sm">
                    <h2 className="text-2xl font-bold ml-4">Evenements</h2>
                    <div className="w-auto h-auto">
                        <button onClick={() => openModalAdd()} className="btnAdd">
                            <span><Plus className='w-5 h-5' /> </span>
                            Créer un evenement
                        </button>
                    </div>
                </div>
                <div className="containerEvent">
                    {
                        listEvent.length > 0 ? (listEvent.map((data, index) => 
                            <div className='cardEvent' key={index}>
                                <img src={data.images ? `${APP_URL}/images/${data.images}` : `${IMAGES}/image2.jpg`} alt="" className='w-full h-[15vw] object-cover rounded-xl' />
                                <div className='w-full h-auto flex flex-col mt-2 gap-2'>
                                    <h2 className='text-xl font-bold'>{data.titre}</h2>
                                    <div className='w-full flex items-center justify-start gap-2'>
                                        <span className='w-4 h-4'> <Calendar className='w-full h-full' /> </span>
                                        <span className='text-sm text-gray-500'>{data.date_debut}</span>
                                    </div>
                                    <div className='w-full flex items-center justify-start gap-2'>
                                        <span className='w-4 h-4'> <LocationEdit className='w-full h-full' /> </span>
                                        <span className='text-sm text-gray-500'>{data.lieu}</span>
                                    </div>
                                </div>
                                <div className='cardEventFooter'>
                                    <button className='btn'> <UserPlus className='w-5 text-green-500' /> </button>
                                    <button className='btn'> <Edit2 className='w-5 text-gray-500' /> </button>
                                    <button className='btn' onClick={() => openModalDel()}> <Trash2 className='w-5 text-red-600' /> </button>
                                </div>
                            </div>
                        )) : 
                        <h2>Aucune event</h2> 
                    }
                </div>
            </section>
        </>
    )
}

export default Events