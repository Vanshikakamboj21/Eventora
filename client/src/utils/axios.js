
import axios from 'axios';

const api = axios.create({
    baseURL: 'https://eventora-backend-o1y8.onrender.com/api',
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;
