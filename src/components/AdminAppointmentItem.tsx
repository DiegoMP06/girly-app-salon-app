import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMemo } from "react";
import { Image, Pressable, View } from "react-native";
import { Text } from "react-native-gesture-handler";
import { CheckIcon, XMarkIcon } from "react-native-heroicons/outline";
import Toast from "react-native-toast-message";
import AppointmentsService from "../services/AppointmentsService";
import { GetFullAppointments } from "../types";
import { formatCurrency, formatDate, formatTime } from "../utils";
import { UserCircleIcon } from "react-native-heroicons/solid";

type AdminAppointmentItemProps = {
    appointment: GetFullAppointments['data'][number];
    page: number;
};

export default function AdminAppointmentItem({ appointment, page }: AdminAppointmentItemProps) {
    const BACKEND_URL = process.env.API_URL || '';
    const queryClient = useQueryClient();

    const { mutate, isPending } = useMutation({
        mutationFn: AppointmentsService.updateStatusAppointment,
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['full-appointments', appointment.date, appointment.status_appointment_id, page]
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
        mutate({
            id: appointment.id,
            status: 3
        });
    }

    const handleAcept = () => {
        mutate({
            id: appointment.id,
            status: 2
        });
    }

    const handleFinish = () => {
        mutate({
            id: appointment.id,
            status: 5
        });
    }

    const canCancel = useMemo(() => (appointment.status_appointment_id === 1 || appointment.status_appointment_id === 2), [appointment.status_appointment_id]);
    const canAcept = useMemo(() => appointment.status_appointment_id === 1, [appointment.status_appointment_id]);
    const canFinish = useMemo(() => appointment.status_appointment_id === 2, [appointment.status_appointment_id]);

    return (
        <View className="mb-1 border border-gray-200 bg-white p-4 rounded">
            <View className="flex-row gap-2 mb-4">
                <UserCircleIcon size={45} color="#4b5563" />

                <View>
                    <Text className="font-bold text-xl text-gray-600">
                        {appointment.user.name}
                    </Text>
                    <Text className="font-bold text-lg text-gray-400">
                        {appointment.user.email}
                    </Text>
                </View>
            </View>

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


            <View className="flex-row mt-4 gap-2">
                {canAcept && (
                    <Pressable
                        className="flex-1 bg-gray-600 p-2 flex-row items-center justify-center gap-2 rounded disabled:opacity-25"
                        disabled={isPending}
                        onPress={handleAcept}
                    >
                        <CheckIcon size={24} color="white" />
                        <Text className="text-white text-center font-bold text-xl">
                            Aceptar
                        </Text>
                    </Pressable>
                )}

                {canFinish && (
                    <Pressable
                        className="flex-1 bg-gray-600 p-2 flex-row items-center justify-center gap-2 rounded disabled:opacity-25"
                        disabled={isPending}
                        onPress={handleFinish}
                    >
                        <CheckIcon size={24} color="white" />
                        <Text className="text-white text-center font-bold text-xl">
                            Completar
                        </Text>
                    </Pressable>
                )}

                {canCancel && (
                    <Pressable
                        className="flex-1 bg-rose-900 p-2 flex-row items-center justify-center gap-2 rounded disabled:opacity-25"
                        disabled={isPending}
                        onPress={handleCancel}
                    >
                        <XMarkIcon size={24} color="white" />
                        <Text className="text-white text-center font-bold text-xl">
                            Rechazar
                        </Text>
                    </Pressable>
                )}

            </View>
        </View>
    )
}