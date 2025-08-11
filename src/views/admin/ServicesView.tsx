import { StackScreenProps } from '@react-navigation/stack'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { ActivityIndicator, FlatList, Pressable, Text, View } from 'react-native'
import { PlusIcon } from 'react-native-heroicons/solid'
import Pagination from '../../components/Pagination'
import ServiceCategoriesFilter from '../../components/ServiceCategoriesFilter'
import ServiceItem from '../../components/ServiceItem'
import AdminLayout from '../../layouts/AdminLayout'
import ServicesService from '../../services/ServicesService'
import { Pages } from '../../types'

export default function ServicesView({ navigation }: StackScreenProps<Pages>) {
    const [page, setPage] = useState(1);
    const [category, setCategory] = useState(1);
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['services', category, page],
        queryFn: () => ServicesService.getServices({
            category,
            page,
        }),
    })

    const handleCategoryChange = (newCategory: number) => {
        setCategory(newCategory);
        setPage(1);
        queryClient.invalidateQueries({ queryKey: ['services', newCategory, 1] });
    }

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
        queryClient.invalidateQueries({ queryKey: ['services', category, newPage] });
    }

    return (
        <AdminLayout>
            <View className="mx-4 my-10 flex-1">
                <View className="flex-row items-center">
                    <Pressable
                        onPress={() => navigation.navigate('NewService', { page })}
                        className='flex-row items-center gap-2 bg-rose-900 px-4 py-2 rounded'
                    >
                        <PlusIcon size={24} color="#fff" />
                        <Text className="text-white font-bold text-lg">
                            Agregar Servicio
                        </Text>
                    </Pressable>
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
                                            <ServiceItem service={item} page={page} />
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
        </AdminLayout>
    )
}
