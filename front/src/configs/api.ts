import axios from "axios";

export const BASE = "http://localhost:4002"
export const Http = axios.create({
    baseURL: BASE
})

Http.interceptors.request.use((request)=>{
    const token = localStorage.getItem("auth_token")
    request.headers.Authorization = `Bearer ${token}`
    return request
})