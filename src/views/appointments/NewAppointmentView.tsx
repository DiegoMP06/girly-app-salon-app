import { CommonActions } from "@react-navigation/native";
import { StackScreenProps } from "@react-navigation/stack";
import { useMutation } from "@tanstack/react-query";
import { Pressable, ScrollView, Text, View } from "react-native";
import Toast from "react-native-toast-message";
import AppoinmentItem from "../../components/AppoinmentItem";
import MainLayout from "../../layouts/MainLayout";
import AppointmentsService from "../../services/AppointmentsService";
import { useAppointmentStore } from "../../stores/AppointmentStore";
import { AppointmentFormData, Pages } from "../../types";
import { formatCurrency, formatDate, formatDateToAPI } from "../../utils";

export default function NewAppointmentView({ navigation }: StackScreenProps<Pages>) {
    const appointment = useAppointmentStore();
    const clearState = useAppointmentStore(state => state.clearState);

    const { mutate, isPending } = useMutation({
        mutationFn: AppointmentsService.createAppointment,
        onSuccess: (data) => {
            clearState();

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

            navigation.dispatch(CommonActions.reset({
                index: 0,
                routes: [{ name: 'Home' }]
            }));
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

    const handleCreateAppointment = () => {
        const { date, services, time_start, total } = appointment;

        const formData: AppointmentFormData = {
            date: formatDateToAPI(date),
            services: services.map(service => service.id),
            time_start,
            total: total.toString(),
        }

        mutate({ formData });
    }

    return (
        <MainLayout>
            <View className="flex-1 mx-4 my-10">
                <View className="flex-1">
                    <ScrollView>
                        <View className="gap-6">
                            <View className="gap-2 border bg-white border-gray-200 p-4">
                                <Text className="text-2xl font-bold text-gray-600">
                                    Fecha: {''}
                                    <Text className="text-rose-900">
                                        {formatDate(appointment.date)}
                                    </Text>
                                </Text>

                                <Text className="text-2xl font-bold text-gray-600">
                                    Hora: {''}
                                    <Text className="text-rose-900">
                                        {appointment.time_start}
                                    </Text>
                                </Text>
                            </View>

                            <View>
                                {appointment.services.map(item => (
                                    <AppoinmentItem service={item} key={item.id} />
                                ))}
                            </View>

                            <View className="border bg-white border-gray-200 p-4 gap-2">
                                <Text className="text-2xl font-bold text-gray-500">
                                    ¡Atención!
                                </Text>

                                <Text className="text-lg text-gray-500">
                                    Una vez creada la cita, el administrador del salón se encargara de confirmarla. Si no es asi el estatus de tu cita podras visualizarlo en tus seccion de citas. Tambien podras cancelarla o modificarla.
                                </Text>

                                <Text className="text-lg font-bold text-gray-500">
                                    ¡Muchas gracias!
                                </Text>

                            </View>
                        </View>
                    </ScrollView>
                </View>

                <View className="gap-6 mt-8">
                    <Text className="text-2xl font-bold text-gray-600">
                        Total a pagar: {''}
                        <Text className="text-rose-900">
                            {formatCurrency(appointment.total)}
                        </Text>
                    </Text>

                    <Pressable
                        onPress={handleCreateAppointment}
                        disabled={isPending}
                        className="p-4 bg-rose-900 rounded-lg disabled:opacity-25"
                    >
                        <Text className="font-bold text-xl text-white text-center">
                            Crear cita
                        </Text>
                    </Pressable>
                </View>
            </View>
        </MainLayout >
    )
}
