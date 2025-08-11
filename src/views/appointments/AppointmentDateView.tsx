import { Pressable, ScrollView, Text, View } from 'react-native'
import MainLayout from '../../layouts/MainLayout'
import { StackScreenProps } from '@react-navigation/stack'
import { Pages } from '../../types'
import { useAppointmentStore } from '../../stores/AppointmentStore'
import DatePicker from 'react-native-date-picker'
import { useMemo } from 'react'
import TimesAppointment from '../../components/TimesAppointment'
import { useQueryClient } from '@tanstack/react-query'
import { formatDateToAPI } from '../../utils'

export default function AppointmentDateView({ navigation }: StackScreenProps<Pages>) {
    const queryClient = useQueryClient();
    const date = useAppointmentStore(state => state.date);
    const setDate = useAppointmentStore(state => state.setDate);
    const timeStart = useAppointmentStore(state => state.time_start);

    const handleDateChange = (newDate: Date) => {
        setDate(newDate);
        queryClient.invalidateQueries({
            queryKey: ['appointment-times', formatDateToAPI(newDate)]
        });
    }
    
    const isValid = useMemo(() => timeStart.length > 0, [timeStart]);

    return (
        <MainLayout>
            <View className="flex-1 mx-4 my-10">
                <View className="flex-1">
                    <ScrollView className="gap-6">
                        <View className="gap-2">
                            <Text className="font-bold text-xl text-gray-600 ">
                                Fecha:
                            </Text>

                            <View className="mx-auto">
                                <DatePicker
                                    date={date}
                                    mode="date"
                                    theme="light"
                                    onDateChange={handleDateChange}
                                    minimumDate={new Date()}
                                />
                            </View>
                        </View>

                        <TimesAppointment />
                    </ScrollView>
                </View>

                <Pressable
                    className="p-4 bg-rose-900 rounded-lg disabled:opacity-25 mt-8"
                    onPress={() => navigation.navigate('NewAppointment')}
                    disabled={!isValid}
                >
                    <Text className="font-bold text-xl text-white text-center">
                        Siguiente
                    </Text>
                </Pressable>
            </View>
        </MainLayout>
    )
}
