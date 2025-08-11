import { FlatList, Pressable, Text, View } from "react-native";
import { StatusAppointment } from "../types"
import useAuthContext from "../hooks/useAuthContext";

type StatusAppointmentsFilterProps = {
    status: StatusAppointment['id'];
    handleStatusChange: (newStatus: StatusAppointment['id']) => void
}

export default function StatusAppointmentsFilter({ status, handleStatusChange }: StatusAppointmentsFilterProps) {
    const { statusAppointments } = useAuthContext();

    const isStatusSelected = (currentStatus: StatusAppointment['id']) => currentStatus === status;

    return (
        <View className="my-2">
            <FlatList horizontal data={statusAppointments} renderItem={({ item }) => (
                <Pressable
                    key={item.id}
                    className={`px-4 py-2 rounded border mr-2 ${isStatusSelected(item.id) ? 'bg-rose-100 border-rose-900' : 'bg-white border-gray-200 '}`}
                    onPress={() => handleStatusChange(item.id)}
                >
                    <Text className={isStatusSelected(item.id) ? 'text-rose-900' : 'text-gray-600'}>{item.status}</Text>
                </Pressable>
            )} />
        </View>
    )
}
