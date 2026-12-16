import axios from "axios";

const api = axios.create({
    baseURL : import.meta.env.VITE_API_URL || "http://18.207.167.121:3000/api/",
})

export default api