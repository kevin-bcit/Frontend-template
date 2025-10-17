import axios from 'axios'

const url = import.meta.env.VITE_BACKEND_API_BASE_URL

export default axios.create({
    baseURL: url,
    withCredentials: true
})

