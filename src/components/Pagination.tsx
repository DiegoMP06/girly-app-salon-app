import { Pressable, Text, View } from "react-native";
import { ChevronDoubleLeftIcon, ChevronDoubleRightIcon, ChevronLeftIcon, ChevronRightIcon } from 'react-native-heroicons/solid'
import { type Pagination } from "../types";

type PaginationProps = {
    meta: Pagination;
    handlePageChange: (page: number) => void;
}

export default function Pagination({ meta, handlePageChange }: PaginationProps) {
    const hasPagination = meta.last_page > 1;

    return hasPagination ? (
        <View className="items-center gap-6 mt-10">
            <View>
                <Text className="text-gray-600 text-lg font-bold">
                    {meta.current_page} de {meta.last_page}
                </Text>
            </View>

            <View className="flex-row gap-2">
                <Pressable
                    className="bg-rose-900 rounded p-2 disabled:opacity-25"
                    onPress={() => handlePageChange(1)}
                    disabled={meta.current_page === 1}
                >
                    <ChevronDoubleLeftIcon size={32} color="#fff" />
                </Pressable>
                <Pressable
                    className="bg-rose-900 rounded p-2 disabled:opacity-25"
                    onPress={() => handlePageChange(meta.current_page - 1)}
                    disabled={meta.current_page === 1}
                >
                    <ChevronLeftIcon size={32} color="#fff" />
                </Pressable>
                <Pressable
                    className="bg-rose-900 rounded p-2 disabled:opacity-25"
                    onPress={() => handlePageChange(meta.current_page + 1)}
                    disabled={meta.current_page === meta.last_page}
                >
                    <ChevronRightIcon size={32} color="#fff" />
                </Pressable>
                <Pressable
                    className="bg-rose-900 rounded p-2 disabled:opacity-25"
                    onPress={() => handlePageChange(meta.last_page)}
                    disabled={meta.current_page === meta.last_page}
                >
                    <ChevronDoubleRightIcon size={32} color="#fff" />
                </Pressable>
            </View>
        </View>
    ) : null
}
