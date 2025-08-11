import { isAxiosError } from 'axios';
import { api } from '../lib/axios';
import { AuthSchema, UserSchema } from '../schemas';
import {
    APIMessage,
    ChangePasswordAuth,
    ForgotPasswordAuth,
    LoginAuth,
    ProfileAuth,
    RegisterAuth,
} from '../types';

export default {
    async register(formData: RegisterAuth) {
        try {
            const { data } = await api.post('/register', formData);

            console.log(data);
            const response = AuthSchema.safeParse(data);

            if (!response.success) {
                console.log(response.error);
                throw new Error('Error al registrar el usuario');
            }

            return response.data;
        } catch (error) {
            if (isAxiosError(error)) {
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al registrar el usuario');
        }
    },
    async login(formData: LoginAuth) {
        try {
            const { data } = await api.post('/login', formData);

            const response = AuthSchema.safeParse(data);

            if (!response.success) {
                console.log(response.error);
                throw new Error('Error al iniciar sesión');
            }

            return response.data;
        } catch (error) {
            if (isAxiosError(error)) {
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al iniciar sesión');
        }
    },
    async user() {
        try {
            const { data } = await api.get('/user');
            const response = UserSchema.safeParse(data);

            if (!response.success) {
                console.log(response.error);
                throw new Error('Error al obtener el usuario');
            }

            return response.data;
        } catch (error) {
            console.log(error);
            if (isAxiosError(error)) {
                console.log(error.toJSON());
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al obtener el usuario');
        }
    },
    async logout() {
        try {
            await api.post('/logout');
        } catch (error) {
            if (isAxiosError(error)) {
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al cerrar sesión');
        }
    },
    async forgotPassword(formData: ForgotPasswordAuth) {
        try {
            const { data } = await api.post<APIMessage>(
                '/forgot-password',
                formData,
            );

            return data.message;
        } catch (error) {
            if (isAxiosError(error)) {
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al enviar el correo');
        }
    },
    async updateProfile(formData: ProfileAuth) {
        try {
            const { data } = await api.post<APIMessage>('/profile', formData);

            return data.message;
        } catch (error) {
            if (isAxiosError(error)) {
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al actualizar el perfil');
        }
    },
    async updatePassword(formData: ChangePasswordAuth) {
        try {
            const { data } = await api.post<APIMessage>(
                '/profile/password',
                formData,
            );

            return data.message;
        } catch (error) {
            if (isAxiosError(error)) {
                throw new Error(error.response?.data.message);
            }

            throw new Error('Error al actualizar la contraseña');
        }
    },
};
