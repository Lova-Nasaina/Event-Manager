import axios from "axios"
import { APP_URL } from "../../process.env"

export const createEvent = async (data) => {
    const token = localStorage.getItem("token");
    if(!token) throw new Error("Token is missing");

    try{
        const res = await axios.post(`${APP_URL}/event`, data, {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type" : "multipart/form-data"
            }
        })
        return res.data
    }catch(err){
        return err.response.data
    }
}

export const getAllEvent = async () => {
    const token = localStorage.getItem("token");
    if(!token) throw new Error("Token is missing");
    try{
        const res = await axios.get(`${APP_URL}/event`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return res.data
    }catch(err){
        return err.response.data
    }
}

export const getEventById = async (id) => {
    const token = localStorage.getItem("token");
    if(!token) throw new Error("Token is missing");
    try{
        const res = await axios.get(`${APP_URL}/event/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return res.data
    }catch(err){
        return err.resonse.data
    }
}

export const updateEvent = async (id, data) => {
    const token = localStorage.getItem("token");
    if(!token) throw new Error("Token is missing");
    try{
        const res = await axios.put(`${APP_URL}/event/${id}`, data, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return res.data
    }catch(err){
        return err.response.data
    }
}

export const deleteEvent = async (id) => {
    const token = localStorage.getItem("token");
    if(!token) throw new Error("Token is missing");
    try{
        const res = await axios.delete(`${APP_URL}/event/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return res.data
    }catch(err){
        return err.response.data
    }
}