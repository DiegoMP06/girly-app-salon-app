import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, View } from "react-native";
import DatePicker from "react-native-date-picker";
import { CalendarDaysIcon } from 'react-native-heroicons/outline';
import Pagination from "../components/Pagination";
import StatusAppointmentsFilter from "../components/StatusAppointmentsFilter";
import UserAppointmentItem from "../components/UserAppointmentItem";
import MainLayout from "../layouts/MainLayout";
import AppointmentsService from "../services/AppointmentsService";
import { formatDate, formatDateToAPI } from '../utils/index';

export default function HomeView() {
    const queryClient = useQueryClient();
    const [date, setDate] = useState(new Date());
    const [status, setStatus] = useState(1);
    const [page, setPage] = useState(1);
    const [openCalendar, setOpenCalendar] = useState(false);

    const { data, isLoading } = useQuery({
        queryKey: ['user-appointments', formatDateToAPI(date), status, page],
        queryFn: () => AppointmentsService.getUserAppointments({ date, status, page }),
    });

    const handleDateChange = (newDate: Date) => {
        setDate(newDate);
        setPage(1);
        setOpenCalendar(false);
        queryClient.invalidateQueries({ queryKey: ['user-appointments', formatDateToAPI(newDate), status, 1] });
    };

    const handleStatusChange = (newStatus: number) => {
        setStatus(newStatus);
        setPage(1);
        queryClient.invalidateQueries({ queryKey: ['user-appointments', formatDateToAPI(date), newStatus, 1] });
    };

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
        queryClient.invalidateQueries({ queryKey: ['user-appointments', formatDateToAPI(date), status, newPage] });
    };

    return (
        <MainLayout>
            <View className="flex-1 mx-4 my-10">
                <View className="flex-row gap-2">
                    <View className="flex-1 justify-center bg-white py-2 px-4 rounded border border-gray-200">
                        <Text>
                            {formatDate(date)}
                        </Text>
                    </View>

                    <Pressable
                        onPress={() => setOpenCalendar(true)}
                        className="bg-rose-900 rounded p-2"
                    >
                        <CalendarDaysIcon size={32} color="#fff" />
                    </Pressable>

                    <DatePicker
                        modal
                        open={openCalendar}
                        date={date}
                        onConfirm={handleDateChange}
                        onCancel={() => setOpenCalendar(false)}
                        confirmText="Aceptar"
                        cancelText="Cancelar"
                        title={"Seleccione una fecha"}
                        mode="date"
                        theme="light"
                    />
                </View>

                <StatusAppointmentsFilter status={status} handleStatusChange={handleStatusChange} />

                <View className="mt-6 flex-1">
                    {isLoading ? (
                        <ActivityIndicator size="large" color="#881337" />
                    ) : (
                        <>
                            {data?.data.length === 0 ? (
                                <Text className="text-gray-500 text-center">
                                    No hay citas
                                </Text>
                            ) : (
                                <View>
                                    <FlatList
                                        data={data?.data}
                                        keyExtractor={item => item.id.toString()}
                                        renderItem={({ item }) => (
                                            <UserAppointmentItem appointment={item} page={page} /> 
                                        )}
                                    />
                                </View>
                            )}
                        </>
                    )}

                    {data && (
                        <Pagination
                            meta={data.meta}
                            handlePageChange={handlePageChange}
                        />
                    )}
                </View>

            </View>
        </MainLayout >
    )
}
