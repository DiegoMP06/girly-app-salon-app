import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { BanknotesIcon, TagIcon } from 'react-native-heroicons/outline';
import { Pages, Service } from "../types";
import { formatCurrency } from "../utils";
import { XMarkIcon } from "react-native-heroicons/solid";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

type ServiceDetailsProps = {
    service: Service;
}

export default function ServiceDetails({ service }: ServiceDetailsProps) {
    const BACKEND_URL = process.env.API_URL || '';
    const navigation = useNavigation<StackNavigationProp<Pages>>();

    return (
        <ScrollView className="bg-gray-100">
            <View className="my-10 mx-4 flex-1 gap-10">
                <View className="flex-1">
                    <View className="items-center justify-center">
                        <Image
                            source={{ uri: `${BACKEND_URL}/storage/services/${service.image}` }}
                            alt={`Imagen del servicio ${service.service}`}
                            width={250}
                            height={250}
                        />
                    </View>

                    <Text className="text-3xl font-bold text-gray-600 text-center mt-8">
                        {service.service}
                    </Text>

                    <View className="gap-4 mt-10">
                        <Text className="text-3xl font-black text-rose-900 text-center gap-4">
                            <BanknotesIcon size={36} color="#881337" />
                            {formatCurrency(+service.price)}
                        </Text>

                        <Text className="text-3xl font-black text-rose-900 text-center gap-4">
                            <TagIcon size={36} color="#881337" />
                            {service.category?.category}
                        </Text>
                    </View>

                    <Text className="text-xl text-gray-400 text-center mt-8">
                        {service.description}
                    </Text>
                </View>

                <Pressable
                    className="bg-rose-900 rounded-lg p-4 items-center gap-2 flex-row justify-center text-lg flex-0"
                    onPress={() => navigation.goBack()}
                >
                    <XMarkIcon size={30} color="#fff" />
                    <Text className="text-white font-bold text-xl">
                        Cerrar
                    </Text>
                </Pressable>
            </View>
        </ScrollView>
    )
}
