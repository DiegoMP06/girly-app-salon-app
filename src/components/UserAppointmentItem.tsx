import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { XMarkIcon } from 'react-native-heroicons/outline';
import Toast from "react-native-toast-message";
import AppointmentsService from "../services/AppointmentsService";
import { GetUserAppointments } from "../types";
import { formatCurrency, formatDate, formatTime } from "../utils";

type UserAppointmentItemProps = {
    appointment: GetUserAppointments['data'][number];
    page: number;
}

export default function UserAppointmentItem({ appointment, page }: UserAppointmentItemProps) {
    const BACKEND_URL = process.env.API_URL || '';
    const queryClient = useQueryClient();

    const { mutate: mutateCancel, isPending: isPendingCancel } = useMutation({
        mutationFn: AppointmentsService.updateStatusAppointment,
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['user-appointments', appointment.date, appointment.status_appointment_id, page]
            });
            Toast.show({
                type: 'success',
                text1: data,
                text1Style: {
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#16a34a',
                    textTransform: 'uppercase',
                }
            })
        },
        onError: (error) => {
            Toast.show({
                type: 'error',
                text1: error.message,
                text1Style: {
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#dc2626',
                    textTransform: 'uppercase',
                }
            })
        }
    });

    const handleCancel = () => {
        mutateCancel({
            id: appointment.id,
            status: 4
        });
    }

    const canCancel = useMemo(() => (appointment.status_appointment_id === 1 || appointment.status_appointment_id === 2), [appointment])

    return (
        <View className="mb-1 border border-gray-200 bg-white p-4 rounded">
            <Text className="font-black text-xl text-gray-600">
                Fecha: {''}
                <Text className="text-rose-900 font-bold">
                    {formatDate(new Date(appointment.date))}
                </Text>
            </Text>

            <Text className="font-black text-xl text-gray-600">
                Hora: {''}
                <Text className="text-rose-900 font-bold">
                    {formatTime(appointment.time_start)} - {formatTime(appointment.time_end)}
                </Text>
            </Text>

            <View>
                <Text className="font-black text-xl text-gray-600 mb-2">
                    Servicios:
                </Text>

                <View className="gap-1">
                    {appointment.services.map(service => (
                        <View key={service.id} className="flex-row gap-2 px-2">
                            <View>
                                <Image
                                    source={{ uri: `${BACKEND_URL}/storage/services/${service.image}` }}
                                    alt={`Imagen del servicio ${service.service}`}
                                    width={50}
                                    height={50}
                                />
                            </View>

                            <View className="flex-1">
                                <Text className="text-xl font-bold text-gray-600">
                                    {service.service}
                                </Text>

                                <Text className="text-2xl font-black text-rose-900">
                                    {formatCurrency(+service.price)}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>
            </View>

            <Text className="font-bold text-2xl text-gray-600 mt-4">
                Total: {''}
                <Text className="text-rose-900 font-black">
                    {formatCurrency(+appointment.total)}
                </Text>
            </Text>

            {canCancel && (
                <View className="flex-row mt-4 gap-2">
                    <Pressable
                        className="flex-1 bg-rose-900 p-2 flex-row items-center justify-center gap-2 rounded disabled:opacity-25"
                        disabled={isPendingCancel}
                        onPress={handleCancel}
                    >
                        <XMarkIcon size={24} color="white" />
                        <Text className="text-white text-center font-bold text-xl">
                            Cancelar
                        </Text>
                    </Pressable>
                </View>
            )}
        </View>
    )
}
