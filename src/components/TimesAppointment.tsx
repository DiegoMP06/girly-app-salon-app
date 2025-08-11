import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { Pressable, View } from "react-native";
import { Text } from "react-native-gesture-handler";
import AppointmentsService from "../services/AppointmentsService";
import { useAppointmentStore } from "../stores/AppointmentStore";
import { formatDateToAPI } from "../utils";

export default function TimesAppointment() {
    const services = useAppointmentStore(state => state.services);
    const setTimeStart = useAppointmentStore(state => state.setTimeStart);
    const timeStart = useAppointmentStore(state => state.time_start);
    const date = useAppointmentStore(state => state.date);
    const times = useAppointmentStore(state => state.TIMES);

    const { data, isLoading } = useQuery({
        queryKey: ['appointment-times', formatDateToAPI(date)],
        queryFn: () => AppointmentsService.getDateAppointments({ date })
    });

    const isValidTimeForServices = useMemo(() => (time: string) =>
        services.length <= (times.length - times.findIndex(timeState => timeState === time)),
        [services, times]
    );

    const isInAppointments = useMemo(() => (time: string) =>
        data?.some(appointmentObj => {
            const hourStart = Number(appointmentObj.time_start.split(':')[0]);
            const hourEnd = Number(appointmentObj.time_end.split(':')[0]);
            const unavailableHour = hourStart - services.length + 1;

            const currentAppointmentHours = Array.from({ length: hourEnd - unavailableHour }, (_, index) =>
                `${((unavailableHour + index).toString().padStart(2, '0'))}:00`
            );

            return currentAppointmentHours.includes(time);
        }), [data, services]
    );

    const isValidTime = useMemo(() => (time: string) =>
        isValidTimeForServices(time) && !isLoading && !isInAppointments(time),
        [isLoading, isInAppointments, isValidTimeForServices]
    );

    const isTimeSelected = useMemo(() => (time: string) => {
        if (!timeStart) return false;
        const selectedTimeIndex = times.findIndex(timeState => timeState === timeStart);
        const currentTimeIndex = times.findIndex(timeState => timeState === time);
        const servicesLength = services.length;
        return currentTimeIndex >= selectedTimeIndex && currentTimeIndex < (selectedTimeIndex + servicesLength);
    }, [timeStart, services, times]);

    useEffect(() => {
        setTimeStart('');
    }, [date]);

    return (
        <View className="gap-2">
            <Text className="font-bold text-xl text-gray-600 ">
                Hora:
            </Text>

            <View className="gap-1">
                {times.map((time, index) => (
                    <Pressable
                        key={index}
                        className={`p-4 rounded-lg disabled:opacity-25 border border-gray-200 ${isTimeSelected(time) ? 'bg-white' : 'bg-rose-900'}`}
                        onPress={() => setTimeStart(time)}
                        disabled={!isValidTime(time)}
                    >
                        <Text className={`font-bold text-xl text-center ${isTimeSelected(time) ? 'text-rose-900' : 'text-white'}`}>
                            {time}
                        </Text>
                    </Pressable>
                ))}
            </View>
        </View>
    )
}
