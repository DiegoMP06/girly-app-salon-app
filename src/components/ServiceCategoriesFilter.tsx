import { Pressable, Text, View } from "react-native";
import { FlatList } from "react-native-gesture-handler";
import useAuthContext from "../hooks/useAuthContext";
import { CategoryService } from "../types";

type ServiceCategoriesFilterProps = {
    handleCategoryChange: (newCategory: CategoryService['id']) => void;
    category: CategoryService['id'];
}

export default function ServiceCategoriesFilter({ category, handleCategoryChange }: ServiceCategoriesFilterProps) {
    const { categoriesServices } = useAuthContext();

    const isCategorySelected = (currentCategory: CategoryService['id']) => currentCategory === category;

    return (
        <View className="my-2">
            <FlatList horizontal data={categoriesServices} renderItem={({ item }) => (
                <Pressable
                        key={item.id}
                        className={`px-4 py-2 rounded border mr-2 ${isCategorySelected(item.id) ? 'bg-rose-100 border-rose-900' : 'bg-white border-gray-200 '}`}
                        onPress={() => handleCategoryChange(item.id)}
                    >
                        <Text className={isCategorySelected(item.id) ? 'text-rose-900' : 'text-gray-600'}>{item.category}</Text>
                    </Pressable>
            )} />
        </View>
    )
}
