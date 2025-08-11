import { isAxiosError } from 'axios';
import { api } from '../lib/axios';
import {
    APIMessage,
    Appointment,
    AppointmentFormData,
    StatusAppointment,
} from '../types';
import { formatDateToAPI } from '../utils';
import {
    GetAppointmentsForDaySchema,
    GetFullAppointmentsSchema,
    GetStatusAppointmentsSchema,
    GetUserAppointmentsSchema,
} from '../schemas';

type AppointmentsServiceType = {
    date: Date;
    formData: AppointmentFormData;
    page: number;
    status: StatusAppointment['id'];
    id: Appointment['id'];
};

export default {
    async status() {
        try {
            const { data } = await api.get('/status-appointments');
            const response = GetStatusAppointmentsSchema.safeParse(data);

            if (!response.success) {
                console.log(response.error);
                throw new Error('Error al obtener las citas');
            }

            return response.data.data;
        } catch (e) {
            if (isAxiosError(e)) {
                console.log(e.toJSON());
                throw new Error(e.response?.data.message);
            }
            throw new Error('Error al obtener las citas');
        }
    },
    async getDateAppointments({ date }: Pick<AppointmentsServiceType, 'date'>) {
        try {
            const { data } = await api.get(
                `/appointments/date/${formatDateToAPI(date)}`,
            );

            const response = GetAppointmentsForDaySchema.safeParse(data);

            if (!response.success) {
                console.log(response.error);
                throw new Error('Error al obtener las citas');
            }

            return response.data.data;
        } catch (e) {
            if (isAxiosError(e)) {
                console.log(e.toJSON());
                throw new Error(e.response?.data.message);
            }
            throw new Error('Error al obtener las citas');
        }
    },
    async createAppointment({
        formData,
    }: Pick<AppointmentsServiceType, 'formData'>) {
        try {
            const { data } = await api.post<APIMessage>(
                '/appointments',
                formData,
            );
            return data.message;
        } catch (e) {
            if (isAxiosError(e)) {
                console.log(e.toJSON());
                throw new Error(e.response?.data.message);
            }
            throw new Error('Error al obtener las citas');
        }
    },
    async getUserAppointments({
        page,
        date,
        status,
    }: Pick<AppointmentsServiceType, 'page' | 'date' | 'status'>) {
        try {
            const { data } = await api.get(
                `/appointments?page=${page}&date=${formatDateToAPI(
                    date,
                )}&status=${status}`,
            );

            const response = GetUserAppointmentsSchema.safeParse(data);

            if (!response.success) {
                console.log(response.error);
                throw new Error('Error al obtener las citas');
            }

            return response.data;
        } catch (e) {
            if (isAxiosError(e)) {
                console.log(e.toJSON());
                throw new Error(e.response?.data.message);
            }
            throw new Error('Error al obtener las citas');
        }
    },
    async updateStatusAppointment({
        status,
        id,
    }: Pick<AppointmentsServiceType, 'status' | 'id'>) {
        try {
            const { data } = await api.post<APIMessage>(
                `/appointments/${id}/status`,
                {
                    status_appointment_id: status,
                },
            );

            return data.message;
        } catch (e) {
            if (isAxiosError(e)) {
                console.log(e.toJSON());
                throw new Error(e.response?.data.message);
            }
            throw new Error('Error al obtener las citas');
        }
    },
    async getFullAppointments({
        page,
        date,
        status,
    }: Pick<AppointmentsServiceType, 'page' | 'date' | 'status'>) {
        try {
            const { data } = await api.get(
                `/appointments/full?page=${page}&date=${formatDateToAPI(
                    date,
                )}&status=${status}`,
            );
            const response = GetFullAppointmentsSchema.safeParse(data);

            if (!response.success) {
                console.log(response.error);
                throw new Error('Error al obtener las citas');
            }

            return response.data;
        } catch (e) {
            if (isAxiosError(e)) {
                console.log(e.toJSON());
                throw new Error(e.response?.data.message);
            }

            throw new Error('Error al obtener las citas');
        }
    },
};
