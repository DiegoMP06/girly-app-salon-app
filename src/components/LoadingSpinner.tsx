import { ActivityIndicator, View } from "react-native";

export default function LoadingSpinner() {
    return (
        <View className="flex-1 items-center justify-center bg-gray-100">
            <ActivityIndicator size="large" color="#881337" />
        </View>
    )
}
