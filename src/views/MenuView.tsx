import { StackScreenProps } from "@react-navigation/stack";
import { Text, ScrollView, View, Pressable } from "react-native";
import { Pages } from "../types";
import useAuthContext from "../hooks/useAuthContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import AuthService from "../services/AuthService";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CommonActions } from "@react-navigation/native";
import { XMarkIcon } from "react-native-heroicons/solid";

export default function MenuView({ navigation }: StackScreenProps<Pages>) {
    const queryClient = useQueryClient();
    const { user } = useAuthContext();

    const { mutate, isPending } = useMutation({
        mutationFn: AuthService.logout,
        onSuccess: async () => {
            await AsyncStorage.removeItem('AUTH_TOKEN');
            queryClient.setQueryData(['user'], () => null);
            await queryClient.invalidateQueries({ queryKey: ['user'] });
            navigation.dispatch(CommonActions.reset({
                index: 0,
                routes: [{ name: 'Login' }]
            }));
        },
        onError: (error) => {
            Toast.show({
                type: 'error',
                text1: error.message,
                text1Style: {
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: '#dc2626',
                    textTransform: 'uppercase',
                }
            })
        }
    });

    return (
        <ScrollView className="bg-rose-100">
            <Text className="text-5xl font-bold text-center my-16 text-rose-900">
                Menú
            </Text>

            <View className="mx-4 mb-16">
                {user?.is_admin ? (
                    <>
                        <Pressable
                            onPress={() => navigation.replace('Dashboard')}
                            className="py-3 px-4 border-b border-rose-300"
                        >
                            <Text className="text-xl font-bold text-rose-900 text-center">
                                Dashboard
                            </Text>
                        </Pressable>
                        <Pressable
                            onPress={() => navigation.replace('Services')}
                            className="py-3 px-4 border-b border-rose-300"
                        >
                            <Text className="text-xl font-bold text-rose-900 text-center">
                                Servicios
                            </Text>
                        </Pressable>
                    </>
                ) : (
                    <>
                        <Pressable
                            onPress={() => navigation.replace('Home')}
                            className="py-3 px-4 border-b border-rose-300"
                        >
                            <Text className="text-xl font-bold text-rose-900 text-center">
                                Mis Citas
                            </Text>
                        </Pressable>
                        <Pressable
                            onPress={() => navigation.replace('ServicesAppointment')}
                            className="py-3 px-4 border-b border-rose-300"
                        >
                            <Text className="text-xl font-bold text-rose-900 text-center">
                                Nueva Cita
                            </Text>
                        </Pressable>
                    </>
                )}

                <Pressable
                    onPress={() => navigation.replace('Profile')}
                    className="py-3 px-4 border-b border-rose-300"
                >
                    <Text className="text-xl font-bold text-rose-900 text-center">
                        Perfil
                    </Text>
                </Pressable>
                <Pressable
                    onPress={() => mutate()}
                    disabled={isPending}
                    className="py-3 px-4"
                >
                    <Text className="text-xl font-bold text-rose-900 text-center">
                        Cerrar Sesión
                    </Text>
                </Pressable>
            </View>

            <Pressable
                className="bg-rose-900 rounded-lg p-4 items-center gap-2 flex-row justify-center text-lg flex-0 mb-16 mx-4"
                onPress={() => navigation.goBack()}
            >
                <XMarkIcon size={30} color="#fff" />
                <Text className="text-white font-bold text-xl">
                    Cerrar
                </Text>
            </Pressable>
        </ScrollView>
    )
}
