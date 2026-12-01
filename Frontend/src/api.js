import axios from 'axios'

export const api = axios.create({
    baseURL: 'https://employee-manage-backend-oels.onrender.com',
    withCredentials: true
});
