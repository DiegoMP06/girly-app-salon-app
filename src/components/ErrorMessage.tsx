import { PropsWithChildren } from "react";
import { Text, View } from "react-native";

export default function ErrorMessage({ children }: PropsWithChildren) {
    return (
        <View className="bg-red-100 border-l-8 border-red-700 px-4 py-3 rounded-lg">
            <Text className="text-red-700 uppercase font-bold">
                {children}
            </Text>
        </View>
    )
}
