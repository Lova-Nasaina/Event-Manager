import axios from "axios"
import { APP_URL } from "../../process.env"


export const registerApi = async (data) => {
    try{
        const res = await axios.post(`${APP_URL}/user/register`, data)
        return res.data
    }catch(err){
        // throw new Error(err.message);
        console.error(err.message);
        
    }
}

export const loginApi = async (data) => {
    try{
        const res = await axios.post(`${APP_URL}/user/login`, data)
        return res.data
    }catch(err){
        return err.response.data;
    }
}


