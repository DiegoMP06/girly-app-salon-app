import { StackScreenProps } from "@react-navigation/stack";
import { Pressable, Text, TextInput, View } from "react-native";
import AuthLayout from "../../layouts/AuthLayout";
import { LoginAuth, Pages } from "../../types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { getDeviceNameSync } from "react-native-device-info";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import AuthService from "../../services/AuthService";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Toast from "react-native-toast-message";
import ErrorMessage from "../../components/ErrorMessage";


export default function LoginView({ navigation }: StackScreenProps<Pages>) {
    const queryClient = useQueryClient();

    const initialValues: LoginAuth = {
        email: '',
        password: '',
        device_name: getDeviceNameSync() || 'device',
    };

    const { control, handleSubmit, formState: { errors } } = useForm({
        defaultValues: initialValues
    });

    const { mutate, isPending } = useMutation({
        mutationFn: AuthService.login,
        onSuccess: async (data) => {
            queryClient.setQueryData(['user'], () => ({ ...data.user }));
            await AsyncStorage.setItem('AUTH_TOKEN', data.token);
            await queryClient.invalidateQueries({ queryKey: ['user'] });
            navigation.navigate(data.user.is_admin ? 'Dashboard' : 'Home');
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

    const handleLogin: SubmitHandler<LoginAuth> = (data) =>
        mutate(data)

    return (
        <AuthLayout>
            <View className="gap-6">
                <View className="gap-2">
                    <Text className="font-bold text-xl text-gray-600 ">
                        Correo:
                    </Text>

                    <Controller
                        control={control}
                        rules={{
                            required: {
                                value: true,
                                message: 'El correo es requerido'
                            },
                            pattern: {
                                value: /\S+@\S+\.\S+/,
                                message: 'El correo no es válido'
                            }
                        }}
                        name="email"
                        render={({ field: { onChange, value } }) =>
                            <TextInput
                                keyboardType="email-address"
                                placeholder="Tu Correo"
                                className="bg-white p-4 rounded-lg border border-gray-300 text-gray-600"
                                placeholderTextColor={'#9ca3af'}
                                value={value}
                                onChangeText={onChange}
                            />
                        }
                    />

                    {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
                </View>

                <View className="gap-2">
                    <Text className="font-bold text-xl text-gray-600 ">
                        Contraseña:
                    </Text>

                    <Controller
                        control={control}
                        rules={{
                            required: {
                                value: true,
                                message: 'La contraseña es requerida'
                            },
                        }}
                        name="password"
                        render={({ field: { onChange, value } }) =>
                            <TextInput
                                keyboardType="default"
                                placeholder="Tu Contraseña"
                                secureTextEntry
                                className="bg-white p-4 rounded-lg border border-gray-300 text-gray-600"
                                placeholderTextColor={'#9ca3af'}
                                value={value}
                                onChangeText={onChange}
                            />
                        }
                    />

                    {errors.password && <ErrorMessage>{errors.password.message}</ErrorMessage>}
                </View>

                <Pressable
                    onPress={handleSubmit(handleLogin)}
                    className="p-4 bg-rose-900 rounded-lg disabled:opacity-25"
                    disabled={isPending}
                >
                    <Text className="font-bold text-xl text-white text-center">
                        Iniciar Sesión
                    </Text>
                </Pressable>
            </View>

            <View className="mt-10 items-center gap-4">
                <Pressable onPress={() => navigation.navigate('Register')}>
                    <Text className="font-bold text-xl text-gray-400 underline">
                        ¿No tienes una cuenta? Registrarse.
                    </Text>
                </Pressable>

                <Pressable onPress={() => navigation.navigate('ForgotPassword')}>
                    <Text className="font-bold text-xl text-gray-400 underline">
                        ¿Olvidaste tu contraseña? Recuperarla.
                    </Text>
                </Pressable>
            </View>
        </AuthLayout>
    )
}
