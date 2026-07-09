import axios from "axios";
import { userStorage } from "../storage/userStorage";

export const BaseApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type":"application/json"
    },
})

BaseApi.interceptors.request.use((req) => {
    const accessToken = userStorage.getAccessToken()
    if(accessToken){
        req.headers.Authorization = `Bearer ${accessToken}`
    }
    return req
})
