import { Image, Text, View } from "react-native";
import { ServiceAppointmentItem } from "../types";
import { formatCurrency } from "../utils";

type AppointmentItemProps = {
    service: ServiceAppointmentItem;
};

export default function AppoinmentItem({ service }: AppointmentItemProps) {
    const BACKEND_URL = process.env.API_URL || '';

    return (
        <View className="bg-white p-4 rounded flex-row gap-4 border border-gray-200 mb-1">
            <View>
                <Image
                    source={{ uri: `${BACKEND_URL}/storage/services/${service.image}` }}
                    alt={`Imagen del servicio ${service.service}`}
                    width={60}
                    height={60}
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
    )
}
