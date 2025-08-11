import { z } from 'zod';
import {
    CategoryServiceSchema,
    GetServiceFormSchema,
    PaginationSchema,
    ServiceSchema,
    UserSchema,
    AppointmentSchema,
    StatusAppointmentSchema,
    GetFullAppointmentsSchema,
} from '../schemas/index';
import { Asset } from 'react-native-image-picker';
import { GetUserAppointmentsSchema } from '../schemas/index';

export type APIMessage = {
    message: string;
};

export type Auth = {
    name: string;
    email: string;
    current_password: string;
    password: string;
    password_confirmation: string;
    device_name: string;
};

export type RegisterAuth = Pick<
    Auth,
    'name' | 'email' | 'password' | 'password_confirmation' | 'device_name'
>;

export type LoginAuth = Pick<Auth, 'email' | 'password' | 'device_name'>;

export type ForgotPasswordAuth = Pick<Auth, 'email'>;

export type ProfileAuth = Pick<Auth, 'name' | 'email'>;

export type ChangePasswordAuth = Pick<Auth, 'current_password' | 'password' | 'password_confirmation'>;

export type Pagination = z.infer<typeof PaginationSchema>;

export type User = z.infer<typeof UserSchema>;

export type CategoryService = z.infer<typeof CategoryServiceSchema>;

export type StatusAppointment = z.infer<typeof StatusAppointmentSchema>;

export type Service = z.infer<typeof ServiceSchema>;

export type GetServiceForm = z.infer<typeof GetServiceFormSchema>;

export type ServiceFormData = Pick<
    Service,
    'service' | 'description' | 'price' | 'category_service_id'
> & {
    image: Asset | null;
};

export type Appointment = z.infer<typeof AppointmentSchema>;

export type AppointmentFormData = Pick<
    Appointment,
    'date' | 'time_start' | 'total'
> & {
    services: Service['id'][];
};

export type GetUserAppointments = z.infer<typeof GetUserAppointmentsSchema>;
export type GetFullAppointments = z.infer<typeof GetFullAppointmentsSchema>;

export type Pages = {
    Loading: undefined;
    Login: undefined;
    Register: undefined;
    ForgotPassword: undefined;
    Home: undefined;
    ServicesAppointment: undefined;
    AppointmentDate: undefined;
    NewAppointment: undefined;
    ServiceDetailsFromUser: { id: Service['id'] };
    Dashboard: undefined;
    Services: undefined;
    NewService: { page: number };
    ServiceDetails: { id: Service['id'] };
    EditService: { id: Service['id']; page: number };
    Profile: undefined;
    Menu: undefined;
};

export type ServiceAppointmentItem = Pick<
    Service,
    'id' | 'service' | 'image' | 'price' | 'category_service_id'
>;
