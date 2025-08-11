import { PropsWithChildren } from "react";
import { View } from "react-native";
import useRole from "../hooks/useRole";

type AuthLayoutProps = {}

export default function AdminLayout({ children }: PropsWithChildren<AuthLayoutProps>) {
    useRole({ middleware: 'admin' })

    return (
        <View className="bg-gray-100 flex-1">
            {children}
        </View>
    )
}
