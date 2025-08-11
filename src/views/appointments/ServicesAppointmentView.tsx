import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { ActivityIndicator, FlatList, Pressable, Text, TextInput, View } from "react-native";
import Pagination from '../../components/Pagination';
import ServiceAppointmentItem from "../../components/ServiceAppointmentItem";
import ServiceCategoriesFilter from "../../components/ServiceCategoriesFilter";
import MainLayout from "../../layouts/MainLayout";
import ServicesService from "../../services/ServicesService";
import { useAppointmentStore } from "../../stores/AppointmentStore";
import { Pages } from "../../types";

export default function ServicesAppointmentView() {
    const MIN_ITEMS = useAppointmentStore(state => state.MIN_ITEMS);
    const cartServices = useAppointmentStore(state => state.services);
    const navigation = useNavigation<StackNavigationProp<Pages>>();

    const [search, setSearch] = useState('')
    const [category, setCategory] = useState(1);
    const [page, setPage] = useState(1);

    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['services', category, page, search],
        queryFn: () => ServicesService.getServices({ category, page, search }),
    });

    const handleSearch = (newSearch: string) => {
        setSearch(newSearch);
        setPage(1);
        queryClient.invalidateQueries({ queryKey: ['services', category, 1, newSearch] });
    }

    const handleCategoryChange = (newCategory: number) => {
        setCategory(newCategory);
        setPage(1);
        queryClient.invalidateQueries({ queryKey: ['services', newCategory, 1, search] });
    }

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
        queryClient.invalidateQueries({ queryKey: ['services', category, newPage, search] });
    }

    const isValid = useMemo(() => cartServices.length >= MIN_ITEMS, [MIN_ITEMS, cartServices]);

    return (
        <MainLayout>
            <View className="flex-1 mx-4 my-10">
                <View className="flex-row border border-gray-300 rounded-lg bg-white">
                    <TextInput
                        className="p-4 flex-1"
                        placeholder="Buscar Servicio"
                        placeholderTextColor="#9ca3af"
                        value={search}
                        onChangeText={handleSearch}
                    />
                </View>

                <ServiceCategoriesFilter handleCategoryChange={handleCategoryChange} category={category} />

                <View className="mt-6 flex-1">
                    {isLoading ? (
                        <ActivityIndicator size="large" color="#881337" />
                    ) : (
                        <>
                            {data?.data.length === 0 ? (
                                <Text className="text-gray-500 text-center">
                                    No hay servicios
                                </Text>
                            ) : (
                                <View>
                                    <FlatList
                                        data={data?.data}
                                        keyExtractor={item => item.id.toString()}
                                        renderItem={({ item }) => (
                                            <ServiceAppointmentItem service={item} />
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

                <Pressable
                    className="p-4 bg-rose-900 rounded-lg disabled:opacity-25 mt-8"
                    onPress={() => navigation.navigate('AppointmentDate')}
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
