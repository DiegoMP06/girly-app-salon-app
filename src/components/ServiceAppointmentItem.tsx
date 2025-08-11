import { Pages, Service } from "../types"
import { PlusIcon, TrashIcon } from "react-native-heroicons/solid"
import { Image, Pressable, Text, View } from "react-native"
import { formatCurrency } from "../utils"
import { useNavigation } from "@react-navigation/native"
import { StackNavigationProp } from "@react-navigation/stack"
import { useMemo } from "react"
import { useAppointmentStore } from "../stores/AppointmentStore"

type ServiceAppointmentItemProps = {
    service: Service
}

export default function ServiceAppointmentItem({ service }: ServiceAppointmentItemProps) {
    const navigation = useNavigation<StackNavigationProp<Pages>>();
    const BACKEND_URL = process.env.API_URL || '';
    const cartServices = useAppointmentStore(state => state.services);
    const MAX_ITEMS = useAppointmentStore(state => state.MAX_ITEMS);
    const addService = useAppointmentStore(state => state.addService);
    const removeService = useAppointmentStore(state => state.removeService);

    const canAddItem = useMemo(() => cartServices.length < MAX_ITEMS, [cartServices, MAX_ITEMS]);
    const isInCart = useMemo(() => cartServices.find(item => service.id === item.id) ? true : false, [cartServices, service]);

    return (
        <View className={`border-gray-200 p-4 rounded mb-1 ${isInCart ? 'bg-rose-900' : 'bg-white border'}`}>
            <View className="flex-row gap-4 justify-between items-center">
                <View>
                    <Image
                        source={{ uri: `${BACKEND_URL}/storage/services/${service.image}` }}
                        alt={`Imagen del servicio ${service.service}`}
                        width={60}
                        height={60}
                    />
                </View>

                <View className="flex-1">
                    <Pressable onLongPress={() => navigation.navigate('ServiceDetailsFromUser', { id: service.id })}>
                        <Text className={`font-bold text-xl ${isInCart ? 'text-rose-100': 'text-gray-600 '}`}>
                            {service.service}
                        </Text>
                    </Pressable>

                    <Text className={`text-2xl font-black ${isInCart ? 'text-white' : 'text-rose-900'}`}>
                        {formatCurrency(+service.price)}
                    </Text>
                </View>

                {isInCart ? (
                    <Pressable onPress={() => removeService(service.id)} className="bg-white p-2 rounded-lg">
                        <TrashIcon size={30} color="#881337" />
                    </Pressable>
                ) : canAddItem && (
                    <Pressable onPress={() => addService({
                        id: service.id,
                        service: service.service,
                        image: service.image,
                        price: service.price,
                        category_service_id: service.category_service_id,
                    })} className="bg-rose-900 p-2 rounded-lg">
                        <PlusIcon size={30} color="#fff" />
                    </Pressable>
                )}
            </View>
        </View>
    )
}
