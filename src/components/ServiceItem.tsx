import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Alert, Image, Pressable, Text, View } from "react-native";
import { PencilIcon, TrashIcon } from 'react-native-heroicons/outline';
import Toast from "react-native-toast-message";
import ServicesService from "../services/ServicesService";
import { Pages, Service } from "../types";
import { formatCurrency } from "../utils";

type ServiceItemProps = {
    service: Service;
    page: number
}

export default function ServiceItem({ service, page }: ServiceItemProps) {
    const navigation = useNavigation<StackNavigationProp<Pages>>();
    const queryClient = useQueryClient();
    const BACKEND_URL = process.env.API_URL || '';

    const { mutate, isPending } = useMutation({
        mutationFn: ServicesService.deleteService,
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['services', service.category_service_id, page],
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

    const handleDeleteService = () => {
        Alert.alert('Alerta', '¿Desea eliminar el servicio?', [
            {
                text: 'Cancelar',
                style: 'cancel'
            },
            {
                text: 'Eliminar',
                onPress: () => mutate({ id: service.id }),
                style: 'destructive'
            }
        ])
    }

    return (
        <View className="bg-white border border-gray-200 rounded p-4 flex-row gap-4 items-center mb-1">
            <View>
                <Image
                    source={{ uri: `${BACKEND_URL}/storage/services/${service.image}` }}
                    alt={`Imagen del servicio ${service.service}`}
                    width={60}
                    height={60}
                />
            </View>

            <View className="flex-1">
                <Pressable onPress={() => navigation.navigate('ServiceDetails', { id: service.id })}>
                    <Text className="text-gray-600 text-xl font-bold truncate">
                        {service.service}
                    </Text>
                </Pressable>

                <Text className="text-2xl text-rose-900 font-black">
                    {formatCurrency(+service.price)}
                </Text>
            </View>

            <View className="flex-row gap-2">
                <Pressable
                    onPress={() => navigation.navigate('EditService', { id: service.id, page })}
                    className="border border-rose-900 rounded-lg p-2"
                >
                    <PencilIcon size={24} color="#881337" />
                </Pressable>
                <Pressable
                    className="bg-rose-900 rounded-lg p-2"
                    onPress={handleDeleteService}
                    disabled={isPending}
                >
                    <TrashIcon size={24} color="#fff" />
                </Pressable>
            </View>
        </View>
    )
}
