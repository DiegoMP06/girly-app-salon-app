import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

export const api = axios.create({
    baseURL: process.env.API_URL + '/api',
    headers: {
        Accept: 'application/json',
        'X-Requested-With': 'XMLHttpRequest',
    },
});

api.interceptors.request.use(async config => {
    const token = (await AsyncStorage.getItem('AUTH_TOKEN')) || '';

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});
