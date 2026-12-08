// axios.js
import axios from 'axios' 

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '/api',
    timeout: 90000
});

api.interceptors.request.use((config)=>{
    const token = localStorage.getItem('token')
    if (token && !token.startsWith('offline_session_')) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config;
})

api.interceptors.response.use(response => {
    if (!response.headers['content-type']?.includes('application/json')) {
        throw new Error('The API returned an unexpected response');
    }
    return response;
});

export function apiErrorMessage(error, fallback) {
    if (error.response?.status === 401) return 'Please sign in again to continue.';
    if (!error.response) return 'Could not reach the server. Please try again.';
    return error.response.data?.error || fallback;
}

export default api 