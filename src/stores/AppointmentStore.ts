import { create } from 'zustand';
import { ServiceAppointmentItem } from '../types/index';

type AppointmentState = {
    MAX_ITEMS: number;
    MIN_ITEMS: number;
    TIMES: string[];
    date: Date;
    time_start: string;
    total: number;
    services: ServiceAppointmentItem[];
    setDate: (date: Date) => void;
    setTimeStart: (time_start: string) => void;
    addService(service: ServiceAppointmentItem): void;
    removeService(id: ServiceAppointmentItem['id']): void;
    clearState: () => void;
};

export const useAppointmentStore = create<AppointmentState>((set, state) => ({
    MAX_ITEMS: 3,
    MIN_ITEMS: 1,
    TIMES: [
        '07:00',
        '08:00',
        '09:00',
        '10:00',
        '11:00',
        '12:00',
        '13:00',
        '14:00',
        '15:00',
        '16:00',
        '17:00',
        '18:00',
        '19:00',
        '20:00',
    ],
    date: new Date(),
    time_start: '',
    total: 0,
    services: [],
    setDate: (date: Date) => {
        set(() => ({
            date,
        }));
    },
    setTimeStart: (time_start: string) => {
        set(() => ({
            time_start,
        }));
    },
    addService(service: ServiceAppointmentItem) {
        if (state().services.length > state().MAX_ITEMS) return;
        const servicesUpdate = [...state().services, service];

        set(() => ({
            services: servicesUpdate,
            total: servicesUpdate.reduce(
                (total, serviceObj) => total + Number(serviceObj.price),
                0,
            ),
        }));
    },
    removeService(id: ServiceAppointmentItem['id']) {
        const servicesUpdate = state().services.filter(
            service => service.id !== id,
        );
        set(() => ({
            services: servicesUpdate,
            total: servicesUpdate.reduce(
                (total, service) => total + Number(service.price),
                0,
            ),
        }));
    },
    clearState() {
        set(() => ({
            date: new Date(),
            time_start: '',
            total: 0,
            services: [],
        }));
    },
}));
