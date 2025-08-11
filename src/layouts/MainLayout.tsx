import { PropsWithChildren } from "react";
import { View } from "react-native";
import useRole from "../hooks/useRole";

export default function MainLayout({ children }: PropsWithChildren) {
    useRole({ middleware: 'auth' })
    
    return (
        <View className="bg-gray-100 flex-1">
            {children}
        </View>
    )
}
