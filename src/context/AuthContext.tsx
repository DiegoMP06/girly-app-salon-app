import { useQueries } from "@tanstack/react-query";
import { createContext, ReactNode, useEffect } from "react";
import { PermissionsAndroid } from "react-native";
import AppointmentsService from "../services/AppointmentsService";
import AuthService from "../services/AuthService";
import ServicesService from "../services/ServicesService";
import { CategoryService, StatusAppointment, User } from "../types";

export type AuthContextType = {
    user: User | undefined,
    isLoading: boolean,
    categoriesServices: CategoryService[] | undefined;
    statusAppointments: StatusAppointment[] | undefined;
    categoriesOptions: {
        value: number;
        label: string;
    }[];
}

export const AuthContext = createContext<AuthContextType>(null!);

export type AuthProviderProps = {
    children: ReactNode
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [{ data: categoriesServices }, { data: statusAppointments }, { data: user, isLoading }] = useQueries({
        queries: [
            {
                queryKey: ['categories-services'],
                queryFn: ServicesService.categories,
            },
            {
                queryKey: ['status-appointments'],
                queryFn: AppointmentsService.status,
            },
            {
                queryKey: ['user'],
                queryFn: AuthService.user,
                retry: false,
            }
        ],
    });

    const categoriesOptions = categoriesServices?.map((category) => ({
        value: category.id,
        label: category.category,
        color: '#4b5563',
    })) || [];

    useEffect(() => {
        (async () => {
            await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE, 
            ])
        })();
    }, [])

    return (
        <AuthContext.Provider value={{
            user,
            isLoading,
            categoriesServices,
            categoriesOptions,
            statusAppointments,
        }}>
            {children}
        </AuthContext.Provider>
    )
}
