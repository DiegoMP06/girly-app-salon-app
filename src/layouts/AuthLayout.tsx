import { PropsWithChildren } from "react";
import { ScrollView, View } from "react-native";
import useRole from "../hooks/useRole";

type AuthLayoutProps = {}

export default function AuthLayout({ children }: PropsWithChildren<AuthLayoutProps>) {
    useRole({
        middleware: 'guest',
    })

    return (
        <ScrollView className="bg-gray-100 mx-4">
            <View className="flex-1 my-10">
                {children}
            </View>
        </ScrollView>
    )
}
