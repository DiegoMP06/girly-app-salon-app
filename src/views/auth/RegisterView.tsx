import { StackScreenProps } from "@react-navigation/stack";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { getDeviceNameSync } from "react-native-device-info";
import ErrorMessage from "../../components/ErrorMessage";
import AuthService from "../../services/AuthService";
import { Pages, RegisterAuth } from "../../types";
import Toast from "react-native-toast-message";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginView({ navigation }: StackScreenProps<Pages>) {
    const queryClient = useQueryClient();

    const initialValues: RegisterAuth = {
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        device_name: getDeviceNameSync() || 'device',
    };

    const { watch, control, handleSubmit, formState: { errors } } = useForm({
        defaultValues: initialValues
    });

    const { mutate, isPending } = useMutation({
        mutationFn: AuthService.register,
        onSuccess: async (data) => {
            queryClient.setQueryData(['user'], () => ({ ...data.user }));
            await AsyncStorage.setItem('AUTH_TOKEN', data.token);
            await queryClient.invalidateQueries({ queryKey: ['user'] });
            navigation.navigate('Home');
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

    const password = watch('password');

    const handleRegister: SubmitHandler<RegisterAuth> = (data) =>
        mutate(data)

    return (
        <ScrollView>
            <View className="my-10 mx-4 gap-6">
                <View className="gap-2">
                    <Text className="font-bold text-xl text-gray-600 ">
                        Nombre:
                    </Text>

                    <Controller
                        control={control}
                        rules={{
                            required: {
                                value: true,
                                message: 'El nombre es requerido'
                            },
                            maxLength: {
                                value: 100,
                                message: 'El nombre debe tener menos de 100 caracteres'
                            }
                        }}
                        name="name"
                        render={({ field: { onChange, value } }) =>
                            <TextInput
                                keyboardType="default"
                                placeholder="Tu Nombre"
                                className="bg-white p-4 rounded-lg border border-gray-300 text-gray-600"
                                placeholderTextColor={'#9ca3af'}
                                value={value}
                                onChangeText={onChange}
                            />
                        } />

                    {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
                </View>

                <View className="gap-2">
                    <Text className="font-bold text-xl text-gray-600 ">
                        Correo:
                    </Text>

                    <Controller
                        control={control}
                        name="email"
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
                    <Text className="font-bold text-xl text-gray-600">
                        Contraseña:
                    </Text>

                    <Controller
                        control={control}
                        name="password"
                        rules={{
                            required: {
                                value: true,
                                message: 'La contraseña es requerida'
                            },
                            minLength: {
                                value: 6,
                                message: 'La contraseña debe tener al menos 6 caracteres'
                            }
                        }}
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

                <View className="gap-2">
                    <Text className="font-bold text-xl text-gray-600 ">
                        Repetir Contraseña:
                    </Text>

                    <Controller
                        control={control}
                        name="password_confirmation"
                        rules={{
                            required: {
                                value: true,
                                message: 'La contraseña es requerida'
                            },
                            validate: (value) => value === password || 'Las contraseñas no coinciden'
                        }}
                        render={({ field: { onChange, value } }) =>
                            <TextInput
                                keyboardType="default"
                                placeholder="Repite tu Contraseña"
                                secureTextEntry
                                className="bg-white p-4 rounded-lg border border-gray-300 text-gray-600"
                                placeholderTextColor={'#9ca3af'}
                                value={value}
                                onChangeText={onChange}
                            />
                        }
                    />

                    {errors.password_confirmation && <ErrorMessage>{errors.password_confirmation.message}</ErrorMessage>}
                </View>

                <Pressable
                    className="p-4 bg-rose-900 rounded-lg disabled:opacity-25"
                    onPress={handleSubmit(handleRegister)}
                    disabled={isPending}
                >
                    <Text className="font-bold text-xl text-white text-center">
                        Registrarse
                    </Text>
                </Pressable>
            </View>

            <View className="my-10 mx-4 items-center gap-4">
                <Pressable onPress={() => navigation.replace('Login')}>
                    <Text className="font-bold text-xl text-gray-400 underline">
                        ¿Ya tienes una cuenta? Iniciar Sesión.
                    </Text>
                </Pressable>

                <Pressable onPress={() => navigation.navigate('ForgotPassword')}>
                    <Text className="font-bold text-xl text-gray-400 underline">
                        ¿Olvidaste tu contraseña? Recuperarla.
                    </Text>
                </Pressable>
            </View>
        </ScrollView>
    )
}
